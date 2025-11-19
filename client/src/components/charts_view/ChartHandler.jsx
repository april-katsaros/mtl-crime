import { useState, useEffect, Suspense, lazy } from 'react';
import { fetchMax } from '../utils/utils.mjs';

export default function   ChartHandler({operation, groupByField, isVisible}) {
  const [total, setTotal] = useState(null);
  const [ChartComponent, setChartComponent] = useState(null);

  useEffect(() => {
    if (!isVisible) return;
    fetchMax(operation, groupByField, setTotal);
  }, [operation, groupByField, isVisible]);

  useEffect(() => {
    if (!isVisible || total === null) return;

    let lazyComponent;

    if (groupByField === 'year') {
      lazyComponent = lazy(() => import('./charts/LineChart.jsx'));
    } else if (total <= 100) {
      lazyComponent = lazy(() => import('./charts/BarChart.jsx'));
    } else {
      lazyComponent = lazy(() => import('./charts/PolarAreaChart.jsx'));
    }

    setChartComponent(() => lazyComponent);
  }, [groupByField, total, isVisible]);

  if (!isVisible) return <p>Chart for {groupByField} is loading soon...</p>;
  if (!total) return <p>Loading chart data...</p>;
  if (!ChartComponent) return <p>Loading chart...</p>;

  return <Suspense fallback={<p>Loading chart...</p>}>
    <ChartComponent operation={operation} groupByField={groupByField} />
  </Suspense>;

  
}