import ChartHandler from './ChartHandler.jsx';
import './ChartsView.css';
export default function ChartsView() {
  const operation = 'count';
  const fields = ['year', 'city', 'neighbourhood', 'postal_code', 'category'];
  return (
    <main>
      <h2>Charts</h2>
      <div className="chartContainer">
        {fields.map(
          field => <ChartHandler key={field} operation={operation} groupByField={field} />
        )}
      </div>
    </main>
  );
}