using System.Drawing;

namespace Daily.Models
{
    public class Habit
    {
        public Guid Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string Color { get; set; }
    }
}
