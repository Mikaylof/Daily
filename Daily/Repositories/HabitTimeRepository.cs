using Daily.Models;

namespace Daily.Repositories
{
    public class HabitTimeRepository : IHabitTimeRepository
    {
        private static List<HabitTime> _habitTimes { get; set; } = new List<HabitTime>();

        public void DeleteAllByDate(DateOnly date)
        {
            _habitTimes.RemoveAll(h => h.Day == date);
        }

        public IQueryable<HabitTime> GetHabitTimes()
        {
            return _habitTimes.AsQueryable();
        }

        public IQueryable<HabitTime> GetHabitTimes(DateOnly date)
        {
            return _habitTimes.Where(h => h.Day == date).AsQueryable();
        }

        public IQueryable<HabitTime> GetHabitTimes(DateOnly startDate, DateOnly endDate)
        {
            return _habitTimes.Where(h => h.Day >= startDate && h.Day <= endDate).AsQueryable();
        }

        public void UpdateAllByDate(DateOnly date, List<HabitTime> newHabitTimes)
        {
            _habitTimes.RemoveAll(h => h.Day == date);

            _habitTimes.AddRange(newHabitTimes);
        }
    }
}
