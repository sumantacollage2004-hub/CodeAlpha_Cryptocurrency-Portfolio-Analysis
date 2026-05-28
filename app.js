Chart.defaults.color = '#64748b';
Chart.defaults.borderColor = '#1a1f3a';
Chart.defaults.font.family = "'Fira Code', monospace";

const BTC = '#f7931a';
const ETH = '#627eea';
const SOL = '#9945ff';
const GREEN = '#22d3a5';
const RED   = '#f43f5e';
const YELLOW= '#fbbf24';

// ── MINI SPARKLINES ─────────────────────────────────────────────────────────

function miniLine(id, data, color) {
  const ctx = document.getElementById(id);
  if (!ctx) return;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.map((_, i) => i),
      datasets: [{
        data,
        borderColor: color,
        borderWidth: 2,
        pointRadius: 0,
        fill: true,
        backgroundColor: color + '20',
        tension: 0.5,
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: { x: { display: false }, y: { display: false } },
      animation: { duration: 1000, easing: 'easeOutQuart' }
    }
  });
}

// BTC: started ~$88K, ATH $126K in Oct, corrected, ~$104K now
miniLine('btcMini', [88, 91, 95, 99, 102, 114, 126, 112, 98, 95, 101, 104], BTC);

// ETH: started ~$2960, ATH $4950 Aug, crashed, ~$2520
miniLine('ethMini', [2960, 3200, 3800, 4400, 4950, 4100, 3200, 2800, 2400, 2300, 2480, 2520], ETH);

// SOL: started ~$189 (May25 low), ATH $294 Jan, crashed to ~$81, recovered to $170
miniLine('solMini', [189, 200, 240, 275, 294, 220, 160, 120, 100, 81, 140, 170], SOL);

// ── 12-MONTH NORMALISED PERFORMANCE ─────────────────────────────────────────

const months = ['May\'25','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan\'26','Feb','Mar','Apr','May\'26'];

