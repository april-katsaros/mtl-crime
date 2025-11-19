import { useEffect, useRef, useState, lazy } from 'react';
import './ChartsView.css';

const LazyChartHandler = lazy(() => import('./ChartHandler.jsx'));
export default function ChartsView({id}) {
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
    }, { root: null, rootMargin: '200px 0px', threshold: 0.2 });

    requestAnimationFrame(() => {
      chartRefs.current.forEach(el => {
        if (el) observer.observe(el);
      });
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="chartsView" id={id}>
      <p><em>Disclaimer: Chart Scales change dynamically</em></p>
      <h2>Crime in charts</h2>
      <main className="chartContainer">
        {charts.map((chart, index) => 
          <div
            ref={el => chartRefs.current[index] = el}
            key={chart.key}
          >
            <LazyChartHandler
              operation={chart.operation}
              groupByField={chart.groupByField}
              isVisible={chartStatuses[index]}
            />
          </div>
        )}
      </main>
    </section>
  );
}