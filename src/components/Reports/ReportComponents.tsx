import React from 'react';
import { 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  Printer, 
  Download, 
  X, 
  Info,
  Layers,
  Database,
  BarChart3,
  TrendingUp,
  Award,
  Lock
} from 'lucide-react';
import { ReportItem } from './types';

export const QualityNoticeBanner: React.FC = () => (
  <div className="bg-gradient-to-r from-amber-950/40 via-cyan-950/30 to-slate-900 border border-amber-500/30 rounded-xl p-4 shadow-lg mb-6 backdrop-blur-md">
    <div className="flex items-start gap-3">
      <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400 shrink-0 mt-0.5">
        <ShieldAlert className="w-5 h-5" />
      </div>
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h4 className="text-amber-300 font-bold text-xs uppercase tracking-wider">
            REPORTING & ANALYTICS QUALITY NOTICE
          </h4>
          <span className="px-2 py-0.5 text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded">
            MANDATORY COMPLIANCE DISCLAIMER
          </span>
        </div>
        <p className="text-slate-300 text-xs leading-relaxed">
          All reports, metrics, charts, trends, calculated percentages and dashboard values shown in this module are <span className="text-amber-300 font-medium">simulated frontend demonstration data</span>.
          Actual hospital reporting must use validated source records and approved hospital definitions.
          Simulated analytics must not be represented as actual clinical performance, regulatory compliance, accreditation evidence, sterilization validation, infection-control performance or patient-safety outcomes.
        </p>
      </div>
    </div>
  </div>
);

export const AnalyticsDisclaimer: React.FC<{ label?: string }> = ({ label = 'DEMO / SIMULATED ANALYTICS' }) => (
  <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-950/60 border border-cyan-500/30 rounded-full text-cyan-300 text-[11px] font-mono tracking-wide">
    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
    <span>{label}</span>
  </div>
);

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
  trend?: string;
  trendPositive?: boolean;
  color?: 'cyan' | 'emerald' | 'amber' | 'rose' | 'purple' | 'blue';
  onClick?: () => void;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendPositive,
  color = 'cyan',
  onClick
}) => {
  const colorStyles = {
    cyan: 'border-cyan-500/30 bg-slate-900/80 hover:border-cyan-400/50 text-cyan-400',
    emerald: 'border-emerald-500/30 bg-slate-900/80 hover:border-emerald-400/50 text-emerald-400',
    amber: 'border-amber-500/30 bg-slate-900/80 hover:border-amber-400/50 text-amber-400',
    rose: 'border-rose-500/30 bg-slate-900/80 hover:border-rose-400/50 text-rose-400',
    purple: 'border-purple-500/30 bg-slate-900/80 hover:border-purple-400/50 text-purple-400',
    blue: 'border-blue-500/30 bg-slate-900/80 hover:border-blue-400/50 text-blue-400'
  };

  return (
    <div 
      onClick={onClick}
      className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer shadow-md hover:shadow-cyan-900/20 group relative overflow-hidden ${colorStyles[color]}`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-slate-400 text-xs font-medium uppercase tracking-wider truncate max-w-[150px]">
          {title}
        </span>
        <div className="p-2 rounded-lg bg-slate-800/80 text-cyan-300 group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </div>
      <div className="text-2xl font-black text-slate-100 tracking-tight font-mono mb-1">
        {value}
      </div>
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-slate-400 font-medium">{subtitle}</span>
        {trend && (
          <span className={`font-mono font-semibold ${trendPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
            {trend}
          </span>
        )}
      </div>
    </div>
  );
};

