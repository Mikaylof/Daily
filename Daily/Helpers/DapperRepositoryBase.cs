using Microsoft.Data.SqlClient;

namespace Daily.Helpers
{
    public class DapperRepositoryBase
    {
        private readonly IConfiguration _configuration;

        protected DapperRepositoryBase(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        protected SqlConnection GetConnection()
        {
            return new SqlConnection(_configuration.GetConnectionString("SqlServer"));
        }
    }
}
