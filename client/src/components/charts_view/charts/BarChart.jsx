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
import { color, darkerColors, getChartOptions } from './utils/utils.mjs';
import ChartControls from './utils/ChartControls.jsx';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function BarChart({ operation, groupByField }) {
  const showPerBatch = 5;
  const [limit] = useState(showPerBatch + 1);
  const [offset, setOffset] = useState(0);
  const [max, setMax] = useState(0);
  const [data, setData] = useState([]);

  useEffect(() => {
    const rawQueryParams = {
      operation: operation,
      groupByField: groupByField,
      limit: 1
    };
    const queryParams = new URLSearchParams(rawQueryParams);
    
    fetch(`/api/v1/crimes/stats?${queryParams.toString()}`)
      .then(res => res.json())
      .then(json => setMax(json.total))
      .catch(console.error);
  }, [operation, groupByField]);

  useEffect(() => {
    const rawQueryParams = {
      operation: operation,
      groupByField: groupByField,
      limit: limit,
      offset: offset
    };
    const queryParams = new URLSearchParams(rawQueryParams);
    
    fetch(`/api/v1/crimes/stats?${queryParams.toString()}`)
      .then(res => res.json())
      .then(json => setData(json.stats))
      .catch(console.error);
  }, [operation, groupByField, limit, offset]);

  const labels = data.map((entry) => entry._id);
  const values = data.map((entry) => entry[`${operation}${toTitleCase(groupByField)}`]);
  const randColor = color();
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
      <ChartControls 
        showPerBatch={showPerBatch} 
        offset={offset} 
        setOffset={setOffset} 
        limit={limit} 
        max={max} />
      <Bar data={chartData} options={options} />
    </section>
  );
}
