import { useState, useEffect } from 'react';
import BarChart from './charts/BarChart.jsx';
import LineChart from './charts/LineChart.jsx';
import PolarAreaChart from './charts/PolarAreaChart.jsx';
import { fetchMax } from './charts/utils/utils.mjs';

export default function ChartHandler({operation, groupByField, isVisible}) {
  const [total, setTotal] = useState(null);
  useEffect(() => {
    if (!isVisible) return;
    fetchMax(operation, groupByField, setTotal);
  }, [operation, groupByField, isVisible]);

  if (!isVisible) return <p>Chart for {groupByField} is loading soon...</p>;
  if (!total) return <p>Loading chart...</p>;

  if (groupByField === 'year') {
    return <LineChart 
      operation={operation} 
      groupByField={groupByField}
    />;
  }

  if (total === 0) {
    return <h3>There are no crimes in the database to display</h3>;
  } else if (total <= 100) {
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