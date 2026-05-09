import React, { useMemo } from "react";
import { Line } from "react-chartjs-2";
import { useSelector } from "react-redux";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler,
  Tooltip,
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler,
  Tooltip,
);

const CryptoChart = () => {
  const { history, historyStatus } = useSelector((state) => state.crypto);

  const data = useMemo(
    () => ({
      labels: history.map((point) => {
        const date = new Date(point[0]);
        return date.toLocaleDateString([], { month: "short", day: "numeric" });
      }),
      datasets: [
        {
          label: "Price (USD)",
          data: history.map((point) => point[1]),
          fill: true,
          borderColor: "#6366f1",
          backgroundColor: (context) => {
            const chart = context.chart;
            const { ctx, chartArea } = chart;
            if (!chartArea) return null;
            const gradient = ctx.createLinearGradient(
              0,
              chartArea.top,
              0,
              chartArea.bottom,
            );
            gradient.addColorStop(0, "rgba(99, 102, 241, 0.2)");
            gradient.addColorStop(1, "rgba(99, 102, 241, 0)");
            return gradient;
          },
          borderWidth: 3,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: "#6366f1",
          pointHoverBorderColor: "#fff",
          pointHoverBorderWidth: 2,
          tension: 0.4,
        },
      ],
    }),
    [history],
  );

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: "index",
        intersect: false,
        backgroundColor: "rgba(15, 23, 42, 0.9)",
        titleColor: "#94a3b8",
        bodyColor: "#f8fafc",
        borderColor: "rgba(255, 255, 255, 0.1)",
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (context) => `$${context.parsed.y.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        display: true,
        grid: {
          display: false,
        },
        ticks: {
          color: "#64748b",
          maxRotation: 0,
          autoSkip: true,
          maxTicksLimit: window.innerWidth < 768 ? 4 : 7,
          font: {
            size: window.innerWidth < 768 ? 10 : 12,
          },
        },
      },
      y: {
        display: true,
        grid: {
          color: "rgba(255, 255, 255, 0.05)",
        },
        ticks: {
          color: "#64748b",
          font: {
            size: window.innerWidth < 768 ? 10 : 12,
          },
          callback: (value) =>
            `$${value >= 1000 ? (value / 1000).toFixed(1) + "k" : value}`,
        },
      },
    },
    interaction: {
      mode: "nearest",
      axis: "x",
      intersect: false,
    },
  };

  if (historyStatus === "loading") {
    return (
      <div className="w-full h-full min-h-[300px] flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-accent-primary/20 border-t-accent-primary rounded-full animate-spin" />
          <p className="text-xs font-medium text-slate-500">Loading chart...</p>
        </div>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="w-full h-full min-h-[300px] flex items-center justify-center border border-dashed border-white/10 rounded-2xl bg-white/5">
        <p className="text-slate-500 font-medium italic">No market data available for this period.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full min-h-[300px]">
      <Line data={data} options={options} />
    </div>
  );
};

export default CryptoChart;
