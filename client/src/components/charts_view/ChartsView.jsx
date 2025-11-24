/* eslint-disable @stylistic/max-len */
import { useEffect, useRef, useState, lazy } from 'react';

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
      <h2>Crimes in charts</h2>
      <ChartsViewDescription />
      <p><em>Disclaimer: Chart Scales change dynamically</em></p>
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

function ChartsViewDescription() {
  return (
    <div>
      <p>
        The Charts View provides an interactive way to analyze Montreal&apos;s crime data from 2020 to 2021. Users can explore trends across years, neighbourhoods, postal codes, cities, and crime categories using dynamic charts that adjust based on the data.
      </p>
      <p>
        By using the charts, you can:
      </p>
      <ul>
        <li>Compare crime trends over time</li>
        <li>Identify which areas have higher or lower crime rates</li>
        <li>Analyze different types of crime, from property to violent incidents</li>
        <li>Spot patterns and anomalies across neighbourhoods and postal codes</li>
      </ul>
      <p>
        The Charts View complements the Map and Overview sections by providing a data-driven, visual perspective on crime patterns, helping residents, students, and visitors understand safety trends across the city.
      </p>
    </div>
  );
}