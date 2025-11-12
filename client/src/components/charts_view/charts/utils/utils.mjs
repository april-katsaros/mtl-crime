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
export const color = () => `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`;
export const colors = (arr) => arr.map(() => `hsl(${Math.floor(Math.random() * 360)}, 70%, 60%)`);
export const darkerColors = (arr) => arr.map((color) => color.replace('60%', '40%'));