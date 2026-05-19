namespace Daily.Models.ViewModels
{
    public class DayHabitTime
    {
        public DateOnly Date { get; set; }
        public List<HabitTime> habitTimes { get; set; }
    }
}
