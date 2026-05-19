using Daily.Helpers;
using Daily.Models;
using Dapper;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace Daily.Repositories
{
    public class HabitTimeDapperRepository : DapperRepositoryBase, IHabitTimeRepository
    {
        public HabitTimeDapperRepository(IConfiguration configuration) : base(configuration) { }
        
        public void DeleteAllByDate(DateOnly date)
        {
            using var connection = GetConnection();
            connection.Query("spHabitTime_DeleteAllByDate",new {DateInput = date }, commandType: System.Data.CommandType.StoredProcedure);
        }

        private static HabitTime DateRangeMap (HabitTime habitTime, DateRange range)
        {
            habitTime.Range = range;
            return habitTime;
        }

        public IQueryable<HabitTime> GetHabitTimes()
        {
            using var connection = GetConnection();
            var habitTimes = connection.Query<HabitTime, DateRange, HabitTime>("spHabitTime_GetAll", commandType: System.Data.CommandType.StoredProcedure, map: DateRangeMap, splitOn: "startDate");
            return habitTimes.AsQueryable();
        }

        public IQueryable<HabitTime> GetHabitTimes(DateOnly date)
        {
            using var connection = GetConnection();
            var habitTimes = connection.Query<HabitTime, DateRange, HabitTime>("spHabitTime_GetAllByDate", DateRangeMap, new { DateInput = date }, commandType: System.Data.CommandType.StoredProcedure, splitOn: "startDate");
            return habitTimes.AsQueryable();
        }

        public IQueryable<HabitTime> GetHabitTimes(DateOnly startDate, DateOnly endDate)
        {
            using var connection = GetConnection();
            var habitTimes = connection.Query<HabitTime, DateRange, HabitTime>("spHabitTime_GetAllBetween", DateRangeMap, new { StartDate = startDate, EndDate = endDate }, commandType: System.Data.CommandType.StoredProcedure, splitOn: "startDate");
            return habitTimes.AsQueryable();
        }

        public void UpdateAllByDate(DateOnly date, List<HabitTime> newHabitTimes)
        {
            using var connection = GetConnection();
            connection.Query("spHabitTime_DeleteAllByDate", new { DateInput = date }, commandType: System.Data.CommandType.StoredProcedure);

            foreach(var habitTime in newHabitTimes)
            {
                var updateParameters = new
                {
                    StartTime = habitTime.Range.startDate,
                    EndTime = habitTime.Range.endDate,
                    habitId = habitTime.habit,
                    type = habitTime.type,
                    Day = habitTime.Day
                };

                connection.Query("spHabitTime_Create", updateParameters, commandType: System.Data.CommandType.StoredProcedure);
            }
        }
    }
}
