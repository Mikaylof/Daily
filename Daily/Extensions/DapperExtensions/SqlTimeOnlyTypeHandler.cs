using Dapper;
using System.Data;

namespace Daily.Extensions.DapperExtensions
{
    public class SqlTimeOnlyTypeHandler : SqlMapper.TypeHandler<TimeOnly>
    {
        public override void SetValue(IDbDataParameter parameter, TimeOnly value) =>
            parameter.Value = value.ToString();            
        
        public override TimeOnly Parse(object value) => 
            TimeOnly.FromTimeSpan(((DateTime)value).TimeOfDay);
        
    }
}
