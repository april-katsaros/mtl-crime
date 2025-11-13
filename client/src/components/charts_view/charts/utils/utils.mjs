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

export async function fetchStats(operation, groupByField, setData, limit = 250, offset = 0) {
  const rawQueryParams = { operation, groupByField, limit, offset };
  const queryParams = new URLSearchParams(rawQueryParams);

  fetch(`/api/v1/crimes/stats?${queryParams}`)
    .then(res => res.json())
    .then(json => {
      setData(prev => {
        const newStats = json.stats || [];
        return JSON.stringify(prev) !== JSON.stringify(newStats) ? newStats : prev;
      });
    })
    .catch(console.error);
}

export const color = () => `hsl(${Math.floor(Math.random() * (240 - 120) + 120)}, 70%, 60%)`;
export const colors = (arr) => arr.map(() => `hsl(${Math.floor(Math.random() * (300 - 90) + 90)}, 70%, 60%)`);
export const darkerColors = (arr) => arr.map((color) => color.replace('60%', '40%'));