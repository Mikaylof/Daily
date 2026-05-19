//class declarations
//a wrapper around Set for html cells, that does extra things when elements are added or removed from sets

class HabitTime {
    constructor(habitTime) {
        if (habitTime != null) {
            this.topCell = habitTime.topCell,
            this.bottomCell = habitTime.bottomCell,
            this.habit = habitTime.habit,
            this.habitType = habitTime.habitType,
            this.range = {
                start: habitTime.range.start,
                end: habitTime.range.end
            }
        }
        else {
            this.topCell = null,
            this.bottomCell = null,
            this.habit = null,
            this.habitType = null,
            this.range = {
                start: null,
                end: null
            }
        }
    }
}

class HabitTimeSet {
    constructor() {
        this._set = new Set();
        this[Symbol.iterator] = () => this._set[Symbol.iterator]();
    }

    add(element) {
        let elementHabit = habitList.find(h => h.Id == element.habit);
        let habitColor = elementHabit?.Color;
        let habitName = elementHabit?.Name;

        if (element.topCell == null) {
            element.topCell = getTimeCell(element.range.start, true, element.habitType);
        }
        if (element.bottomCell == null) {
            element.bottomCell = getTimeCell(element.range.end, false, element.habitType);
        }

        let minuteCells = document.querySelectorAll(`.${element.habitType}`);
        let habitCells = [];

        for (let minuteCell of minuteCells) {
            let cellCoord = minuteCell.getBoundingClientRect();
            let topCoord = element.topCell.getBoundingClientRect();
            let bottomCoord = element.bottomCell.getBoundingClientRect();

            if (cellCoord.y >= topCoord.y && cellCoord.y <= bottomCoord.y) {
                minuteCell.style.setProperty('background-color', habitColor, 'important');
                minuteCell.setAttribute('data-habit-id', element.habit);
                habitCells.push(minuteCell);
            }
        }

        SetBorders(element.topCell, element.bottomCell, 'habit', ...habitCells);

        //check if the habit has neighboring cell with same habit
        let topCellRow = element.topCell.closest('tr').rowIndex;
        let aboveRow = document.getElementById('planner').rows[topCellRow - 1];

        if (aboveRow.rowIndex != 0) {//if it's not in header    
            let aboveCell = Array.from(aboveRow.cells).find(c => c.classList.contains(element.habitType));
            let aboveHabitId = aboveCell.getAttribute('data-habit-id');
            let aboveHabit = this.findCellHabit(aboveCell);
            if (aboveHabitId == element.habit && aboveHabit?.habitType != null && aboveHabit.habitType == element.habitType) {
                element.topCell.classList.remove('selection-top');
                aboveCell.classList.remove('selection-bottom');
                //remove the old ones and update new habit

                element.topCell = aboveHabit.topCell;
                element.range.start = aboveHabit.range.start;

                this._set.delete(aboveHabit);
            }
        }

        let belowCellRow = element.bottomCell.closest('tr').rowIndex;
        let belowRow = document.getElementById('planner').rows[belowCellRow + 1];

        if (belowRow?.rowIndex != null) {
            let belowcell = Array.from(belowRow.cells).find(c => c.classList.contains(element.habitType));
            let belowHabitId = belowcell.getAttribute('data-habit-id');
            let belowHabit = this.findCellHabit(belowcell);

            if (belowHabitId == element.habit && belowHabit?.habitType != null && belowHabit?.habitType == element.habitType) {
                element.bottomCell.classList.remove('selection-bottom');
                belowcell.classList.remove('selection-top');
                belowcell.innerText = '';
                element.bottomCell = belowHabit.bottomCell;
                element.range.end = belowHabit.range.end;
                this._set.delete(belowHabit);
            }
        }

        element.topCell.innerText = `${habitName} ${formatTime(element.range.start)} - ${formatTime(element.range.end)}`;

        let habitTimes = Array.from(this._set);
        for (let habitTime of habitTimes) {
            let oldHabitStart = habitTime.range.start;
            let oldHabitEnd = habitTime.range.end;


            let newHabitStart = element.range.start;
            let newHabitEnd = element.range.end;

            if (habitTime.habitType == element.habitType) {
                if (oldHabitStart > newHabitStart && oldHabitEnd < newHabitEnd) {
                    this._set.delete(habitTime); //old habit time is completely covered by new one
                } else if (oldHabitStart < newHabitStart && oldHabitEnd > newHabitEnd) { //new habit time is in mid of old
                    let firstPart = new HabitTime(habitTime);
                    firstPart.range.end = newHabitStart;
                    firstPart.bottomCell = getTimeCell(firstPart.range.end, false, firstPart.habitType);

                    let secondPart = new HabitTime(habitTime);
                    secondPart.range.start = newHabitEnd;
                    secondPart.topCell = getTimeCell(secondPart.range.start, true, secondPart.habitType);

                    this._set.delete(habitTime);

                    this._set.add(firstPart);
                    firstPart.topCell.innerText = `${habitName} ${formatTime(firstPart.range.start)} - ${formatTime(firstPart.range.end)}`;

                    this._set.add(secondPart);
                    secondPart.topCell.innerText = `${habitName} ${formatTime(secondPart.range.start)} - ${formatTime(secondPart.range.end)}`;

                } else if (oldHabitEnd < newHabitEnd && oldHabitEnd > newHabitStart) { //old ones bottom gets covered
                    habitTime.range.end = newHabitStart;
                    habitTime.bottomCell = getTimeCell(newHabitStart, false, habitTime.habitType);
                    let oldHabitName = tempHabits.find(h => h.habitId == element.habit).habitName;
                    habitTime.topCell.innerText = `${oldHabitName} ${formatTime(habitTime.range.start)} - ${formatTime(habitTime.range.end)}`;
                } else if (oldHabitStart > newHabitStart && oldHabitStart < newHabitEnd) { //old ones top gets covered
                    habitTime.range.start = newHabitEnd;
                    habitTime.bottomCell = getTimeCell(newHabitEnd, true, habitTime.habitType);
                    let oldHabitName = tempHabits.find(h => h.habitId == element.habit).habitName;
                    habitTime.topCell.innerText = `${oldHabitName} ${formatTime(habitTime.range.start)} - ${formatTime(habitTime.range.end)}`;
                }
            }
        }

        this._set.add(element);

    }

