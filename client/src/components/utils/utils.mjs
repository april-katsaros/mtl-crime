import { toTitleCase } from '../../../../server/utils/validator.js';

const minHue = 120;
const maxHue = 240;
const hueRange = maxHue - minHue;
const step = 25;
const hueSteps = hueRange / step;

const colorArray = [];
for (let index = 0; index < hueSteps; index++) {
  const hue = minHue + step * index;
  colorArray.push(`hsl(${hue}, 70%, 60%)`);
}

export function getChartOptions(operation, groupByField) {
  const isSmallScreen = window.innerWidth < 768;

  return {
    responsive: true,
    maintainAspectRatio: !isSmallScreen,
    aspectRatio: isSmallScreen ? 1 : 2,
    plugins: {
      title: {
        display: true,
        text: `Crime ${operation} by ${groupByField}`,
        color: '#120501'
      },
      font: {
        size: 16
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        tick: {
          color: '#120501'
        }
      },
      x: {
        ticks: {
          color: '#120501'
        }
      }
    }
  };
}

export function getChartData(operation, groupByField, data) {
  const operationKey = `${operation}${toTitleCase(groupByField)}`;
  const randColor = colorArray[Math.floor(colorArray.length / 2)];
  const labels = data.map((entry) => entry._id);
  const values = data.map((entry) => entry[operationKey]);

  return {
    labels,
    datasets: [
      {
        label: `Crime ${operation}`,
        data: values,
        backgroundColor: [randColor],
        borderColor: darkerColors([randColor]),
        borderWidth: 1
      }
    ]
  };
}

export function getComparisonChartData(operation, groupByField, data) {
  const operationKey = `${operation}${toTitleCase(groupByField)}`;

  const keys = data.map((entry) => Object.keys(entry)[0]);

  const firstKey = keys[0];
  const firstGroup = data[0][firstKey];

  if (!Array.isArray(firstGroup)) {
    return { labels: [], datasets: [] };
  }

  const labels = firstGroup.map((entry) => entry._id);

  const datasets = keys.map((key, index) => {
    const randColor = color();
    const stats = data.find((entry) => Object.keys(entry)[0] === key)[key];

    return {
      label: key,
      data: stats.map((entry) => entry[operationKey]),
      backgroundColor: colorArray[index],
      borderColor: darkerColors([randColor]),
      borderWidth: 1
    };
  });

  return {
    labels,
    datasets
  };
}

export async function fetchMax(operation, groupByField, setMax) {
  const rawQueryParams = { operation, groupByField, limit: 1 };
  const queryParams = new URLSearchParams(rawQueryParams);

  fetch(`/api/v1/crimes/stats?${queryParams}`)
    .then(res => res.json())
    .then(json => {
      setMax(prev => prev !== json.total ? json.total : prev);
    })
    .catch(console.error);
}

export async function fetchStats(
  operation,
  groupByField,
  setData,
  limit = 250,
  offset = 0
) {
  const rawQueryParams = { operation, groupByField, limit, offset };
  const queryParams = new URLSearchParams(rawQueryParams);
  try {
    const res = await fetch(`/api/v1/crimes/stats?${queryParams.toString()}`);
    const json = await res.json();
    const stats = json.stats || [];

    setData(prev =>
      JSON.stringify(prev) !== JSON.stringify(stats) ? stats : prev
    );
  } catch (err) {
    console.error(err);
  }  
}

export async function fetchComparisonStats(
  operation, 
  groupByField, 
  comparator, 
  setData, 
  limit = 250, 
  offset = 0) {
  try {
    const values = await fetchAllValuesForField(comparator.trim());
    if (!values || values.length === 0) {
      setData([]);
      return;
    }

    const requests = values.map(value => {
      const params = new URLSearchParams({
        operation,
        groupByField,
        condition: `${comparator}:${value}`,
        limit,
        offset
      });

      return fetch(`/api/v1/crimes/stats?${params.toString()}`)
        .then(res => res.json())
        .then(json => ({
          [value]: json.stats || []
        }));
    });

    const allResults = await Promise.all(requests);

    setData(allResults);

  } catch (err) {
    console.error(err);
    setData([]);
  }
}

async function fetchAllValuesForField(field) {
  const rawQueryParams = { groupByField: field, operation: 'count'};
  const queryParams = new URLSearchParams(rawQueryParams);
  const values = [];

  try {
    let res = await fetch(`/api/v1/crimes/stats?${queryParams.toString()}`);
    let json = await res.json();

    json.stats.forEach(s => values.push(s._id));

    let offset = json.limit;

    while (offset < json.total) {
      queryParams.set('offset', offset);
      /* eslint-disable-next-line no-await-in-loop */
      res = await fetch(`/api/v1/crimes/stats?${queryParams.toString()}`);
      /* eslint-disable-next-line no-await-in-loop */
      json = await res.json();

      json.stats.forEach(s => values.push(s._id));

      offset += json.limit;
    }

    return values;
  } catch (err) {
    console.error(err);
    return null;
  }
}

export const color = () => `hsl(${Math.floor(Math.random() * (240 - 120) + 120)}, 70%, 60%)`;
export const colors = (arr) => arr.map(
  () => `hsl(${Math.floor(Math.random() * (300 - 90) + 90)}, 70%, 60%)`);
export const darkerColors = (arr) => arr.map((color) => color.replace('60%', '40%'));