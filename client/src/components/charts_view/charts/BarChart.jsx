import { useState, useEffect, useMemo } from 'react';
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
import { color, darkerColors, getChartOptions, fetchMax, fetchStats } from '../../utils/utils.mjs';
import PaginationControls from '../../utils/PaginationControls.jsx';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function BarChart({ operation, groupByField }) {
  const showPerBatch = 5;
  const [limit] = useState(showPerBatch + 1);
  const [offset, setOffset] = useState(0);
  const [max, setMax] = useState(0);
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchMax(operation, groupByField, setMax);
  }, [operation, groupByField]);

  useEffect(() => {
    fetchStats(operation, groupByField, setData, limit, offset);
  }, [operation, groupByField, limit, offset]);

  const labels = data.map((entry) => entry._id);
  const values = data.map((entry) => entry[`${operation}${toTitleCase(groupByField)}`]);
  const randColor = useMemo(() => color(), []);
  const chartData = {
    labels: labels,
    datasets: [
      {
        label: 'Crime Count',
        data: values,
        backgroundColor: [randColor],
        borderColor: darkerColors([randColor]),
        borderWidth: 1
      }
    ]
  };

  const options = getChartOptions(operation, groupByField);

  if (!data.length) return <p>Loading chart...</p>;

  return (
    <section>
      <h3>Crime {operation} by {groupByField}</h3>
      <PaginationControls 
        showPerBatch={showPerBatch} 
        offset={offset} 
        setOffset={setOffset} 
        limit={limit} 
        max={max} />
      <Bar data={chartData} options={options} />
    </section>
  );
}