    findCellHabit(cell) {
        let habitId = cell.getAttribute('data-habit-id');
        let time = getCellTime(cell);
        let habit = Array.from(this._set).find(h => h.habit == habitId && cell.classList.contains(h.habitType) && (time >= h.range.start && time <= h.range.end));
        return habit;
    }

    remove(habit) {
        let elementHabit = habitList.find(h => h.Id == habit.habit);
        let habitColor = elementHabit?.Color;
        let minuteCells = document.querySelectorAll(`.${habit.habitType}`);
        let habitCells = [];

        for (let minuteCell of minuteCells) {
            let cellCoord = minuteCell.getBoundingClientRect();
            let topCoord = habit.topCell.getBoundingClientRect();
            let bottomCoord = habit.bottomCell.getBoundingClientRect();

            if (cellCoord.y >= topCoord.y && cellCoord.y <= bottomCoord.y) {
                minuteCell.style.setProperty('background-color', habitColor, 'important');
                minuteCell.setAttribute('data-habit-id', habit.habit);
                habitCells.push(minuteCell);
            }
        }

        for (let element of habitCells) {
            returnToPreviousStyle(element, false, true);
        }
        toggleCellBorderBottom(habit.topCell, false);

        this._set.delete(habit);
    }
}

class CellSet {
    constructor(isHourCellSet = false) {
        this._set = new Set();
        //this lets us iterating over set
        this[Symbol.iterator] = () => this._set[Symbol.iterator]();
        this.isHourCellSet = isHourCellSet;
    }

