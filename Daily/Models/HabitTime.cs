using Daily.Helpers;

namespace Daily.Models
{
    public class HabitTime
    {
        public Guid Id { get; set; }
        //new addition will replace the Day model 
        public DateOnly Day {  get; set; }
        public DateRange Range { get; set; }
        public Guid habit { get; set; }
        public string type { get; set; }
    }
}
