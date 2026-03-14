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
  Filler
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const StockChart = ({ historicalPrices = [], symbol = '' }) => {
  if (!historicalPrices || historicalPrices.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        No historical data available
      </div>
    );
  }

  const labels = historicalPrices.map((p, i) => {
    const date = new Date(p.timestamp);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  });

  const prices = historicalPrices.map(p => p.price);
  const isPositive = prices.length >= 2 && prices[prices.length - 1] >= prices[0];

  const lineColor = isPositive ? '#10b981' : '#ef4444';
  const bgColor = isPositive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)';

  const data = {
    labels,
    datasets: [{
      label: `${symbol} Price`,
      data: prices,
      borderColor: lineColor,
      backgroundColor: bgColor,
      borderWidth: 2,
      pointRadius: 0,
      pointHoverRadius: 5,
      pointHoverBackgroundColor: lineColor,
      pointHoverBorderColor: '#fff',
      pointHoverBorderWidth: 2,
      tension: 0.4,
      fill: true
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index'
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1a1f2e',
        titleColor: '#f1f5f9',
        bodyColor: '#94a3b8',
        borderColor: 'rgba(99, 102, 241, 0.3)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (ctx) => `$${ctx.parsed.y.toFixed(2)}`
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(99, 102, 241, 0.06)' },
        ticks: { color: '#64748b', maxTicksLimit: 8, font: { size: 11 } }
      },
      y: {
        grid: { color: 'rgba(99, 102, 241, 0.06)' },
        ticks: {
          color: '#64748b',
          font: { size: 11 },
          callback: (val) => `$${val.toFixed(0)}`
        }
      }
    }
  };

  return (
    <div style={{ height: '350px', position: 'relative' }}>
      <Line data={data} options={options} />
    </div>
  );
};

export default StockChart;
