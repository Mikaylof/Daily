namespace Daily.Helpers
{
    public class DateRange
    {
        private DateTime _startDate;
        private DateTime _endDate;
        public DateTime startDate
        {
            get { return _startDate; }
            set
            {

                if(_endDate != default && value > _endDate)
                {
                    throw new ArgumentException("Start date can't be later than end date");
                }
                else
                {
                    _startDate = value;
                }
            }
        }
        public DateTime endDate
        {
            get { return _endDate; }
            set
            {

                if (_startDate != default && value < _startDate)
                {
                    throw new ArgumentException("End date can't be earlier than start date");
                }
                else
                {
                    _endDate = value;
                }
            }
        }

        public DateRange() {}

        public DateRange(DateTime startDate, DateTime endDate)
        {
            this.startDate = startDate;
            this.endDate = endDate;
        }

        public bool InRange(DateTime date) 
            => (date >= startDate && date <= endDate);
               
       
    }
}
