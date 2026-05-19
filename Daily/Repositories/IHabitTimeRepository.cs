using Daily.Models;
using Microsoft.Identity.Client;

namespace Daily.Repositories
{
    public interface IHabitTimeRepository
    {
        //get all
        IQueryable<HabitTime> GetHabitTimes();

        //get all habit times with given date
        IQueryable<HabitTime> GetHabitTimes(DateOnly date);
        //get all habit times between given dates
        IQueryable<HabitTime> GetHabitTimes(DateOnly startDate, DateOnly endDate);


        //delete all habit times with given date
        void DeleteAllByDate(DateOnly date);

        //implpement updates.
        void UpdateAllByDate(DateOnly date, List<HabitTime> newHabitTimes);
    }
}