    get topCell() {
        return this.getTopBottomCells().topCell;
    }

    get bottomCell() {
        return this.getTopBottomCells().bottomCell;
    }

    get startTime() {
        return getCellTime(this.topCell);
    }

    get endTime() {
        let endTime = getCellTime(this.bottomCell);
        if (!this.isHourCellSet) {
            endTime.setMinutes(endTime.getMinutes() + 15);
        }
        return endTime;
    }

    //add element(s) to set
    add(...elements) {
        for (let element of elements) {
            //remove habit color
            element.style.removeProperty('background-color');

            element.classList.add('selection');
            this._set.add(element);
        }
        if (!this.isHourCellSet) {
            if (this.bottomCell.innerText != '') {
                this.bottomCell.innerText = '';
            }

            this.topCell.innerText = ` ${formatTime(this.startTime)} - ${formatTime(this.endTime)}`;
        }

        SetBorders(this.topCell, this.bottomCell, 'selection', ...this._set);
    }

    //remove all elements
    clear() {
        for (let element of this._set) {
            returnToPreviousStyle(element, this.isHourCellSet)
        }
        toggleCellBorderBottom(this.topCell, false);

        this._set.clear();
    }


    //gets top and bottom cells of set
    getTopBottomCells() {
        let elements = Array.from(this._set);
        if (elements.length == 0) {
            return {
                topCell: null,
                bottomCell: null
            }
        }

        if (elements.length == 1) {
            return {
                topCell: elements[0],
                bottomCell: elements[0]
            }
        } else {
            let topCell = elements[0];
            let bottomCell = elements[0];

            for (let element of elements) {
                if (element.getBoundingClientRect().y < topCell.getBoundingClientRect().y) {
                    topCell = element;
                } else if (element.getBoundingClientRect().y > bottomCell.getBoundingClientRect().y) {
                    bottomCell = element;
                }
            }
            return {
                topCell: topCell,
                bottomCell: bottomCell
            }
        }
    }
}

function returnToPreviousStyle(element, isHourCellSet, isHabitDeletion = false) {
    let isHabit = element.hasAttribute('data-habit-id');

    if (isHabit && !isHabitDeletion) {
        let cellHabit = habitTimes.findCellHabit(element);

        //return habit color
        let habitColor = habitList.find(h => h.Id == element.getAttribute('data-habit-id'))?.Color;
        element.style.setProperty('background-color', habitColor, 'important');

        if (element == cellHabit.topCell) {
            element.classList.remove('selection-bottom');
        } else if (element == cellHabit.bottomCell) {
            element.classList.remove('selection-top');
        } else {
            element.classList.remove('selection-bottom');
            element.classList.remove('selection-top');
        }
    }
    else {
        element.classList.remove('selection');
        element.classList.remove('selection-top');
        element.classList.remove('selection-mid');
        element.classList.remove('selection-bottom');

        if (isHabit) {
            element.style.removeProperty('background-color');
        }
    }


    if (!isHourCellSet) {
        element.innerText = '';
    }

    //if element is fourth cell then add bottom border back to return to original state
    if (!isHabit && (element.classList.contains('fourth-quarter') || element.classList.contains('hour-section'))) {
        element.classList.add('default-cell-border-bottom');
    }

    if (isHabitDeletion) {
        element.removeAttribute('data-habit-id');
    }
}

function formatTime(date) {
    let hour = date.getHours();
    if (hour < 10) {
        hour = '0' + hour;
    }

    let minute = date.getMinutes();
    if (minute < 10) {
        minute = '0' + minute;
    }
    return `${hour}:${minute}`;
}