new Chart(document.getElementById('perfChart'), {
  type: 'line',
  data: {
    labels: months,
    datasets: [
      {
        label: 'Bitcoin (BTC)',
        data: [100, 103.4, 107.9, 112.5, 115.9, 129.5, 127.2, 111.3, 98.2, 95.5, 102.3, 105.4, 118.2],
        borderColor: BTC,
        backgroundColor: BTC + '12',
        borderWidth: 2.5,
        pointRadius: 4,
        pointBackgroundColor: BTC,
        tension: 0.4,
        fill: false,
      },
      {
        label: 'Ethereum (ETH)',
        data: [100, 108.1, 128.4, 148.7, 167.2, 140.3, 108.1, 94.6, 81.1, 77.7, 83.8, 85.1, 85.1],
        borderColor: ETH,
        backgroundColor: ETH + '12',
        borderWidth: 2.5,
        pointRadius: 4,
        pointBackgroundColor: ETH,
        tension: 0.4,
        fill: false,
      },
      {
        label: 'Solana (SOL)',
        data: [100, 105.8, 127.0, 145.5, 155.6, 116.4, 84.7, 63.5, 52.9, 42.9, 74.1, 89.9, 89.9],
        borderColor: SOL,
        backgroundColor: SOL + '12',
        borderWidth: 2.5,
        pointRadius: 4,
        pointBackgroundColor: SOL,
        tension: 0.4,
        fill: false,
      }
    ]
  },
  options: {
    responsive: true,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#94a3b8', boxWidth: 14, padding: 24, font: { size: 11 } }
      },
      tooltip: {
        backgroundColor: '#0c0e1a',
        borderColor: '#1a1f3a',
        borderWidth: 1,
        titleColor: '#94a3b8',
        bodyColor: '#e2e8f0',
        callbacks: {
          label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}`
        }
      }
    },
    scales: {
      x: { grid: { color: '#1a1f3a' }, ticks: { color: '#64748b', font: { size: 10 } } },
      y: {
        grid: { color: '#1a1f3a' },
        ticks: { color: '#64748b', font: { size: 10 }, callback: v => v },
        title: { display: true, text: 'Indexed Return (Base 100)', color: '#64748b', font: { size: 10 } }
      }
    }
  }
});

// ── VOLATILITY CHART ─────────────────────────────────────────────────────────

new Chart(document.getElementById('volChart'), {
  type: 'bar',
  data: {
    labels: months,
    datasets: [
      {
        label: 'BTC Vol %',
        data: [38, 42, 48, 52, 55, 62, 50, 44, 40, 38, 42, 44, 45],
        backgroundColor: BTC + 'cc',
        borderColor: BTC,
        borderWidth: 1,
        borderRadius: 3,
      },
      {
        label: 'ETH Vol %',
        data: [55, 60, 70, 78, 82, 72, 63, 55, 52, 50, 58, 60, 62],
        backgroundColor: ETH + 'cc',
        borderColor: ETH,
        borderWidth: 1,
        borderRadius: 3,
      },
      {
        label: 'SOL Vol %',
        data: [72, 80, 95, 100, 110, 95, 85, 78, 75, 72, 80, 82, 80],
        backgroundColor: SOL + 'cc',
        borderColor: SOL,
        borderWidth: 1,
        borderRadius: 3,
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: { color: '#94a3b8', boxWidth: 10, padding: 14, font: { size: 10 } }
      },
      tooltip: {
        backgroundColor: '#0c0e1a',
        borderColor: '#1a1f3a',
        borderWidth: 1,
        titleColor: '#94a3b8',
        bodyColor: '#e2e8f0',
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 9 }, maxRotation: 45 } },
      y: {
        grid: { color: '#1a1f3a' },
        ticks: { color: '#64748b', font: { size: 10 }, callback: v => v + '%' },
        beginAtZero: true
      }
    }
  }
});

// ── MONTHLY RETURNS CHART ────────────────────────────────────────────────────

const monthlyRetBTC = [3.4, 4.3, 4.3, 3.0, 11.8, -1.8, -12.5, -11.8, -2.7, 7.1, 3.0, 12.1];
const monthlyRetETH = [8.1, 18.8, 15.8, 12.4, -16.1, -23.0, -12.4, -14.3, -4.2, 7.9, 1.5, 0.0];
const monthlyRetSOL = [5.8, 20.0, 14.6, 7.0, -25.2, -27.3, -25.1, -16.7, -18.8, 72.7, 21.4, 0.0];

new Chart(document.getElementById('returnsChart'), {
  type: 'bar',
  data: {
    labels: ['Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May'],
    datasets: [
      {
        label: 'BTC %',
        data: monthlyRetBTC,
        backgroundColor: monthlyRetBTC.map(v => v >= 0 ? BTC + 'cc' : RED + '88'),
        borderColor: monthlyRetBTC.map(v => v >= 0 ? BTC : RED),
        borderWidth: 1,
        borderRadius: 3,
      },
      {
        label: 'ETH %',
        data: monthlyRetETH,
        backgroundColor: monthlyRetETH.map(v => v >= 0 ? ETH + 'cc' : '#f43f5e88'),
        borderColor: monthlyRetETH.map(v => v >= 0 ? ETH : RED),
        borderWidth: 1,
        borderRadius: 3,
      },
      {
        label: 'SOL %',
        data: monthlyRetSOL,
        backgroundColor: monthlyRetSOL.map(v => v >= 0 ? SOL + 'cc' : '#f43f5e66'),
        borderColor: monthlyRetSOL.map(v => v >= 0 ? SOL : RED),
        borderWidth: 1,
        borderRadius: 3,
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: { color: '#94a3b8', boxWidth: 10, padding: 14, font: { size: 10 } }
      },
      tooltip: {
        backgroundColor: '#0c0e1a',
        borderColor: '#1a1f3a',
        borderWidth: 1,
        titleColor: '#94a3b8',
        bodyColor: '#e2e8f0',
        callbacks: { label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}%` }
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#64748b', font: { size: 9 } } },
      y: {
        grid: { color: '#1a1f3a' },
        ticks: { color: '#64748b', font: { size: 10 }, callback: v => v + '%' }
      }
    }
  }
});

// ── RISK RADAR ───────────────────────────────────────────────────────────────

new Chart(document.getElementById('riskRadar'), {
  type: 'radar',
  data: {
    labels: ['Volatility Risk', 'Drawdown Risk', 'Liquidity', 'Regulatory Risk', 'Tech/Dev Risk', 'Institutional Adoption'],
    datasets: [
      {
        label: 'Bitcoin',
        data: [45, 35, 95, 25, 20, 92],
        borderColor: BTC,
        backgroundColor: BTC + '22',
        borderWidth: 2,
        pointBackgroundColor: BTC,
        pointRadius: 4,
      },
      {
        label: 'Ethereum',
        data: [65, 72, 82, 38, 35, 78],
        borderColor: ETH,
        backgroundColor: ETH + '18',
        borderWidth: 2,
        pointBackgroundColor: ETH,
        pointRadius: 4,
      },
      {
        label: 'Solana',
        data: [85, 82, 68, 55, 42, 58],
        borderColor: SOL,
        backgroundColor: SOL + '15',
        borderWidth: 2,
        pointBackgroundColor: SOL,
        pointRadius: 4,
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#94a3b8', boxWidth: 14, padding: 20, font: { size: 11 } }
      },
      tooltip: {
        backgroundColor: '#0c0e1a',
        borderColor: '#1a1f3a',
        borderWidth: 1,
        titleColor: '#94a3b8',
        bodyColor: '#e2e8f0',
      }
    },
    scales: {
      r: {
        angleLines: { color: '#1a1f3a' },
        grid: { color: '#1a1f3a' },
        pointLabels: { color: '#94a3b8', font: { size: 10 } },
        ticks: { display: false },
        min: 0,
        max: 100,
      }
    }
  }
});