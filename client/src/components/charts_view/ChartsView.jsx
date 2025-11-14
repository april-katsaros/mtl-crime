import { useEffect, useRef, useState } from 'react';
import ChartHandler from './ChartHandler.jsx';
import './ChartsView.css';
export default function ChartsView() {
  const operation = 'count';
  const fields = ['year', 'city', 'neighbourhood', 'postal_code', 'category'];

  const charts = fields.map((chart) => {
    return {
      key: chart,
      operation,
      groupByField: chart
    };
  });

  const [chartStatuses, setChartStatuses] = useState(charts.map(() => false));
  const chartRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = chartRefs.current.indexOf(entry.target);
          if (index !== -1) {
            setChartStatuses(prev =>
              prev.map((status, i) => i === index ? true : status)
            );
            observer.unobserve(entry.target);
          }
        }
      });
    }, { root: null, rootMargin: '250px 0px', threshold: 0.25 });

    chartRefs.current.forEach(chart => chart && observer.observe(chart));

    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <h2>Charts</h2>
      <div className="chartContainer">
        {charts.map((chart, index) => 
          <div
            key={chart.key}
            ref={el => chartRefs.current[index] = el}
          >
            <ChartHandler
              operation={chart.operation}
              groupByField={chart.groupByField}
              isVisible={chartStatuses[index]}
            />
          </div>
        )}
      </div>
    </main>
  );
}