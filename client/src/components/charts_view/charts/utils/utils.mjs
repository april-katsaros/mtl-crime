export function getChartOptions(operation, groupByField) {
    return {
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