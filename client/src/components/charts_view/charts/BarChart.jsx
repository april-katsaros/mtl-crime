import { useState } from 'react';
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

export default function BarChart({ operation, groupByField, data }) {
  const showPerBatch = 5;
  /*eslint-disable no-unused-vars*/
  const [limit, setLimit] = useState(showPerBatch + 1);
  const [offset, setOffset] = useState(0);
  const [max, setMax] = useState(0);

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

  return(
    <section>
      <h3>Crime {operation} by {groupByField}</h3>
      <div>
        <button
          onClick={() => {
            setOffset(Math.max(0, offset - showPerBatch));
          }}
          disabled={offset === 0}
        >
          Previous Batch
        </button>
        <button
          onClick={() => {
            setOffset(Math.min(max - limit, offset + showPerBatch));
          }}
          disabled={offset + limit >= max}
        >
          Next Batch
        </button>
      </div>
      <Bar data={chartData} options={options} />
    </section>
  );
}