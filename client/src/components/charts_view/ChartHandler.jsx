import { useState, useEffect } from 'react';
import BarChart from './charts/BarChart.jsx';
import LineChart from './charts/LineChart.jsx';
import PolarAreaChart from './charts/PolarAreaChart.jsx';
import { fetchMax } from './charts/utils/utils.mjs';

export default function ChartHandler({operation, groupByField}) {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetchMax(operation, groupByField, setData);
        
  }, [operation, groupByField]);

  if (!data || !data.stats) return null;

  if (groupByField === 'year') {
    return <LineChart 
      operation={operation} 
      groupByField={groupByField}
    />;
  }

  if (data.total === 0) {
    return <h3>There are no crimes in the database to display</h3>;
  } else if (data.total <= 100) {
    return <BarChart 
      operation={operation} 
      groupByField={groupByField}
    />;
  } else {
    return <PolarAreaChart 
      operation={operation} 
      groupByField={groupByField} 
    />;
  }
}