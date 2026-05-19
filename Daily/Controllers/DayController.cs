using Daily.Extensions;
using Daily.Models;
using Daily.Models.ViewModels;
using Daily.Repositories;
using Microsoft.AspNetCore.Mvc;
using Daily.Helpers;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace Daily.Controllers
{
    public class DayController : Controller
    {
        private IDayRepository _dayRepository;
        private IHabitRepository _habitRepository;
        private IHabitTimeRepository _habitTimeRepository;
        public DayController(IDayRepository dayRepository, IHabitRepository habitRepository, IHabitTimeRepository habitTimeRepository)
        {
            _dayRepository = dayRepository;
            _habitRepository = habitRepository;
            _habitTimeRepository = habitTimeRepository;
        }

        public IActionResult LoadMonth(int year, int month)
        {
            var monthStart = new DateTime(year, month, 1);
            var monthEnd = monthStart.AddMonths(1).AddDays(-1);

            var habitTimes = _habitTimeRepository.GetHabitTimes(monthStart.DateOnly(), monthEnd.DateOnly());

            var monthHabitDayVM = new MonthHabitTimesVM() { MonthStart = monthStart, HabitTimes = habitTimes.ToList() };

            return PartialView("~/Views/Day/Partials/_CalendarPartial.cshtml", monthHabitDayVM);
        }

        public IActionResult Months()
        {
            return View();
        }

        public IActionResult EditDay(DateTime date)
        {
            var dateOnly = date.Date.DateOnly();

            List<HabitTime> habitTimes = _habitTimeRepository.GetHabitTimes(dateOnly).ToList();

            EditDayVM editDayVM = new EditDayVM { HabitTimes = habitTimes, Habits = _habitRepository.GetHabits().ToList(), Date = dateOnly };
            return View(editDayVM);
        }

        [HttpPost]
        public IActionResult EditDay([FromBody] DayHabitTime dayHabitTimes)
        {
            _habitTimeRepository.UpdateAllByDate(dayHabitTimes.Date, dayHabitTimes.habitTimes);
            var redirectUrl = Url.Action("Months", "Day");
            return Json(new { success = true, message = "Habit times received", redirect = redirectUrl ?? "" });
        }
    }
}
