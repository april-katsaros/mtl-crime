import { useState, useEffect } from 'react';
import { PolarArea } from 'react-chartjs-2';
import { toTitleCase } from '../../../../../server/utils/validator';

import {
  Chart as ChartJS,
  RadialLinearScale,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { colors, darkerColors, getChartOptions } from './utils/utils.mjs';
import ChartControls from './utils/ChartControls';

ChartJS.register(RadialLinearScale, ArcElement, Tooltip, Legend);

export default function PolarAreaChart({ operation, groupByField}) {
  const showPerBatch = 15;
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
  const coloredLabels = colors(labels);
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
    <section>
      <h3>Crime {operation} by {groupByField}</h3>
      <ChartControls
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