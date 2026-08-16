import React from 'react';
import { PyramidConfig, CalculatedStats } from '../types';
import {
  Eye,
  EyeOff,
  Sliders,
  Sparkles,
  RotateCcw,
  Play,
  Pause,
  Box,
  Layers,
  HelpCircle,
  FolderDown,
  Info
} from 'lucide-react';

interface Props {
  config: PyramidConfig;
  stats: CalculatedStats;
  onChangeConfig: (newConfig: Partial<PyramidConfig>) => void;
  onResetModel: () => void;
  onEnterDiscovery: () => void;
  onOpenHelp: () => void;
}

export const ControlPanel: React.FC<Props> = ({
  config,
  stats,
  onChangeConfig,
  onResetModel,
  onEnterDiscovery,
  onOpenHelp,
}) => {
  return (
    <div className="w-full flex flex-col gap-4 bg-slate-900/50 backdrop-blur-2xl p-4 sm:p-5 rounded-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] text-slate-100 transition-all">
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-sm border border-indigo-400/30 backdrop-blur-md">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">Bảng Điều Khiển</h2>
            <p className="text-xs text-slate-400">Tùy chỉnh & Khám phá hình chóp S.ABC</p>
          </div>
        </div>

        <button
          id="btn-help-modal"
          onClick={onOpenHelp}
          title="Hướng dẫn sử dụng"
          className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-300 hover:bg-white/[0.08] backdrop-blur-md transition-all"
        >
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>

      {/* 1. SLIDERS: Kích thước hình học (Cạnh đáy a & Chiều cao h) */}
      <div className="space-y-3 bg-white/[0.03] backdrop-blur-md p-3.5 rounded-xl border border-white/[0.08] shadow-inner">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
            Độ dài cạnh đáy (<span className="text-emerald-400 font-mono italic">a</span>):
          </span>
          <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-mono font-bold text-xs border border-emerald-400/30 backdrop-blur-md">
            {config.baseA.toFixed(1)} cm
          </span>
        </div>
        <input
          id="slider-base-a"
          type="range"
          min="4"
          max="16"
          step="0.5"
          value={config.baseA}
          onChange={(e) => onChangeConfig({ baseA: parseFloat(e.target.value) })}
          className="w-full h-2 bg-slate-950/60 rounded-lg appearance-none cursor-pointer accent-emerald-400 hover:accent-emerald-300 transition"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-mono">
          <span>4.0 cm</span>
          <span>10.0 cm</span>
          <span>16.0 cm</span>
        </div>

        <div className="flex items-center justify-between text-xs font-semibold text-slate-300 pt-2 border-t border-white/[0.08]">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400 inline-block shadow-[0_0_8px_rgba(251,113,133,0.6)]" />
            Chiều cao chóp (<span className="text-rose-400 font-mono italic">h</span> = SH):
          </span>
          <span className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 font-mono font-bold text-xs border border-rose-400/30 backdrop-blur-md">
            {config.heightH.toFixed(1)} cm
          </span>
        </div>
        <input
          id="slider-height-h"
          type="range"
          min="3"
          max="16"
          step="0.5"
          value={config.heightH}
          onChange={(e) => onChangeConfig({ heightH: parseFloat(e.target.value) })}
          className="w-full h-2 bg-slate-950/60 rounded-lg appearance-none cursor-pointer accent-rose-400 hover:accent-rose-300 transition"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-mono">
          <span>3.0 cm</span>
          <span>9.5 cm</span>
          <span>16.0 cm</span>
        </div>
      </div>

      {/* 2. KHAI TRIỂN HÌNH / MỞ HÌNH SANG MẶT PHẲNG (Unfold Slider) */}
      <div className="bg-indigo-950/20 backdrop-blur-md p-3 rounded-xl border border-indigo-500/20">
        <div className="flex items-center justify-between text-xs font-semibold text-indigo-300 mb-1.5">
          <span className="flex items-center gap-1.5">
            <FolderDown className="w-3.5 h-3.5 text-indigo-400" />
            Khai triển (Trải phẳng 2D):
          </span>
          <span className="font-mono text-xs text-indigo-200 font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 border border-indigo-400/30">
            {Math.round(config.unfoldProgress * 100)}%
          </span>
        </div>
        <input
          id="slider-unfold"
          type="range"
          min="0"
          max="1"
          step="0.02"
          value={config.unfoldProgress}
          onChange={(e) => onChangeConfig({ unfoldProgress: parseFloat(e.target.value) })}
          className="w-full h-1.5 bg-slate-950/60 rounded-lg appearance-none cursor-pointer accent-indigo-400 transition"
        />
        <p className="text-[11px] text-slate-400 mt-1.5">
          Kéo để mở các mặt bên trải phẳng lên mặt đất giúp hiểu diện tích xung quanh!
        </p>
      </div>

      {/* 3. CÁC NÚT BẬT / ẨN YẾU TỐ HÌNH HỌC THEO YÊU CẦU */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5 text-indigo-400" />
          Hiển thị yếu tố hình học
        </h3>

        <div className="grid grid-cols-2 gap-2">
          {/* Nút 1: Hiện / Ẩn Đỉnh */}
          <button
            id="btn-toggle-vertices"
            onClick={() => onChangeConfig({ showVertices: !config.showVertices })}
            className={`p-2.5 rounded-xl text-xs font-medium border flex items-center justify-between transition-all backdrop-blur-md active:scale-95 ${
              config.showVertices
                ? 'bg-rose-500/20 border-rose-400/40 text-rose-200 shadow-[0_0_12px_rgba(244,63,94,0.2)]'
                : 'bg-white/[0.04] border-white/10 text-slate-400 hover:bg-white/[0.08] hover:text-slate-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_6px_rgba(244,63,94,0.6)]" />
              Các đỉnh (4)
            </span>
            {config.showVertices ? <Eye className="w-3.5 h-3.5 text-rose-400" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          {/* Nút 2: Hiện / Ẩn Tên các đỉnh */}
          <button
            id="btn-toggle-labels"
            onClick={() => onChangeConfig({ showVertexLabels: !config.showVertexLabels })}
            className={`p-2.5 rounded-xl text-xs font-medium border flex items-center justify-between transition-all backdrop-blur-md active:scale-95 ${
              config.showVertexLabels
                ? 'bg-indigo-500/20 border-indigo-400/40 text-indigo-200 shadow-[0_0_12px_rgba(99,102,241,0.2)]'
                : 'bg-white/[0.04] border-white/10 text-slate-400 hover:bg-white/[0.08] hover:text-slate-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span className="font-mono font-bold text-indigo-300">S,A,B,C</span>
              Tên đỉnh
            </span>
            {config.showVertexLabels ? <Eye className="w-3.5 h-3.5 text-indigo-400" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          {/* Nút 3: Hiện / Ẩn Cạnh */}
          <button
            id="btn-toggle-edges"
            onClick={() => onChangeConfig({ showEdges: !config.showEdges })}
            className={`p-2.5 rounded-xl text-xs font-medium border flex items-center justify-between transition-all backdrop-blur-md active:scale-95 ${
              config.showEdges
                ? 'bg-blue-500/20 border-blue-400/40 text-blue-200 shadow-[0_0_12px_rgba(59,130,246,0.2)]'
                : 'bg-white/[0.04] border-white/10 text-slate-400 hover:bg-white/[0.08] hover:text-slate-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-1 bg-blue-400 rounded-sm shadow-[0_0_6px_rgba(59,130,246,0.6)]" />
              Các cạnh (6)
            </span>
            {config.showEdges ? <Eye className="w-3.5 h-3.5 text-blue-400" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          {/* Nút 4: Hiện / Ẩn Mặt đáy */}
          <button
            id="btn-toggle-base-face"
            onClick={() => onChangeConfig({ showBaseFace: !config.showBaseFace })}
            className={`p-2.5 rounded-xl text-xs font-medium border flex items-center justify-between transition-all backdrop-blur-md active:scale-95 ${
              config.showBaseFace
                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                : 'bg-white/[0.04] border-white/10 text-slate-400 hover:bg-white/[0.08] hover:text-slate-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-emerald-500/80 rounded-sm shadow-[0_0_6px_rgba(16,185,129,0.6)]" />
              Mặt đáy (ABC)
            </span>
            {config.showBaseFace ? <Eye className="w-3.5 h-3.5 text-emerald-400" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          {/* Nút 5: Hiện / Ẩn Mặt bên */}
          <button
            id="btn-toggle-lateral-faces"
            onClick={() => onChangeConfig({ showLateralFaces: !config.showLateralFaces })}
            className={`p-2.5 rounded-xl text-xs font-medium border flex items-center justify-between transition-all backdrop-blur-md active:scale-95 ${
              config.showLateralFaces
                ? 'bg-purple-500/20 border-purple-400/40 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.2)]'
                : 'bg-white/[0.04] border-white/10 text-slate-400 hover:bg-white/[0.08] hover:text-slate-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-purple-500/80 rounded-sm shadow-[0_0_6px_rgba(168,85,247,0.6)]" />
              Mặt bên (3)
            </span>
            {config.showLateralFaces ? <Eye className="w-3.5 h-3.5 text-purple-400" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          {/* Nút 6: Hiện / Ẩn Đường cao SH */}
          <button
            id="btn-toggle-height"
            onClick={() => onChangeConfig({ showHeightLine: !config.showHeightLine })}
            className={`p-2.5 rounded-xl text-xs font-medium border flex items-center justify-between transition-all backdrop-blur-md active:scale-95 ${
              config.showHeightLine
                ? 'bg-teal-500/20 border-teal-400/40 text-teal-200 shadow-[0_0_12px_rgba(20,184,166,0.2)]'
                : 'bg-white/[0.04] border-white/10 text-slate-400 hover:bg-white/[0.08] hover:text-slate-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-1 bg-teal-400 rounded-sm shadow-[0_0_6px_rgba(20,184,166,0.6)]" />
              Đường cao (SH)
            </span>
            {config.showHeightLine ? <Eye className="w-3.5 h-3.5 text-teal-400" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>

          {/* Nút Phụ: Trung đoạn SM (SGK Toán 8) */}
          <button
            id="btn-toggle-apothem"
            onClick={() => onChangeConfig({ showApothem: !config.showApothem })}
            className={`col-span-2 p-2.5 rounded-xl text-xs font-medium border flex items-center justify-between transition-all backdrop-blur-md active:scale-95 ${
              config.showApothem
                ? 'bg-amber-500/20 border-amber-400/40 text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                : 'bg-white/[0.04] border-white/10 text-slate-400 hover:bg-white/[0.08] hover:text-slate-300'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-1 bg-amber-400 rounded-sm shadow-[0_0_6px_rgba(245,158,11,0.6)]" />
              Trung đoạn (d = SM - Đường cao mặt bên)
            </span>
            {config.showApothem ? <Eye className="w-3.5 h-3.5 text-amber-400" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* 4. CÁC NÚT ĐIỀU HƯỚNG CHÍNH */}
      <div className="pt-2 flex flex-col gap-2.5">
        {/* Nút Chuyển sang Chế độ khám phá */}
        <button
          id="btn-enter-discovery"
          onClick={onEnterDiscovery}
          className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:brightness-110 text-slate-950 font-bold text-sm shadow-[0_0_20px_rgba(245,158,11,0.3)] border border-amber-300/40 flex items-center justify-center gap-2 active:scale-98 transition group backdrop-blur-md"
        >
          <Sparkles className="w-4 h-4 text-slate-950 group-hover:rotate-12 transition-transform" />
          <span>BẮT ĐẦU CHẾ ĐỘ KHÁM PHÁ</span>
        </button>

        {/* Action button row: Đặt lại mô hình + Tự xoay */}
        <div className="grid grid-cols-2 gap-2">
          <button
            id="btn-panel-auto-rotate"
            onClick={() => onChangeConfig({ autoRotate: !config.autoRotate })}
            className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border backdrop-blur-md transition-all active:scale-95 ${
              config.autoRotate
                ? 'bg-indigo-600/80 border-indigo-400/50 text-white shadow-lg shadow-indigo-600/30'
                : 'bg-white/[0.06] border-white/10 text-slate-200 hover:bg-white/[0.12]'
            }`}
          >
            {config.autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{config.autoRotate ? 'Dừng xoay' : 'Xoay tự động'}</span>
          </button>

          <button
            id="btn-panel-reset"
            onClick={onResetModel}
            className="py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 bg-white/[0.06] border border-white/10 text-slate-200 hover:bg-white/[0.12] hover:text-white transition-all backdrop-blur-md active:scale-95 shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đặt lại mô hình</span>
          </button>
        </div>
      </div>
    </div>
  );
};
