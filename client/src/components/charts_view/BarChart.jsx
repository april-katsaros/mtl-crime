import { Bar } from 'react-chartjs-2';
import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { toTitleCase } from '../../../../server/utils/validator.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function BarChart({operation, groupByField, limit, offset}) {
  const [data, setData] = useState([]);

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

  return <Bar data={chartData} options={options} />;
}