// SVG Bar Chart Component
export const SimpleBarChart: React.FC<{
  data: { label: string; value: number; color?: string }[];
  height?: number;
  title?: string;
}> = ({ data, height = 200, title }) => {
  const maxValue = Math.max(...data.map(d => d.value), 10);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
      {title && <h5 className="text-slate-300 font-bold text-xs uppercase tracking-wider mb-3">{title}</h5>}
      <div style={{ height: `${height}px` }} className="flex items-end justify-between gap-2 pt-6 pb-2 px-2 border-b border-slate-800">
        {data.map((item, idx) => {
          const heightPercent = Math.round((item.value / maxValue) * 100);
          return (
            <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group relative">
              <div className="opacity-0 group-hover:opacity-100 absolute -top-8 bg-slate-800 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono px-2 py-0.5 rounded shadow z-10 transition-opacity pointer-events-none whitespace-nowrap">
                {item.label}: {item.value}
              </div>
              <div 
                style={{ height: `${heightPercent}%` }} 
                className={`w-full max-w-[36px] rounded-t transition-all duration-300 ${item.color || 'bg-gradient-to-t from-cyan-600 to-cyan-400'} group-hover:brightness-125`}
              />
              <span className="text-[10px] text-slate-400 font-mono mt-2 truncate max-w-[50px] text-center">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// SVG Line Trend Chart
export const SimpleLineTrend: React.FC<{
  data: { x: string; y1: number; y2?: number }[];
  title: string;
  series1Label: string;
  series2Label?: string;
}> = ({ data, title, series1Label, series2Label }) => {
  const height = 180;
  const width = 500;
  const padding = 30;

  const maxY = Math.max(...data.map(d => Math.max(d.y1, d.y2 || 0)), 10);

  const points1 = data.map((d, idx) => {
    const x = padding + (idx / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - (d.y1 / maxY) * (height - padding * 2);
    return `${x},${y}`;
  }).join(' ');

  const points2 = series2Label ? data.map((d, idx) => {
    const x = padding + (idx / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((d.y2 || 0) / maxY) * (height - padding * 2);
    return `${x},${y}`;
  }).join(' ') : null;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-3">
        <h5 className="text-slate-300 font-bold text-xs uppercase tracking-wider">{title}</h5>
        <div className="flex items-center gap-4 text-[10px] font-mono">
          <div className="flex items-center gap-1.5 text-cyan-400">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block" />
            <span>{series1Label}</span>
          </div>
          {series2Label && (
            <div className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
              <span>{series2Label}</span>
            </div>
          )}
        </div>
      </div>
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
          {/* Grid lines */}
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />
          <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#475569" strokeWidth="1" />

          {/* Lines */}
          <polyline fill="none" stroke="#06b6d4" strokeWidth="2.5" points={points1} />
          {points2 && <polyline fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 2" points={points2} />}

          {/* Dots */}
          {data.map((d, idx) => {
            const x = padding + (idx / (data.length - 1)) * (width - padding * 2);
            const y1 = height - padding - (d.y1 / maxY) * (height - padding * 2);
            return (
              <g key={idx}>
                <circle cx={x} cy={y1} r="3.5" className="fill-slate-900 stroke-cyan-400 stroke-2 hover:r-5 transition-all" />
                <text x={x} y={height - 10} textAnchor="middle" className="fill-slate-400 text-[9px] font-mono">
                  {d.x}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// SVG Donut Chart
export const SimpleDonutChart: React.FC<{
  data: { label: string; value: number; color: string }[];
  title: string;
  centerLabel: string;
  centerValue: string | number;
}> = ({ data = [], title, centerLabel, centerValue }) => {
  const safeData = data || [];
  const total = safeData.reduce((acc, curr) => acc + curr.value, 0) || 1;
  let accumulatedAngle = 0;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 flex flex-col justify-between">
      <h5 className="text-slate-300 font-bold text-xs uppercase tracking-wider mb-2">{title}</h5>
      <div className="flex items-center justify-around gap-4 py-2">
        <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#1e293b"
              strokeWidth="3.8"
            />
            {safeData.map((item, idx) => {
              const strokeDasharray = `${(item.value / total) * 100} ${100 - (item.value / total) * 100}`;
              const strokeDashoffset = -accumulatedAngle;
              accumulatedAngle += (item.value / total) * 100;

              return (
                <path
                  key={idx}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke={item.color}
                  strokeWidth="3.8"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-500 hover:opacity-80"
                />
              );
            })}
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-slate-100 font-black text-sm font-mono">{centerValue}</span>
            <span className="text-slate-400 text-[9px] uppercase tracking-wider">{centerLabel}</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 text-xs font-mono">
          {data.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-slate-300 text-[11px] truncate max-w-[90px]">{item.label}</span>
              </div>
              <span className="text-slate-100 font-bold">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Print Preview Modal
export const PrintPreviewModal: React.FC<{
  report: ReportItem;
  onClose: () => void;
  onPrint: () => void;
}> = ({ report, onClose, onPrint }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl">
        {/* Modal Toolbar */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60 rounded-t-2xl">
          <div className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-cyan-400" />
            <h3 className="text-slate-100 font-bold text-sm">PRINT REPORT PREVIEW</h3>
            <span className="text-slate-500 font-mono text-xs">[{report.id}]</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={onPrint}
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold flex items-center gap-2 transition"
            >
              <Printer className="w-4 h-4" />
              Print Report
            </button>
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Content Frame */}
        <div className="p-8 overflow-y-auto space-y-6 bg-slate-950 text-slate-200 font-sans text-xs">
          {/* Report Printable Header */}
          <div className="border-b-2 border-cyan-500 pb-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-cyan-400 font-black text-lg tracking-wider">CSSD CONNECT</span>
                <span className="text-slate-400 text-xs">| Healthcare Sterilization Management</span>
              </div>
              <h2 className="text-xl font-bold text-white uppercase">{report.name}</h2>
              <div className="text-slate-400 text-xs mt-1">
                Category: <span className="text-slate-200 font-semibold">{report.category}</span> • Subcategory: <span className="text-slate-200 font-semibold">{report.subcategory}</span>
              </div>
            </div>
            <div className="text-right font-mono text-xs space-y-1">
              <div className="text-cyan-400 font-bold">REPORT ID: {report.id}</div>
              <div className="text-slate-400">Generated By: {report.generatedBy}</div>
              <div className="text-slate-400">Date/Time: {report.generatedDate}</div>
              <div className="text-slate-400">Range: {report.dateRange}</div>
            </div>
          </div>

          {/* Executive Summary Box */}
          <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
            <h4 className="text-cyan-300 font-bold uppercase text-xs tracking-wider">Executive Summary</h4>
            <p className="text-slate-300 leading-relaxed text-xs">{report.summary}</p>
          </div>

          {/* Key Metrics Breakdown */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-[10px] uppercase">Record Volume</span>
              <div className="text-lg font-bold font-mono text-cyan-300">{report.recordCount} Events</div>
            </div>
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-[10px] uppercase">Compliance Pass Rate</span>
              <div className="text-lg font-bold font-mono text-emerald-400">98.2% (Simulated)</div>
            </div>
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-[10px] uppercase">Active Holds / QA</span>
              <div className="text-lg font-bold font-mono text-amber-400">3 Records</div>
            </div>
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
              <span className="text-slate-400 text-[10px] uppercase">QA Verification</span>
              <div className="text-lg font-bold font-mono text-cyan-400">VERIFIED</div>
            </div>
          </div>

          {/* Table Sample */}
          <div className="space-y-2">
            <h4 className="text-slate-200 font-bold uppercase text-xs">Detailed Event Log Sample</h4>
            <div className="border border-slate-800 rounded-lg overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-900 text-slate-400 font-mono text-[11px] border-b border-slate-800">
                  <tr>
                    <th className="p-2.5">TIMESTAMP</th>
                    <th className="p-2.5">REF ID</th>
                    <th className="p-2.5">PROCESS / TYPE</th>
                    <th className="p-2.5">OPERATOR</th>
                    <th className="p-2.5">RESULT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-xs">
                  <tr>
                    <td className="p-2.5 text-slate-400">08/10 06:15 AM</td>
                    <td className="p-2.5 text-cyan-400">ST-2026-0810-001</td>
                    <td className="p-2.5 text-slate-200">Steam Autoclave #01</td>
                    <td className="p-2.5 text-slate-300">EMP-8042</td>
                    <td className="p-2.5 text-emerald-400 font-bold">PASS</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 text-slate-400">08/10 07:45 AM</td>
                    <td className="p-2.5 text-cyan-400">BI-TEST-2026-0810-012</td>
                    <td className="p-2.5 text-slate-200">24hr Rapid BI Incubator</td>
                    <td className="p-2.5 text-slate-300">EMP-8042</td>
                    <td className="p-2.5 text-emerald-400 font-bold">PASS</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 text-slate-400">08/10 09:10 AM</td>
                    <td className="p-2.5 text-cyan-400">CI-2026-0810-004</td>
                    <td className="p-2.5 text-slate-200">Type 5 Integrator Strip</td>
                    <td className="p-2.5 text-slate-300">QA-9011</td>
                    <td className="p-2.5 text-amber-400 font-bold">HOLD (QA Review)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Audit & QA Signature Block */}
          <div className="pt-6 border-t border-slate-800 flex items-end justify-between">
            <div className="space-y-1 text-slate-400 text-[11px]">
              <div>QA Authentication ID: <span className="text-slate-200 font-mono">QA-9011-AUTH-VALID</span></div>
              <div>Audit Fingerprint: <span className="text-slate-200 font-mono">SHA256-f8a12903c9</span></div>
            </div>
            <div className="text-center border-t border-slate-600 pt-2 w-48">
              <div className="text-slate-200 font-semibold">{report.generatedBy}</div>
              <div className="text-slate-500 text-[10px]">Authorized Sterilization Supervisor</div>
            </div>
          </div>

          {/* Mandatory Footer Disclaimer */}
          <div className="bg-amber-950/40 border border-amber-500/30 p-3 rounded-lg text-center text-amber-300 text-[11px]">
            <p className="font-bold uppercase tracking-wide">DEMO / FRONTEND SIMULATION</p>
            <p className="text-slate-400 mt-0.5">This report contains simulated demonstration data and is not an official hospital record.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Export Center Modal
export const ReportExportModal: React.FC<{
  report: ReportItem;
  onClose: () => void;
}> = ({ report, onClose }) => {
  const [downloadingFormat, setDownloadingFormat] = React.useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = React.useState<string | null>(null);

  const handleSimulatedDownload = (format: string) => {
    setDownloadingFormat(format);
    setTimeout(() => {
      setDownloadingFormat(null);
      setDownloadSuccess(`Exported report ${report.id} as ${format.toUpperCase()} (Simulated File)`);
      setTimeout(() => setDownloadSuccess(null), 4000);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg p-6 shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Download className="w-5 h-5 text-cyan-400" />
            <h3 className="text-slate-100 font-bold text-sm">REPORT EXPORT CENTER</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-200 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <h4 className="text-slate-200 font-semibold text-xs mb-1">{report.name}</h4>
          <p className="text-slate-400 text-xs font-mono">{report.id} • {report.category}</p>
        </div>

        {downloadSuccess && (
          <div className="p-3 bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 rounded-lg text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{downloadSuccess}</span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => handleSimulatedDownload('PDF')}
            disabled={!!downloadingFormat}
            className="p-4 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl text-left transition group flex flex-col justify-between h-24"
          >
            <div className="flex items-center justify-between text-rose-400">
              <FileText className="w-5 h-5" />
              <span className="text-[10px] font-mono bg-rose-500/20 px-1.5 py-0.5 rounded text-rose-300">PDF Document</span>
            </div>
            <div>
              <span className="text-slate-200 font-bold text-xs block">Export as PDF</span>
              <span className="text-slate-400 text-[10px]">Print-ready vector report</span>
            </div>
          </button>

          <button 
            onClick={() => handleSimulatedDownload('CSV')}
            disabled={!!downloadingFormat}
            className="p-4 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl text-left transition group flex flex-col justify-between h-24"
          >
            <div className="flex items-center justify-between text-emerald-400">
              <Database className="w-5 h-5" />
              <span className="text-[10px] font-mono bg-emerald-500/20 px-1.5 py-0.5 rounded text-emerald-300">CSV Data</span>
            </div>
            <div>
              <span className="text-slate-200 font-bold text-xs block">Export as CSV</span>
              <span className="text-slate-400 text-[10px]">Raw data for analysis</span>
            </div>
          </button>

          <button 
            onClick={() => handleSimulatedDownload('Excel')}
            disabled={!!downloadingFormat}
            className="p-4 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl text-left transition group flex flex-col justify-between h-24"
          >
            <div className="flex items-center justify-between text-cyan-400">
              <BarChart3 className="w-5 h-5" />
              <span className="text-[10px] font-mono bg-cyan-500/20 px-1.5 py-0.5 rounded text-cyan-300">XLSX Spreadsheet</span>
            </div>
            <div>
              <span className="text-slate-200 font-bold text-xs block">Export as Excel</span>
              <span className="text-slate-400 text-[10px]">Formatted tables & tabs</span>
            </div>
          </button>

          <button 
            onClick={() => handleSimulatedDownload('Print')}
            disabled={!!downloadingFormat}
            className="p-4 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-xl text-left transition group flex flex-col justify-between h-24"
          >
            <div className="flex items-center justify-between text-amber-400">
              <Printer className="w-5 h-5" />
              <span className="text-[10px] font-mono bg-amber-500/20 px-1.5 py-0.5 rounded text-amber-300">Print Spool</span>
            </div>
            <div>
              <span className="text-slate-200 font-bold text-xs block">Direct Print</span>
              <span className="text-slate-400 text-[10px]">Send to station printer</span>
            </div>
          </button>
        </div>

        <div className="text-[11px] text-slate-400 bg-slate-950 p-3 rounded-lg border border-slate-800">
          <span className="font-semibold text-slate-300">Included Metadata:</span> CSSD Connect • Report ID • Report Title • Generated By • Generated Date/Time • Date Range • Applied Filters • Executive Summary • Detailed Records • Audit Trail • QA Verification • Simulation Disclaimer.
        </div>
      </div>
    </div>
  );
};
