import React, { useState } from 'react';
import { CalculatedStats } from '../types';
import { Calculator, BookOpen, ChevronDown, ChevronUp, Hash } from 'lucide-react';

interface Props {
  stats: CalculatedStats;
  isProjectorMode?: boolean;
}

export const GeometryStats: React.FC<Props> = ({ stats, isProjectorMode = false }) => {
  const [activeTab, setActiveTab] = useState<'values' | 'formulas'>('values');
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="w-full bg-slate-900/50 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] overflow-hidden text-slate-100 transition-all">
      {/* Header with Tab Switch */}
      <div className="flex items-center justify-between px-4 py-3 bg-white/[0.02] border-b border-white/10 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold text-xs border border-emerald-400/30 backdrop-blur-md">
            <Calculator className="w-3.5 h-3.5" />
          </div>
          <span className="text-sm font-bold text-white">Thông Số & Công Thức Toán 8</span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex items-center bg-black/30 p-1 rounded-xl border border-white/10 text-xs backdrop-blur-md">
            <button
              id="tab-btn-values"
              onClick={() => setActiveTab('values')}
              className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                activeTab === 'values'
                  ? 'bg-indigo-600/90 text-white shadow-md shadow-indigo-500/25 border border-indigo-400/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Giá trị số
            </button>
            <button
              id="tab-btn-formulas"
              onClick={() => setActiveTab('formulas')}
              className={`px-3 py-1 rounded-lg font-semibold transition-all ${
                activeTab === 'formulas'
                  ? 'bg-indigo-600/90 text-white shadow-md shadow-indigo-500/25 border border-indigo-400/40'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Công thức
            </button>
          </div>

          <button
            id="btn-toggle-stats-expand"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] backdrop-blur-md transition-all ml-1"
          >
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="p-4 space-y-3">
          {activeTab === 'values' ? (
            /* Tab 1: Live Calculated Values */
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              {/* Cạnh đáy */}
              <div className="p-2.5 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] shadow-inner">
                <span className="text-[11px] text-slate-400 block mb-0.5">Cạnh đáy (a)</span>
                <span className="text-sm font-mono font-bold text-emerald-400">{stats.a.toFixed(1)} cm</span>
              </div>

              {/* Chiều cao chóp */}
              <div className="p-2.5 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] shadow-inner">
                <span className="text-[11px] text-slate-400 block mb-0.5">Chiều cao (h = SH)</span>
                <span className="text-sm font-mono font-bold text-rose-400">{stats.h.toFixed(1)} cm</span>
              </div>

              {/* Cạnh bên */}
              <div className="p-2.5 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] shadow-inner">
                <span className="text-[11px] text-slate-400 block mb-0.5">Cạnh bên (SA)</span>
                <span className="text-sm font-mono font-bold text-blue-400">{stats.lateralEdge.toFixed(2)} cm</span>
              </div>

              {/* Trung đoạn */}
              <div className="p-2.5 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] shadow-inner">
                <span className="text-[11px] text-slate-400 block mb-0.5">Trung đoạn (d = SM)</span>
                <span className="text-sm font-mono font-bold text-amber-400">{stats.apothem.toFixed(2)} cm</span>
              </div>

              {/* Chu vi đáy */}
              <div className="p-2.5 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] shadow-inner">
                <span className="text-[11px] text-slate-400 block mb-0.5">Chu vi đáy (C_đáy)</span>
                <span className="text-sm font-mono font-bold text-cyan-400">{stats.basePerimeter.toFixed(1)} cm</span>
              </div>

              {/* Diện tích đáy */}
              <div className="p-2.5 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] shadow-inner">
                <span className="text-[11px] text-slate-400 block mb-0.5">Diện tích đáy (S_đáy)</span>
                <span className="text-sm font-mono font-bold text-teal-400">{stats.baseArea.toFixed(2)} cm²</span>
              </div>

              {/* Diện tích xung quanh */}
              <div className="p-2.5 rounded-xl bg-indigo-950/30 backdrop-blur-md border border-indigo-500/30 col-span-1 sm:col-span-1 shadow-inner">
                <span className="text-[11px] text-indigo-300 block mb-0.5">Diện tích xung quanh</span>
                <span className="text-sm font-mono font-bold text-indigo-200">{stats.lateralArea.toFixed(2)} cm²</span>
              </div>

              {/* Diện tích toàn phần */}
              <div className="p-2.5 rounded-xl bg-purple-950/30 backdrop-blur-md border border-purple-500/30 col-span-1 sm:col-span-1 shadow-inner">
                <span className="text-[11px] text-purple-300 block mb-0.5">Diện tích toàn phần</span>
                <span className="text-sm font-mono font-bold text-purple-200">{stats.totalArea.toFixed(2)} cm²</span>
              </div>

              {/* Thể tích */}
              <div className="p-2.5 rounded-xl bg-amber-950/30 backdrop-blur-md border border-amber-500/30 col-span-2 sm:col-span-1 shadow-inner">
                <span className="text-[11px] text-amber-300 block mb-0.5">Thể tích (V)</span>
                <span className="text-sm font-mono font-bold text-amber-200">{stats.volume.toFixed(2)} cm³</span>
              </div>
            </div>
          ) : (
            /* Tab 2: Standard GDPT 2018 Formulas */
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] flex items-start justify-between">
                <div>
                  <span className="font-semibold text-white block">Diện tích xung quanh:</span>
                  <p className="text-[11px] text-slate-400">Bằng nửa chu vi đáy nhân với trung đoạn</p>
                </div>
                <code className="px-2.5 py-1 rounded-lg bg-indigo-950/40 text-indigo-300 font-mono font-bold text-xs border border-indigo-500/30 backdrop-blur-md shadow-sm">
                  Sxq = p · d
                </code>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] flex items-start justify-between">
                <div>
                  <span className="font-semibold text-white block">Diện tích toàn phần:</span>
                  <p className="text-[11px] text-slate-400">Bằng diện tích xung quanh cộng diện tích đáy</p>
                </div>
                <code className="px-2.5 py-1 rounded-lg bg-purple-950/40 text-purple-300 font-mono font-bold text-xs border border-purple-500/30 backdrop-blur-md shadow-sm">
                  Stp = Sxq + Sđáy
                </code>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] flex items-start justify-between">
                <div>
                  <span className="font-semibold text-white block">Thể tích hình chóp:</span>
                  <p className="text-[11px] text-slate-400">Bằng một phần ba diện tích đáy nhân với chiều cao</p>
                </div>
                <code className="px-2.5 py-1 rounded-lg bg-amber-950/40 text-amber-300 font-mono font-bold text-xs border border-amber-500/30 backdrop-blur-md shadow-sm">
                  V = 1/3 · Sđáy · h
                </code>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] flex items-start justify-between">
                <div>
                  <span className="font-semibold text-white block">Diện tích đáy tam giác đều:</span>
                  <p className="text-[11px] text-slate-400">Tam giác đều cạnh a</p>
                </div>
                <code className="px-2.5 py-1 rounded-lg bg-emerald-950/40 text-emerald-300 font-mono font-bold text-xs border border-emerald-500/30 backdrop-blur-md shadow-sm">
                  Sđáy = (a²√3) / 4
                </code>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