function getTimeCell(time, isTopCell, minuteType) {
    let timeCopy = new Date(time);
    if (!isTopCell) {
        timeCopy.setMinutes(timeCopy.getMinutes() - 15);
    }

    let hour = timeCopy.getHours() * 4; //0 = 0, 1 = 4, 2 = 8, 3 = 12...
    let minute = Math.floor(timeCopy.getMinutes() / 15); //0 = 0, 15 =1, 30 = 2, 45 =3

    let cellRow = document.getElementById('planner').rows[hour + minute + 1];
    let cellIndex = (minuteType == 'plan') ? 1 : 2;
    return Array.from(cellRow.cells).find(c => c.classList.contains(minuteType));
}

function getCellTime(cell) {
    if (cell.classList.contains('hour-section')) {
        let hour = parseInt(cell.innerText);
        return new Date(plannerDate.getFullYear(), plannerDate.getMonth(), plannerDate.getDate(), hour);
    }
    let quarter = Array.from(cell.classList).find(c => c.includes('quarter'));
    let minute = 0;
    switch (quarter) {
        case 'first-quarter':
            minute = 0;
            break;
        case 'second-quarter':
            minute = 15;
            break;
        case 'third-quarter':
            minute = 30;
            break;
        case 'fourth-quarter':
            minute = 45;
            break;
    }

    let hour = Math.floor((cell.closest('tr').sectionRowIndex) / 4);

    return new Date(plannerDate.getFullYear(), plannerDate.getMonth(), plannerDate.getDate(), hour, minute);
}

//toggles the gray borders on cells above our top cell
function toggleCellBorderBottom(cell, isRemoval) {
    let cellRow = cell.closest('tr').rowIndex;

    if (cellRow % 4 == 1) {
        let aboveRow = document.getElementById('planner').rows[cellRow - 1];
        if (aboveRow.rowIndex != 0) {//if it's not in header    
            let aboveCell;

            if (minuteSelectMode) {
                aboveCell = aboveRow.cells[cell.cellIndex - 1];
            } else if (hourSelectMode) {
                aboveRow = document.getElementById('planner').rows[cellRow - 4];
                aboveCell = aboveRow.cells[0];
            }
            if (aboveCell === undefined) { //if it is already selected and isn't in minute or hour select mode
                aboveCell = aboveRow.cells[cell.cellIndex - 1];
            }

            let isHabit = aboveCell.hasAttribute('data-habit-id');
            if (isRemoval) {
                aboveCell.classList.remove('default-cell-border-bottom');
            } else if (!isHabit) {
                aboveCell.classList.add('default-cell-border-bottom');
            }
        } else {
            let aboveCell = aboveRow.cells[cell.cellIndex];
            if (isRemoval) {
                aboveCell.style.borderBottom = 'none';
            } else {
                aboveCell.style.borderBottom = '1px solid rgb(222, 226, 230)';
            }
        }
    }
}

//changed fix this
//sets borders in our current selection
function SetBorders(topCell, bottomCell, borderType, ...elements) {
    let topClass, midClass, bottomClass;
    if (borderType == 'selection') {
        topClass = 'selection-top';
        midClass = 'selection-mid';
        bottomClass = 'selection-bottom';
    } else if (borderType == 'habit') {
        topClass = 'selection-top';
        midClass = 'selection-mid';
        bottomClass = 'selection-bottom';
    }

    if (elements.length == 0) {
        return;
    }

    if (elements.length == 1) {
        elements[0].classList.add(topClass, midClass, bottomClass);
    } else {
        topCell.classList.add(topClass);
        bottomCell.classList.add(bottomClass);

        for (let element of elements) {
            if (element != topCell) {
                element.classList.remove(topClass);
            }
            if (element != bottomCell) {
                element.classList.remove(bottomClass);
            }
            element.classList.add(midClass);

            //remove the gray border of each fourth cell (hour seperator) temporarily
            element.classList.remove('default-cell-border-bottom');
        }
    }

    toggleCellBorderBottom(topCell, true);
}

//global variables
let hourSelectMode = false;
let pivotHourCell = null;
let hourSelection = new CellSet(true);

let minuteSelectMode = false;
let minuteType = '';
let pivotMinuteCell = null;
let minuteSelection = new CellSet();

