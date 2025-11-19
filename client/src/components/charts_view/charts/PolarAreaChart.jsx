import { useState, useEffect, useMemo } from 'react';
import { PolarArea } from 'react-chartjs-2';
import { toTitleCase } from '../../../../../server/utils/validator';

import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { colors, darkerColors, fetchMax, fetchStats, getChartOptions } from '../../utils/utils.mjs';
import PaginationControls from '../../utils/PaginationControls';

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

export default function PolarAreaChart({ operation, groupByField}) {
  const showPerBatch = 15;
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
  const coloredLabels = useMemo(() => colors(labels), [labels]);
  const chartData = {
    labels: labels,
    datasets: [
      {
        label: 'Crime Count',
        data: values,
        backgroundColor: coloredLabels,
        borderColor: darkerColors(coloredLabels),
        borderWidth: 1
      }
    ]
  };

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
      />
      <PolarArea data={chartData} options={options} />
    </section>
  );
}