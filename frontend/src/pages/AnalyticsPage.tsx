import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import { BarChart3, TrendingUp, HardDrive, Download, Globe, Smartphone, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const AnalyticsPage: React.FC = () => {
  const { user } = useAuthStore();

  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        fill: true,
        label: 'AWS S3 Ingestion (GB)',
        data: [12.4, 18.2, 24.1, 35.8, 42.0, 58.5, 64.2],
        borderColor: '#38bdf8',
        backgroundColor: 'rgba(56, 189, 248, 0.15)',
        tension: 0.4
      },
      {
        fill: true,
        label: 'Presigned Download Bandwidth (GB)',
        data: [28.1, 34.5, 48.0, 52.3, 71.0, 89.4, 102.5],
        borderColor: '#818cf8',
        backgroundColor: 'rgba(129, 140, 248, 0.1)',
        tension: 0.4
      }
    ]
  };

  const doughnutData = {
    labels: ['Documents & PDFs', '4K Video Footage', 'High-Res Images', 'Zip Archives & Other'],
    datasets: [
      {
        data: [42, 28, 18, 12],
        backgroundColor: ['#38bdf8', '#818cf8', '#f43f5e', '#10b981'],
        borderWidth: 0
      }
    ]
  };

  const geoBarData = {
    labels: ['United States', 'Germany', 'United Kingdom', 'Japan', 'India', 'Canada'],
    datasets: [
      {
        label: 'Traffic Distribution (%)',
        data: [42, 18, 14, 12, 8, 6],
        backgroundColor: '#38bdf8',
        borderRadius: 8
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#94a3b8',
          font: { family: 'Inter', size: 11 }
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8' }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8' }
      }
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-brand-400" /> Enterprise Storage & AWS S3 Analytics
        </h1>
        <p className="text-xs text-slate-400 mt-1">Real-time bandwidth consumption, file distribution, and access logs.</p>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 rounded-2xl border border-white/10">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Total Vault Used</span>
          <div className="text-2xl font-extrabold text-white mt-1">18.4 GB</div>
          <span className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1 font-medium">
            <TrendingUp className="w-3 h-3" /> +14.2% from last month
          </span>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-white/10">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Total Files Stored</span>
          <div className="text-2xl font-extrabold text-white mt-1">142 Objects</div>
          <span className="text-[10px] text-brand-400 flex items-center gap-1 mt-1 font-medium">
            AWS S3 Bucket Health 100%
          </span>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-white/10">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Monthly Download Stream</span>
          <div className="text-2xl font-extrabold text-white mt-1">102.5 GB</div>
          <span className="text-[10px] text-indigo-400 flex items-center gap-1 mt-1 font-medium">
            Presigned URLs Executed
          </span>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-white/10">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Security Audit Status</span>
          <div className="text-2xl font-extrabold text-emerald-400 mt-1">PASSED</div>
          <span className="text-[10px] text-slate-400 flex items-center gap-1 mt-1 font-medium">
            <ShieldCheck className="w-3 h-3 text-emerald-400" /> SOC2 Compliant
          </span>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-white/10">
          <h3 className="text-sm font-bold text-white mb-4">Storage Ingestion vs Presigned Bandwidth (GB)</h3>
          <div className="h-72">
            <Line data={lineChartData} options={options} />
          </div>
        </div>

        {/* Doughnut Chart */}
        <div className="glass-card p-6 rounded-3xl border border-white/10 flex flex-col justify-between">
          <h3 className="text-sm font-bold text-white mb-4">File Type Breakdown</h3>
          <div className="h-60 flex items-center justify-center">
            <Doughnut data={doughnutData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      {/* Geographic Distribution Bar Chart */}
      <div className="glass-card p-6 rounded-3xl border border-white/10">
        <h3 className="text-sm font-bold text-white mb-4">Geographic Access Requests</h3>
        <div className="h-64">
          <Bar data={geoBarData} options={options} />
        </div>
      </div>
    </div>
  );
};
