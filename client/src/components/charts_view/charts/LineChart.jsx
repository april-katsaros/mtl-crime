import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { toTitleCase } from '../../../../../server/utils/validator.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function LineChart({ operation, groupByField, data }) {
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
        size: 16
      }
    }
  };

  return(
    <section>
      <h3>Crime {operation} by {groupByField}</h3>
      <Line data={chartData} options={options} />;
    </section>
  ); 
}