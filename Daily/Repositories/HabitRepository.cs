using Daily.Models;

namespace Daily.Repositories
{
    public class HabitRepository : IHabitRepository
    {
         private static List<Habit> _habits = new List<Habit> {
                new Habit {Id = Guid.NewGuid(), Name = "Sleeping", Description = "Sleeping at time" , Color = "#003049"},
                new Habit {Id = Guid.NewGuid(), Name = "Eating", Description = "Eating three times a day" , Color = "#d62828"},
                new Habit {Id = Guid.NewGuid(), Name = "Working out", Description = "Excerises" , Color = "#f77f00"},
                new Habit {Id = Guid.NewGuid(), Name = "Coding", Description = "Practice and learn every day" , Color = "#fcbf49"},
                new Habit {Id = Guid.NewGuid(), Name = "Brush teeth", Description = "clean teeth better health", Color = "#eae2b7"},
            };
        
        public IQueryable<Habit> GetHabits()
        {
            return _habits.AsQueryable();
        }
        public void CreateHabit(Habit habit)
        {
            habit.Id = Guid.NewGuid();
            _habits.Add(habit);
        }

        public bool DeleteHabit(Guid id)
        {
           return _habits.RemoveAll(i => i.Id == id) > 0;
        }

        public Habit? GetHabit(Guid id)
        {
            return _habits.Find(i => i.Id == id);
        }

        public bool UpdateHabit(Habit habit)
        {
            var oldHabit = _habits.Find(i => i.Id == habit.Id);
            if (oldHabit != null)
            {
                oldHabit.Name = habit.Name;
                oldHabit.Description = habit.Description;
                oldHabit.Color = habit.Color;
                return true;
            }
            return false;
        }
    }
}
