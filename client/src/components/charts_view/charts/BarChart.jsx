import { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { toTitleCase } from '../../../../../server/utils/validator.js';
/*eslint-disable-next-line @stylistic/max-len*/
import { getChartData, getChartOptions, fetchMax, fetchStats, fetchComparisonStats, getComparisonChartData } from '../../utils/utils.mjs';
import PaginationControls from '../../utils/PaginationControls.jsx';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function BarChart({ operation, groupByField }) {
  const showPerBatch = 5;
  const comparator = 'year';
  const [limit] = useState(showPerBatch + 1);
  const [offset, setOffset] = useState(0);
  const [max, setMax] = useState(0);
  const [data, setData] = useState([]);
  const [comparisonMode, setComparisonMode] = useState(false);

  useEffect(() => {
    fetchMax(operation, groupByField, setMax);
  }, [operation, groupByField]);

  useEffect(() => {
    if (!comparisonMode) {
      fetchStats(operation, groupByField, setData, limit, offset);
    } else {
      fetchComparisonStats(operation, groupByField, comparator, setData, limit, offset);
    }
  }, [operation, groupByField, limit, offset, comparisonMode]);

  const chartData = comparisonMode ? 
    getComparisonChartData(operation, groupByField, data) : 
    getChartData(operation, groupByField, data);

  const options = getChartOptions(operation, groupByField);

  if (!data.length) return <p>Loading chart...</p>;

  return (
    <section className="chart">
      <h3>Crime {operation} by {groupByField.replace('_', ' ')}</h3>
      <PaginationControls 
        showPerBatch={showPerBatch} 
        offset={offset} 
        setOffset={setOffset} 
        limit={limit} 
        max={max}
        displayComparison = {true}
        comparisonMode={comparisonMode} 
        setComparisonMode={setComparisonMode}
        id = {`${operation}${toTitleCase(groupByField)}`}
      />
      <Bar data={chartData} options={options} />
    </section>
  );
}
