namespace Daily.Models.ViewModels
{
    public class EditDayVM
    {
        public List<HabitTime> HabitTimes { get; set; }
        public List<Habit> Habits { get; set; }
        public DateOnly Date {  get; set; }
    }
}
