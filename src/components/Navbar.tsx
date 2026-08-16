import React from 'react';
import { Sparkles, HelpCircle, Monitor, Sun, Moon, Maximize2, Minimize2, Box } from 'lucide-react';

interface Props {
  isDiscoveryMode: boolean;
  onToggleDiscovery: () => void;
  onOpenHelp: () => void;
  isProjectorMode: boolean;
  onToggleProjectorMode: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export const Navbar: React.FC<Props> = ({
  isDiscoveryMode,
  onToggleDiscovery,
  onOpenHelp,
  isProjectorMode,
  onToggleProjectorMode,
  isFullscreen,
  onToggleFullscreen,
}) => {
  return (
    <header className="w-full bg-slate-950/60 backdrop-blur-xl border-b border-white/10 px-4 sm:px-6 py-3 flex items-center justify-between shadow-[0_4px_30px_rgba(0,0,0,0.3)] select-none sticky top-0 z-30 transition-all">
      {/* Brand & Topic */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-600/90 to-cyan-500/90 backdrop-blur-md flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 border border-white/20">
          <Box className="w-5 h-5 sm:w-6 sm:h-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Mô Phỏng Hình Chóp Tam Giác Đều
            </h1>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold text-[10px] border border-indigo-400/30 backdrop-blur-md uppercase tracking-wide">
              Toán 8 • GDPT 2018
            </span>
          </div>
          <p className="text-[11px] text-slate-400 hidden xs:block">
            Mô hình 3D tương tác trực quan & Khám phá đặc điểm hình học
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Toggle Projector / Class Mode */}
        <button
          id="btn-nav-projector"
          onClick={onToggleProjectorMode}
          title={isProjectorMode ? 'Chuyển về nền tối' : 'Chế độ máy chiếu / Nền sáng'}
          className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border backdrop-blur-md transition-all active:scale-95 ${
            isProjectorMode
              ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md font-bold'
              : 'bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border-white/10 shadow-sm'
          }`}
        >
          <Monitor className="w-4 h-4" />
          <span className="hidden md:inline">
            {isProjectorMode ? 'Máy chiếu ON' : 'Chế độ máy chiếu'}
          </span>
        </button>

        {/* Discovery Mode Toggle Button */}
        <button
          id="btn-nav-discovery"
          onClick={onToggleDiscovery}
          className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md active:scale-95 backdrop-blur-md border ${
            isDiscoveryMode
              ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 border-amber-300/40 shadow-amber-500/30 hover:brightness-110'
              : 'bg-indigo-600/80 hover:bg-indigo-500/90 text-white border-indigo-400/40 shadow-indigo-600/30'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isDiscoveryMode ? 'Thoát khám phá' : 'Khám phá'}</span>
        </button>

        {/* Help Button */}
        <button
          id="btn-nav-help"
          onClick={onOpenHelp}
          title="Hướng dẫn sử dụng"
          className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border border-white/10 backdrop-blur-md transition-all active:scale-95 shadow-sm"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Fullscreen Toggle */}
        <button
          id="btn-nav-fullscreen"
          onClick={onToggleFullscreen}
          title={isFullscreen ? 'Thu nhỏ cửa sổ' : 'Toàn màn hình'}
          className="p-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 border border-white/10 backdrop-blur-md transition-all active:scale-95 shadow-sm hidden sm:flex"
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};
