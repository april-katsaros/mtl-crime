import { useState, useEffect, useMemo } from 'react';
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
import { color, darkerColors, getChartOptions, fetchStats } from '../../utils/utils.mjs';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function LineChart({ operation, groupByField}) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchStats(operation, groupByField, setData);
  }, [operation, groupByField]);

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

  return(
    <section className="chart">
      <h3>Crime {operation} by {groupByField.replace('_', ' ')}</h3>
      <Line data={chartData} options={options} />;
    </section>
  ); 
}