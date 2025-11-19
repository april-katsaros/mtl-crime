import { useEffect, useRef, useState, lazy, Suspense } from 'react';
// import ChartHandler from './ChartHandler.jsx';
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
    }, { root: null, rootMargin: '250px 0px', threshold: 0.25 });

    // Resize Observer launches IntersectionObserver
    // once body finishes resizing e.g.
    // all components are rendered
    // then IntersectionObserver can fire with more accuracy
    // although sometimes some fetches may happen without
    // being explicitly triggered
    // it often depends on scroll position on reload
    const resizeObserver = new ResizeObserver(() => {
      requestAnimationFrame(() => {
        chartRefs.current.forEach(ref => ref && observer.observe(ref));
        resizeObserver.disconnect();
      });
    });

    resizeObserver.observe(document.body);


    return () => {
      resizeObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <section className="chartsView" id={id}>
      <p><em>Disclaimer: Chart Scales change dynamically</em></p>
      <h2>Crime in charts</h2>
      <main className="chartContainer">
        <Suspense fallback={<div>Loading Chart Handler...</div>}>
          {charts.map((chart, index) => 
            <div
              key={chart.key}
              ref={el => chartRefs.current[index] = el}
            >
              <LazyChartHandler
                operation={chart.operation}
                groupByField={chart.groupByField}
                isVisible={chartStatuses[index]}
              />
            </div>
          )}
        </Suspense>
      </main>
    </section>
  );
}