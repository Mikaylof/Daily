using System.Globalization;
using Daily.Models;

namespace Daily.Repositories
{
    public class DayRepository : IDayRepository
    {
        private static List<Day> _days { get; set; } = new List<Day>();
        
        public Day CreateEmptyDay(DateOnly date)
        {
            Day day = new Day() { Id = new Guid(), Date = date};
            _days.Add(day);
            return day;
        }

        public Day? GetDayByDate(DateOnly date)
        {
            return _days.FirstOrDefault(d => d.Date == date);
        }

        public IQueryable<Day> GetDays()
        {
            return _days.AsQueryable();
        }

        public bool UpdateDay(Day day)
        {
            var oldDay = _days.FirstOrDefault(d => d.Id == day.Id);
            if (oldDay != null)
            {
                oldDay.HabitTimes = day.HabitTimes;
                oldDay.Habits = day.Habits;
                return true;
            }
            return false;
        }
    }
}
