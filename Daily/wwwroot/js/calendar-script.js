
let date = new Date();

(async function init() {
    fillViewport();
})();


window.addEventListener('scroll', async () => { //made event listener function async
    let docHeight = document.documentElement.clientHeight;
    let docBottom = document.documentElement.getBoundingClientRect().bottom;
    if (docBottom <= docHeight + 100) {
        for (let _ = 0; _ < 12; _++) {
            await createCalendar(date);
            date = new Date(date.getFullYear(), date.getMonth() + 1, 1);
        }
    }
})

async function createCalendar(date) {
    const response = await fetch(`LoadMonth?year=${date.getFullYear()}&month=${date.getMonth() + 1}`);
    const html = await response.text();
    document.getElementById('calendar-container').insertAdjacentHTML('beforeend', html);
}

async function fillViewport() {
    let lastBottom, docHeight;
    do {
        await createCalendar(date);
        date.setMonth(date.getMonth() + 1);

        const tables = document.querySelectorAll('#calendar-container table');
        const lastTable = tables[tables.length - 1];

        lastBottom = lastTable.getBoundingClientRect().bottom;
        docHeight = document.documentElement.clientHeight;
                  
    } while (lastBottom < docHeight);
}