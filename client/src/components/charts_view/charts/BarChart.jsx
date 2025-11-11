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

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function BarChart({ operation, groupByField }) {
  const showPerBatch = 5;
  /*eslint-disable no-unused-vars*/
  const [limit, setLimit] = useState(showPerBatch + 1);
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

  const chartData = {
    labels: labels,
    datasets: [
      {
        label: 'Crime Count',
        data: values,
        backgroundColor: 'rgba(0, 191, 255, 0.75)',
        borderColor: 'rgba(0, 64, 127, 1)',
        borderWidth: 1
      }
    ]
  };

  const options = {
    plugins: {
      title: {
        display: true,
        text: `Crime ${operation} by ${groupByField}`
      },
      font: {
        size: 32
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  if (!data.length) return <p>Loading chart...</p>;

  const offsetAt0 = offset === 0;
  const offsetAtMax = offset + limit >= max;

  let controls;
  if (offsetAt0 && offsetAtMax) {
    controls = <p>Showing all results</p>;
  } else {
    controls = 
      <div>
        <button
          onClick={() => setOffset(Math.max(0, offset - showPerBatch))}
          disabled={offsetAt0}
        >
          Previous Batch
        </button>
        <button
          onClick={() => setOffset(Math.min(max - limit, offset + showPerBatch))}
          disabled={offsetAtMax}
        >
          Next Batch
        </button>
      </div>
    ;
  }

  return (
    <section>
      <h3>Crime {operation} by {groupByField}</h3>
      {controls}
      <Bar data={chartData} options={options} />
    </section>
  );
}
