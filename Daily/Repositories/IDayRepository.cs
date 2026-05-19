using Microsoft.AspNetCore.Authentication.OAuth.Claims;
using System.Globalization;
using Daily.Models;

namespace Daily.Repositories
{
    public interface IDayRepository
    {
        IQueryable<Day> GetDays();
        Day? GetDayByDate(DateOnly date);
        Day CreateEmptyDay(DateOnly date);
        bool UpdateDay(Day day);
    }
}