let habitTimes = new HabitTimeSet();
let newHabitTime;
//selecting hours, plan and actual minutes

//according to given mouse Y position, a pivot element and list of elements, adds all elements between pivot element
//and mouse to given cellSet.
function selectCells(pivotCell, selectedCellSet, mousePageY, cellList) {
    selectedCellSet.clear();
    selectedCellSet.add(pivotCell);

    let pivotCoordinates = pivotCell.getBoundingClientRect();

    for (let cell of cellList) {
        let cellCoordinates = cell.getBoundingClientRect();

        if (mousePageY - pivotCoordinates.height < pivotCoordinates.y + window.pageYOffset) { //upper than pivot
            if (cellCoordinates.y < pivotCoordinates.y && cellCoordinates.bottom + window.pageYOffset > mousePageY) {
                selectedCellSet.add(cell); // replace sets with an object that will run custom actions when its content changes.
            }
        } else { //lower than pivot
            if (cellCoordinates.y > pivotCoordinates.y && cellCoordinates.y + window.pageYOffset < mousePageY) {
                selectedCellSet.add(cell);
            }
        }
    }
}

//start selection
document.getElementById('planner').onmousedown = function (event) {
    if (event.button == 2) { // don't select on right click
        return;
    }

    let hourCell = event.target.closest('.hour-section');
    let minuteCell = event.target.closest('.minute-section');

    if (!hourCell && !minuteCell) {
        return;
    }

    if (hourCell) {
        hourSelectMode = true;
        pivotHourCell = hourCell;
        hourSelection.add(pivotHourCell);
    } else if (minuteCell) {
        minuteSelectMode = true;
        pivotMinuteCell = minuteCell;
        minuteType = minuteCell.classList.contains('plan') ? 'plan' : 'actual';
        minuteSelection.add(pivotMinuteCell);
    }
}

//move either up or down to add selection
document.getElementById('planner').onmousemove = function (event) {
    let mousePageY = event.pageY;

    if (hourSelectMode) {
        selectCells(pivotHourCell, hourSelection, mousePageY, document.getElementsByClassName('hour-section'));
    } else if (minuteSelectMode) {
        selectCells(pivotMinuteCell, minuteSelection, mousePageY, document.querySelectorAll(`.${minuteType}`));
    }
}

//finish selection
document.getElementById('planner').onmouseup = function (event) {
    if (event.button == 2) {
        return;
    }
    if (hourSelectMode) {
        newHabitTime = {
            range: {
                start: hourSelection.startTime,
                end: hourSelection.endTime
            },
            topCell: getTimeCell(hourSelection.startTime, true, 'plan'),
            bottomCell: getTimeCell(hourSelection.endTime, false, 'plan'),
            habitType: 'plan'
        }

        hourSelection.clear();
        hourSelectMode = false;
        pivotHourCell = null;
    } else if (minuteSelectMode) {
        newHabitTime = {
            range: {
                start: minuteSelection.startTime,
                end: minuteSelection.endTime
            },
            topCell: minuteSelection.topCell,
            bottomCell: minuteSelection.bottomCell,
            habitType: minuteType
        }

        minuteSelection.clear();
        minuteSelectMode = false;
        pivotMinuteCell = null;
        minuteType = '';
    }

    myModal.show(modalToggle);
    document.forms.habitForm.habitTypeSelect.value = newHabitTime.habitType;
    let startInput = document.getElementById('start-time');
    startInput.value = formatTime(newHabitTime.range.start);

    let endInput = document.getElementById('end-time');
    endInput.value = formatTime(newHabitTime.range.end);

    let deleteButton = document.getElementById('delete-habit-time');
    deleteButton.style.setProperty('display', 'none');
    deleteButton.habit = null;
}

const myModal = new bootstrap.Modal(document.getElementById('exampleModal'))

const modalToggle = document.getElementById('exampleModal');

let addHabitTime = document.getElementById('add-habit-time');

