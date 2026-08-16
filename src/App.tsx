import React, { useState, useMemo, useCallback } from 'react';
import { PyramidConfig, CalculatedStats } from './types';
import { Navbar } from './components/Navbar';
import { Pyramid3DCanvas } from './components/Pyramid3DCanvas';
import { ControlPanel } from './components/ControlPanel';
import { DiscoveryMode } from './components/DiscoveryMode';
import { GeometryStats } from './components/GeometryStats';
import { HelpModal } from './components/HelpModal';

const INITIAL_CONFIG: PyramidConfig = {
  baseA: 8.0,            // Cạnh đáy ban đầu 8 cm
  heightH: 8.0,          // Chiều cao ban đầu 8 cm
  showVertices: true,
  showEdges: true,
  showBaseFace: true,
  showLateralFaces: true,
  showHeightLine: true,
  showVertexLabels: true,
  showApothem: false,
  autoRotate: false,
  viewMode: 'solid',
  unfoldProgress: 0,
  highlightMode: 'none',
};

export default function App() {
  const [config, setConfig] = useState<PyramidConfig>(INITIAL_CONFIG);
  const [isDiscoveryMode, setIsDiscoveryMode] = useState<boolean>(false);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);
  const [isProjectorMode, setIsProjectorMode] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Configuration update handler
  const handleChangeConfig = useCallback((newConfig: Partial<PyramidConfig>) => {
    setConfig((prev) => ({ ...prev, ...newConfig }));
  }, []);

  // Reset Model Handler
  const handleResetModel = useCallback(() => {
    setConfig(INITIAL_CONFIG);
    setIsDiscoveryMode(false);
  }, []);

  // Compute Geometry Stats whenever a or h changes
  const stats: CalculatedStats = useMemo(() => {
    const a = config.baseA;
    const h = config.heightH;

    const baseRadiusR = (a * Math.sqrt(3)) / 3;
    const baseRadiusRIn = (a * Math.sqrt(3)) / 6;
    const lateralEdge = Math.sqrt(h * h + baseRadiusR * baseRadiusR);
    const apothem = Math.sqrt(h * h + baseRadiusRIn * baseRadiusRIn);
    const basePerimeter = 3 * a;
    const semiPerimeter = (3 * a) / 2;
    const baseArea = (a * a * Math.sqrt(3)) / 4;
    const lateralArea = semiPerimeter * apothem;
    const totalArea = lateralArea + baseArea;
    const volume = (1 / 3) * baseArea * h;

    return {
      a,
      h,
      baseRadiusR,
      baseRadiusRIn,
      lateralEdge,
      apothem,
      basePerimeter,
      semiPerimeter,
      baseArea,
      lateralArea,
      totalArea,
      volume,
    };
  }, [config.baseA, config.heightH]);

  // Fullscreen toggle handler
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col relative transition-colors duration-300 overflow-x-hidden ${
        isProjectorMode
          ? 'bg-slate-100 text-slate-900'
          : 'bg-[#0b0f19] text-slate-100 selection:bg-indigo-500/30'
      }`}
    >
      {/* Ambient background light spheres for Frosted Glass refraction */}
      {!isProjectorMode && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl" />
          <div className="absolute top-1/3 -right-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        </div>
      )}

      {/* Top Navigation */}
      <Navbar
        isDiscoveryMode={isDiscoveryMode}
        onToggleDiscovery={() => setIsDiscoveryMode(!isDiscoveryMode)}
        onOpenHelp={() => setIsHelpOpen(true)}
        isProjectorMode={isProjectorMode}
        onToggleProjectorMode={() => setIsProjectorMode(!isProjectorMode)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={handleToggleFullscreen}
      />

      {/* Main Workspace Layout */}
      <main className="relative z-10 flex-1 w-full max-w-7xl mx-auto p-3 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-start">
        {/* Left / Center Area: 3D Canvas + Stats Cards (Span 7 or 8 on desktop) */}
        <section className="lg:col-span-7 xl:col-span-8 flex flex-col gap-4 w-full">
          {/* Main 3D Canvas Container */}
          <div className="w-full h-[52vh] sm:h-[58vh] min-h-[380px] max-h-[640px]">
            <Pyramid3DCanvas
              config={config}
              stats={stats}
              onChangeConfig={handleChangeConfig}
              isProjectorMode={isProjectorMode}
            />
          </div>

          {/* Quick Real-Time Geometry Stats & Formulas */}
          <GeometryStats stats={stats} isProjectorMode={isProjectorMode} />
        </section>

        {/* Right Sidebar Area: Control Panel OR Discovery Mode (Span 5 or 4 on desktop) */}
        <aside className="lg:col-span-5 xl:col-span-4 flex flex-col gap-4 w-full">
          {isDiscoveryMode ? (
            <DiscoveryMode
              config={config}
              onChangeConfig={handleChangeConfig}
              onExitDiscovery={() => setIsDiscoveryMode(false)}
            />
          ) : (
            <ControlPanel
              config={config}
              stats={stats}
              onChangeConfig={handleChangeConfig}
              onResetModel={handleResetModel}
              onEnterDiscovery={() => setIsDiscoveryMode(true)}
              onOpenHelp={() => setIsHelpOpen(true)}
            />
          )}
        </aside>
      </main>

      {/* Help Modal */}
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
}
