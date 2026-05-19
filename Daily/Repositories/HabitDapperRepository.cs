using Daily.Helpers;
using Daily.Models;
using Dapper;
using Microsoft.Data.SqlClient;

namespace Daily.Repositories
{
    public class HabitDapperRepository : DapperRepositoryBase, IHabitRepository
    {
        public HabitDapperRepository(IConfiguration configuration) : base(configuration) {}

        public void CreateHabit(Habit habit)
        {
            using var connection = GetConnection();
            var parameters = new { Name = habit.Name, Description = habit.Description, Color = habit.Color };
            connection.Query("spHabit_Create", parameters, commandType: System.Data.CommandType.StoredProcedure);
        }

        public bool DeleteHabit(Guid id)
        {
            using var connection = GetConnection();
            connection.Query("spHabit_DeleteByID", new {Id = id}, commandType: System.Data.CommandType.StoredProcedure);
            return true;
        }

        public Habit? GetHabit(Guid id)
        {           
            using var connection = GetConnection();
            var habit = connection.QuerySingleOrDefault<Habit>("spHabit_GetByID", new { Id = id}, commandType: System.Data.CommandType.StoredProcedure);

            return habit;
        }

        public IQueryable<Habit> GetHabits()
        {
            using var connection = GetConnection();
            var habits = connection.Query<Habit>("spHabit_GetAll", commandType: System.Data.CommandType.StoredProcedure);
            
            return habits.AsQueryable();
        }

        public bool UpdateHabit(Habit habit)
        {
            using var connection = GetConnection();
            var parameters = new {Id = habit.Id, Name = habit.Name, Description = habit.Description, Color = habit.Color };
            connection.Query("spHabit_Update", parameters, commandType: System.Data.CommandType.StoredProcedure);
            return true;
        }
    }
}
