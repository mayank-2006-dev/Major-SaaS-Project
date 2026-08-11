// js/charts.js
// Chart initialization and configuration

let revenueChartInstance = null;

// Common chart options for styling
const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: false
        },
        tooltip: {
            backgroundColor: '#1f2937',
            padding: 12,
            titleFont: { family: 'Inter', size: 13 },
            bodyFont: { family: 'Inter', size: 14 },
            cornerRadius: 8,
            displayColors: false
        }
    }
};

function initDashboardCharts() {
    // Revenue Line Chart
    const revCtx = document.getElementById('revenueChart');
    if (revCtx && !revenueChartInstance) {
        revenueChartInstance = new Chart(revCtx, {
            type: 'line',
            data: {
                labels: chartData.revenue.labels,
                datasets: [{
                    label: 'Revenue',
                    data: chartData.revenue.data,
                    borderColor: '#6c5ce7',
                    backgroundColor: 'rgba(108, 92, 231, 0.1)',
                    borderWidth: 2,
                    tension: 0.4,
                    fill: true,
                    pointBackgroundColor: '#ffffff',
                    pointBorderColor: '#6c5ce7',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                ...commonOptions,
                scales: {
                    y: { 
                        beginAtZero: true,
                        grid: { color: '#e5e7eb', drawBorder: false },
                        ticks: { font: { family: 'Inter' }, color: '#6b7280' }
                    },
                    x: {
                        grid: { display: false, drawBorder: false },
                        ticks: { font: { family: 'Inter' }, color: '#6b7280' }
                    }
                }
            }
        });
    }
}
