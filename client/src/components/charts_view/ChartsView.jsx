import ChartHandler from './ChartHandler.jsx';
export default function ChartsView() {
  const operation = 'count';
  const fields = ['city', 'neighbourhood', 'postal_code', 'category', 'year'];
  return (
    <main>
      <h2>Charts</h2>
      {fields.map(field => <ChartHandler key={field} operation={operation} groupByField={field} />)}
    </main>
  );
}