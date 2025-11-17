export function getChartOptions(operation, groupByField) {
    const isSmallScreen = window.innerWidth < 768;

    return {
        responsive: true,
        maintainAspectRatio: !isSmallScreen,
        aspectRatio: isSmallScreen ? 1 : 2,
        plugins: {
            title: {
                display: true,
                text: `Crime ${operation} by ${groupByField}`
            },
            font: {
                size: 16
            }
        },
         scales: {
            y: {
                beginAtZero: true
      }
    }
    }
}

export async function fetchMax(operation, groupByField, setMax) {
  const rawQueryParams = { operation, groupByField, limit: 1 };
  const queryParams = new URLSearchParams(rawQueryParams);

  fetch(`/api/v1/crimes/stats?${queryParams}`)
    .then(res => res.json())
    .then(json => {
      setMax(prev => (prev !== json.total ? json.total : prev));
    })
    .catch(console.error);
}

export async function fetchStats(
  operation,
  groupByField,
  setData,
  comparator = null,
  limit = 250,
  offset = 0
) {
  const rawQueryParams = { operation, groupByField, limit, offset };
  const queryParams = new URLSearchParams(rawQueryParams);

  if (!comparator) {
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

    return;
  }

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
        condition: `${comparator}:${value}`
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
  const rawQueryParams = { groupByField: field, operation: "count" };
  const queryParams = new URLSearchParams(rawQueryParams);
  const values = [];

  try {
    let res = await fetch(`/api/v1/crimes/stats?${queryParams.toString()}`);
    let json = await res.json();

    json.stats.forEach(s => values.push(s._id));

    let offset = json.limit;

    while (offset < json.total) {
      queryParams.set("offset", offset);
      res = await fetch(`/api/v1/crimes/stats?${queryParams.toString()}`);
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
export const colors = (arr) => arr.map(() => `hsl(${Math.floor(Math.random() * (300 - 90) + 90)}, 70%, 60%)`);
export const darkerColors = (arr) => arr.map((color) => color.replace('60%', '40%'));