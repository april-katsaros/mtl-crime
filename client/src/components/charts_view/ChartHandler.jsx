import { useState, useEffect } from 'react';
import BarChart from './charts/BarChart.jsx';

export default function ChartHandler({operation, groupByField}) {
  const [data, setData] = useState([]);
  useEffect(() => {
    const rawQueryParams = {
      operation: operation,
      groupByField: groupByField
    };
    const queryParams = new URLSearchParams(rawQueryParams);
    
    fetch(`/api/v1/crimes/stats?${queryParams.toString()}`)
      .then(res => res.json())
      .then(json => setData(json));
        
  }, [operation, groupByField]);

  if (!data) return null;

  if (groupByField === 'year') {
    return;
  }

  if (data.total === 0) {
    return <h3>There are no crimes in the database to display</h3>;
  } else if (data.total <= 75) {
    <BarChart operation={operation} groupByField={groupByField} data={data.stats} />;
  }
}