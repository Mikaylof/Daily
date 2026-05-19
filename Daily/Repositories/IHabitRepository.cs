using Daily.Models;

namespace Daily.Repositories
{
    public interface IHabitRepository
    {
        IQueryable<Habit> GetHabits();
        Habit? GetHabit(Guid id);
        void CreateHabit(Habit habit); 
        bool UpdateHabit(Habit habit);
        bool DeleteHabit(Guid id);
    }
}