addHabitTime.onclick = function (event) {
    if (newHabitTime == null) {
        newHabitTime = new HabitTime();
    }
    newHabitTime.habit = document.forms.habitForm.habitSelect.value;
    newHabitTime.habitType = document.forms.habitForm.habitTypeSelect.value;
    let [startHour, startMinute] = document.getElementById('start-time').value.split(':');
    let [endHour, endMinute] = document.getElementById('end-time').value.split(':');

    newHabitTime.range.start = new Date(plannerDate.getFullYear(), plannerDate.getMonth(), plannerDate.getDate(), parseInt(startHour), parseInt(startMinute));
    newHabitTime.range.end = new Date(plannerDate.getFullYear(), plannerDate.getMonth(), plannerDate.getDate(), parseInt(endHour), parseInt(endMinute));

    newHabitTime.topCell = getTimeCell(newHabitTime.range.start, true, newHabitTime.habitType);
    newHabitTime.bottomCell = getTimeCell(newHabitTime.range.end, false, newHabitTime.habitType);

    habitTimes.add(newHabitTime);
    newHabitTime = null;
}

document.getElementById('show-modal').onclick = function (event) {
    myModal.show(modalToggle);
    let startInput = document.getElementById('start-time');
    startInput.value = '';

    let endInput = document.getElementById('end-time');
    endInput.value = '';

    let deleteButton = document.getElementById('delete-habit-time');
    deleteButton.style.setProperty('display', 'none');
    deleteButton.habit = null;
}

//remove the habit times
document.oncontextmenu = function (event) {

    let target = event.target;
    let minuteCell = target.closest('.minute-section');

    if (!minuteCell) {
        return;
    }

    let habit = habitTimes.findCellHabit(minuteCell);
    if (!habit) {
        return;
    }

    event.preventDefault();

    myModal.show(modalToggle);
    document.forms.habitForm.habitTypeSelect.value = habit.habitType;
    let startInput = document.getElementById('start-time');
    startInput.value = formatTime(habit.range.start);

    let endInput = document.getElementById('end-time');
    endInput.value = formatTime(habit.range.end);

    let deleteButton = document.getElementById('delete-habit-time');
    deleteButton.style.removeProperty('display');
    deleteButton.habit = habit;
}

let deleteButton = document.getElementById('delete-habit-time');

deleteButton.onclick = function (event) {
    habit = deleteButton.habit;

    if (!habit) {
        return;
    }

    habitTimes.remove(habit);
    deleteButton.habit = null;
}

let minuteList = document.getElementById('minute-list');

for (let hour = 0; hour < 24; hour++) {
    let hourText = '';
    if (hour < 10) {
        hourText = '0' + hour;
    } else {
        hourText = hour.toString();
    }
    for (let minute = 0; minute < 60; minute += 15) {
        let option = document.createElement('option');
        let minuteText = '';

        if (minute < 10) {
            minuteText = '0' + minute;
        } else {
            minuteText = minute.toString();
        }

        option.value = `${hourText}:${minuteText}`;
        minuteList.appendChild(option);
    }
}

let postTheFormButton = document.getElementById('postForm');

postTheFormButton.onclick = function (event) {
    let postHabits = [];
    for (let item of habitTimes) {
        let postHabit = {
            Day: habitDate.value,
            Range: {
                startDate: null,
                endDate: null
            },
            type : '',
            habit : ''
        };

        ({ range: { start: postHabit.Range.startDate, end: postHabit.Range.endDate }, habit: postHabit.habit, habitType: postHabit.type } = item);
        postHabits.push(postHabit);
    }

    let dayHabitTimes = {
        Date: habitDate.value,
        habitTimes: postHabits
    }

    fetch('/Day/EditDay', {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dayHabitTimes)
    })
    .then(res => res.json())
        .then(data => {
            if (data.success && data.redirect != '' && data.redirect != null) {
                console.log(data );
                window.location.replace(data.redirect);
            }
        })
    .catch(err => console.error(err));
}

//colring based on types while in selection mode