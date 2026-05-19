namespace Daily.Models
{
    public class Day
    {
        public Guid Id { get; set; }
        public DateOnly Date { get; set; }
        public List<Habit>? Habits { get; set; } //will remove this in future
        public List<HabitTime>? HabitTimes { get; set; }
    }
}
