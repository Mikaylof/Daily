namespace Daily.Extensions
{
    public static class DateTimeExtension
    {
        public static DateOnly DateOnly (this DateTime dateTime)
            => new DateOnly(dateTime.Year,dateTime.Month, dateTime.Day);
        
    }
}
