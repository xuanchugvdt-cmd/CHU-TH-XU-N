import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { PyramidConfig, CalculatedStats } from '../types';
import { RotateCcw, ZoomIn, ZoomOut, Play, Pause, Compass, Eye, Layers } from 'lucide-react';

interface Props {
  config: PyramidConfig;
  stats: CalculatedStats;
  onChangeConfig: (newConfig: Partial<PyramidConfig>) => void;
  isProjectorMode?: boolean;
}

export const Pyramid3DCanvas: React.FC<Props> = ({
  config,
  stats,
  onChangeConfig,
  isProjectorMode = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animFrameIdRef = useRef<number | null>(null);

  // Group containing all pyramid 3D objects
  const pyramidGroupRef = useRef<THREE.Group | null>(null);

  // 2D Overlay projected labels state
  const [screenLabels, setScreenLabels] = useState<
    Array<{ id: string; name: string; x: number; y: number; visible: boolean; color: string; desc?: string }>
  >([]);

  // Initialize Three.js Scene
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isProjectorMode ? 0xffffff : 0x0f172a);
    sceneRef.current = scene;

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(16, 14, 20);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 + 0.35; // Don't flip all the way below bottom
    controls.minDistance = 6;
    controls.maxDistance = 60;
    controls.target.set(0, 3, 0);
    controlsRef.current = controls;

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.9);
    dirLight1.position.set(15, 25, 15);
    dirLight1.castShadow = true;
    dirLight1.shadow.mapSize.width = 1024;
    dirLight1.shadow.mapSize.height = 1024;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x93c5fd, 0.5);
    dirLight2.position.set(-15, 10, -15);
    scene.add(dirLight2);

    // 6. Base grid floor plate (Mat san toan hoc)
    const gridHelper = new THREE.GridHelper(30, 30, isProjectorMode ? 0x94a3b8 : 0x334155, isProjectorMode ? 0xe2e8f0 : 0x1e293b);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // Shadow receiver plane
    const planeGeo = new THREE.PlaneGeometry(30, 30);
    const planeMat = new THREE.ShadowMaterial({ opacity: isProjectorMode ? 0.25 : 0.4 });
    const shadowPlane = new THREE.Mesh(planeGeo, planeMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.02;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Group for dynamic pyramid
    const pyrGroup = new THREE.Group();
    scene.add(pyrGroup);
    pyramidGroupRef.current = pyrGroup;

    // Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newWidth, height: newHeight } = entry.contentRect;
        if (newWidth > 0 && newHeight > 0 && cameraRef.current && rendererRef.current) {
          cameraRef.current.aspect = newWidth / newHeight;
          cameraRef.current.updateProjectionMatrix();
          rendererRef.current.setSize(newWidth, newHeight);
        }
      }
    });
    resizeObserver.observe(container);

    // Render loop
    const animate = () => {
      animFrameIdRef.current = requestAnimationFrame(animate);

      if (controlsRef.current) {
        if (config.autoRotate) {
          controlsRef.current.autoRotate = true;
          controlsRef.current.autoRotateSpeed = 1.8;
        } else {
          controlsRef.current.autoRotate = false;
        }
        controlsRef.current.update();
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
        updateScreenLabels();
      }
    };
    animate();

    return () => {
      resizeObserver.disconnect();
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current);
      renderer.dispose();
      container.innerHTML = '';
    };
  }, [isProjectorMode]);

  // Update 2D Screen labels projected from 3D coordinates
  const updateScreenLabels = useCallback(() => {
    if (!containerRef.current || !cameraRef.current || !config.showVertexLabels) {
      setScreenLabels([]);
      return;
    }

    const container = containerRef.current;
    const camera = cameraRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    const a = config.baseA;
    const h = config.heightH;
    const R = (a * Math.sqrt(3)) / 3;
    const r = (a * Math.sqrt(3)) / 6;

    // Coordinates
    const points3D: Array<{ id: string; name: string; pos: THREE.Vector3; color: string; desc?: string }> = [
      { id: 'S', name: 'S (Đỉnh chóp)', pos: new THREE.Vector3(0, h, 0), color: '#ef4444' },
      { id: 'A', name: 'A', pos: new THREE.Vector3(0, 0, R), color: '#3b82f6' },
      { id: 'B', name: 'B', pos: new THREE.Vector3(-a / 2, 0, -r), color: '#3b82f6' },
      { id: 'C', name: 'C', pos: new THREE.Vector3(a / 2, 0, -r), color: '#3b82f6' },
    ];

    if (config.showHeightLine) {
      points3D.push({
        id: 'H',
        name: 'H (Tâm đáy)',
        pos: new THREE.Vector3(0, 0, 0),
        color: '#10b981',
        desc: 'Chân đường cao',
      });
    }

    if (config.showApothem) {
      points3D.push({
        id: 'M',
        name: 'M',
        pos: new THREE.Vector3(0, 0, -r),
        color: '#f59e0b',
        desc: 'Trung điểm BC',
      });
    }

    const projected = points3D.map((pt) => {
      const v = pt.pos.clone();
      v.project(camera);

      // Check if behind camera
      const isVisible = v.z < 1;
      const x = ((v.x + 1) * width) / 2;
      const y = ((-v.y + 1) * height) / 2;

      return {
        id: pt.id,
        name: pt.name,
        x,
        y,
        visible: isVisible,
        color: pt.color,
        desc: pt.desc,
      };
    });

    setScreenLabels(projected);
  }, [config, stats]);

  // Rebuild / Update 3D Pyramid Geometry whenever config changes
  useEffect(() => {
    const pyrGroup = pyramidGroupRef.current;
    if (!pyrGroup) return;

    // Clear old geometry
    while (pyrGroup.children.length > 0) {
      const child = pyrGroup.children[0] as THREE.Mesh | THREE.LineSegments | THREE.Group;
      if ('geometry' in child && child.geometry) {
        child.geometry.dispose();
      }
      if ('material' in child && child.material) {
        if (Array.isArray(child.material)) {
          child.material.forEach((m) => m.dispose());
        } else {
          child.material.dispose();
        }
      }
      pyrGroup.remove(child);
    }

    const a = config.baseA;
    const h = config.heightH;
    const R = (a * Math.sqrt(3)) / 3;
    const r = (a * Math.sqrt(3)) / 6;

    // Mathematical Coordinates
    const S = new THREE.Vector3(0, h, 0);
    const H = new THREE.Vector3(0, 0, 0);
    const A = new THREE.Vector3(0, 0, R);
    const B = new THREE.Vector3(-a / 2, 0, -r);
    const C = new THREE.Vector3(a / 2, 0, -r);
    const M_BC = new THREE.Vector3(0, 0, -r); // Trung điểm BC

    // Color definitions based on highlight modes
    const isHighVertices = config.highlightMode === 'vertices';
    const isHighEdges = config.highlightMode === 'edges';
    const isHighLatEdges = config.highlightMode === 'lateral_edges';
    const isHighBaseEdges = config.highlightMode === 'base_edges';
    const isHighBaseFace = config.highlightMode === 'base_face';
    const isHighLatFaces = config.highlightMode === 'lateral_faces';
    const isHighHeight = config.highlightMode === 'height_line';

    // 1. BASE FACE (ABC)
    if (config.showBaseFace) {
      const baseShapeGeo = new THREE.BufferGeometry();
      const baseVertices = new Float32Array([
        A.x, A.y, A.z,
        B.x, B.y, B.z,
        C.x, C.y, C.z,
      ]);
      baseShapeGeo.setAttribute('position', new THREE.BufferAttribute(baseVertices, 3));
      baseShapeGeo.computeVertexNormals();

      const baseMat = new THREE.MeshStandardMaterial({
        color: isHighBaseFace ? 0x22c55e : (isProjectorMode ? 0x38bdf8 : 0x0284c7),
        side: THREE.DoubleSide,
        roughness: 0.3,
        metalness: 0.1,
        transparent: true,
        opacity: config.viewMode === 'transparent' ? 0.45 : (isHighBaseFace ? 0.9 : 0.8),
        wireframe: config.viewMode === 'wireframe',
      });

      const baseMesh = new THREE.Mesh(baseShapeGeo, baseMat);
      baseMesh.receiveShadow = true;
      baseMesh.castShadow = true;
      pyrGroup.add(baseMesh);
    }

    // 2. LATERAL FACES (SAB, SBC, SCA) with optional Unfold Animation support
    if (config.showLateralFaces) {
      const lateralFaces = [
        { name: 'SAB', p1: S, p2: A, p3: B, hinge1: A, hinge2: B },
        { name: 'SBC', p1: S, p2: B, p3: C, hinge1: B, hinge2: C },
        { name: 'SCA', p1: S, p2: C, p3: A, hinge1: C, hinge2: A },
      ];

      lateralFaces.forEach((face, idx) => {
        // Compute unfolded position if unfoldProgress > 0
        let apexPos = S.clone();
        if (config.unfoldProgress > 0) {
          // Flatten face outward around its base edge
          const midEdge = face.hinge1.clone().add(face.hinge2).multiplyScalar(0.5);
          const outNormal = midEdge.clone().setY(0).normalize();
          const faceHeight = Math.sqrt(h * h + r * r);
          const unfoldedApex = midEdge.clone().add(outNormal.clone().multiplyScalar(faceHeight));
          unfoldedApex.y = 0.01; // lay flat on ground
          apexPos = S.clone().lerp(unfoldedApex, config.unfoldProgress);
        }

        const faceGeo = new THREE.BufferGeometry();
        const faceVertices = new Float32Array([
          apexPos.x, apexPos.y, apexPos.z,
          face.p2.x, face.p2.y, face.p2.z,
          face.p3.x, face.p3.y, face.p3.z,
        ]);
        faceGeo.setAttribute('position', new THREE.BufferAttribute(faceVertices, 3));
        faceGeo.computeVertexNormals();

        // Subtle gradient color between faces for 3D depth perception
        const faceColors = [0x6366f1, 0x8b5cf6, 0xec4899];
        const highlightColor = 0xf59e0b;

        const faceMat = new THREE.MeshStandardMaterial({
          color: isHighLatFaces ? highlightColor : faceColors[idx],
          side: THREE.DoubleSide,
          roughness: 0.35,
          metalness: 0.15,
          transparent: true,
          opacity: config.viewMode === 'transparent' ? 0.45 : (isHighLatFaces ? 0.85 : 0.72),
          wireframe: config.viewMode === 'wireframe',
        });

        const faceMesh = new THREE.Mesh(faceGeo, faceMat);
        faceMesh.receiveShadow = true;
        faceMesh.castShadow = true;
        pyrGroup.add(faceMesh);
      });
    }

    // Helper to create a thick cylindrical or line segment for crisp visibility
    const createThickEdge = (
      p1: THREE.Vector3,
      p2: THREE.Vector3,
      color: number,
      radius = 0.08,
      isDashed = false
    ) => {
      if (isDashed) {
        const lineGeo = new THREE.BufferGeometry().setFromPoints([p1, p2]);
        const lineMat = new THREE.LineDashedMaterial({
          color,
          dashSize: 0.4,
          gapSize: 0.25,
          linewidth: 2,
        });
        const line = new THREE.Line(lineGeo, lineMat);
        line.computeLineDistances();
        pyrGroup.add(line);
        return;
      }

      const distance = p1.distanceTo(p2);
      const geom = new THREE.CylinderGeometry(radius, radius, distance, 12);
      const mat = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.2,
        metalness: 0.5,
        emissive: color,
        emissiveIntensity: 0.2,
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.castShadow = true;

      // Position and orient cylinder
      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      mesh.position.copy(mid);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
      pyrGroup.add(mesh);
    };

    // 3. EDGES (Cạnh bên & Cạnh đáy)
    if (config.showEdges) {
      const latEdgeColor = isHighEdges || isHighLatEdges ? 0xff0055 : (isProjectorMode ? 0x1e3a8a : 0x60a5fa);
      const baseEdgeColor = isHighEdges || isHighBaseEdges ? 0x10b981 : (isProjectorMode ? 0x0f766e : 0x34d399);
      const edgeThickness = isHighEdges || isHighLatEdges || isHighBaseEdges ? 0.12 : 0.07;

      // Lateral edges: SA, SB, SC
      createThickEdge(S, A, latEdgeColor, edgeThickness);
      createThickEdge(S, B, latEdgeColor, edgeThickness);
      createThickEdge(S, C, latEdgeColor, edgeThickness);

      // Base edges: AB, BC, CA
      createThickEdge(A, B, baseEdgeColor, edgeThickness);
      createThickEdge(B, C, baseEdgeColor, edgeThickness);
      createThickEdge(C, A, baseEdgeColor, edgeThickness);
    }

    // 4. ALTITUDE / HEIGHT LINE (Đường cao SH)
    if (config.showHeightLine) {
      const heightColor = isHighHeight ? 0xf43f5e : 0x10b981;
      createThickEdge(S, H, heightColor, 0.08, false);

      // Right-angle square marker at foot H
      const markerSize = Math.min(a * 0.08, 0.6);
      const markerGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, markerSize, 0),
        new THREE.Vector3(markerSize, markerSize, 0),
        new THREE.Vector3(markerSize, 0, 0),
      ]);
      const markerMat = new THREE.LineBasicMaterial({ color: heightColor, linewidth: 2 });
      const rightAngleLine = new THREE.Line(markerGeo, markerMat);
      pyrGroup.add(rightAngleLine);

      // Base interior medians / lines to vertices (AH, BH, CH) to illustrate center
      const inLineMat = new THREE.LineDashedMaterial({ color: 0x94a3b8, dashSize: 0.3, gapSize: 0.2 });
      [A, B, C].forEach((v) => {
        const bg = new THREE.BufferGeometry().setFromPoints([H, v]);
        const bl = new THREE.Line(bg, inLineMat);
        bl.computeLineDistances();
        pyrGroup.add(bl);
      });
    }

    // 5. APOTHEM / TRUNG ĐOẠN (SM_BC)
    if (config.showApothem) {
      createThickEdge(S, M_BC, 0xf59e0b, 0.08);

      // Right angle marker at M_BC on edge BC
      const smMarkerSize = Math.min(a * 0.06, 0.5);
      const smMarkerGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, smMarkerSize, -r),
        new THREE.Vector3(smMarkerSize, smMarkerSize, -r),
        new THREE.Vector3(smMarkerSize, 0, -r),
      ]);
      const smMarkerMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, linewidth: 2 });
      const smLine = new THREE.Line(smMarkerGeo, smMarkerMat);
      pyrGroup.add(smLine);

      // Segment HM_BC (radius of in-circle)
      const hmGeo = new THREE.BufferGeometry().setFromPoints([H, M_BC]);
      const hmMat = new THREE.LineDashedMaterial({ color: 0xf59e0b, dashSize: 0.25, gapSize: 0.2 });
      const hmLine = new THREE.Line(hmGeo, hmMat);
      hmLine.computeLineDistances();
      pyrGroup.add(hmLine);
    }

    // 6. VERTICES (Đỉnh chóp S và đỉnh đáy A, B, C, tâm H)
    if (config.showVertices) {
      const vertRadius = isHighVertices ? 0.35 : 0.22;
      const vertGeo = new THREE.SphereGeometry(vertRadius, 24, 24);

      const makeVertexMesh = (pos: THREE.Vector3, color: number, emissiveColor: number) => {
        const mat = new THREE.MeshStandardMaterial({
          color,
          roughness: 0.1,
          metalness: 0.8,
          emissive: emissiveColor,
          emissiveIntensity: isHighVertices ? 0.8 : 0.4,
        });
        const sphere = new THREE.Mesh(vertGeo, mat);
        sphere.position.copy(pos);
        sphere.castShadow = true;
        pyrGroup.add(sphere);
      };

      // Apex S
      makeVertexMesh(S, 0xef4444, 0xdc2626);

      // Base vertices A, B, C
      makeVertexMesh(A, 0x3b82f6, 0x2563eb);
      makeVertexMesh(B, 0x3b82f6, 0x2563eb);
      makeVertexMesh(C, 0x3b82f6, 0x2563eb);

      // Foot H
      if (config.showHeightLine) {
        makeVertexMesh(H, 0x10b981, 0x059669);
      }

      // Midpoint M
      if (config.showApothem) {
        makeVertexMesh(M_BC, 0xf59e0b, 0xd97706);
      }
    }
  }, [config, stats, isProjectorMode]);

  // Controls Handlers
  const handleResetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(16, 14, 20);
      controlsRef.current.target.set(0, 3, 0);
      controlsRef.current.update();
    }
  };

  const handleZoom = (delta: number) => {
    if (cameraRef.current && controlsRef.current) {
      const dir = cameraRef.current.position.clone().sub(controlsRef.current.target);
      const newLen = Math.max(6, Math.min(50, dir.length() + delta));
      dir.setLength(newLen);
      cameraRef.current.position.copy(controlsRef.current.target.clone().add(dir));
      controlsRef.current.update();
    }
  };

  const handlePresetView = (preset: 'top' | 'front' | 'side' | 'isometric') => {
    if (!cameraRef.current || !controlsRef.current) return;
    const dist = 24;
    switch (preset) {
      case 'top':
        cameraRef.current.position.set(0.01, dist + 4, 0.01);
        break;
      case 'front':
        cameraRef.current.position.set(0, 4, dist);
        break;
      case 'side':
        cameraRef.current.position.set(dist, 4, 0);
        break;
      case 'isometric':
        cameraRef.current.position.set(16, 14, 20);
        break;
    }
    controlsRef.current.target.set(0, 3, 0);
    controlsRef.current.update();
  };

  return (
    <div className="relative w-full h-full min-h-[380px] select-none overflow-hidden rounded-2xl bg-slate-950/40 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] flex flex-col transition-all">
      {/* 3D Canvas Mount Element */}
      <div
        id="pyramid-3d-viewport"
        ref={containerRef}
        className="w-full h-full flex-1 cursor-grab active:cursor-grabbing touch-none"
      />

      {/* Floating 2D Dynamic Projected Vertex Badges */}
      {config.showVertexLabels && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {screenLabels.map((lbl) => {
            if (!lbl.visible) return null;
            return (
              <div
                key={lbl.id}
                style={{
                  transform: `translate(${lbl.x}px, ${lbl.y}px) translate(-50%, -120%)`,
                }}
                className="absolute transition-transform duration-75 ease-out"
              >
                <div
                  className="px-2.5 py-1 rounded-full text-xs font-bold shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-xl flex items-center gap-1.5 border"
                  style={{
                    backgroundColor: isProjectorMode ? 'rgba(255, 255, 255, 0.95)' : 'rgba(15, 23, 42, 0.75)',
                    color: lbl.color,
                    borderColor: `${lbl.color}80`,
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full inline-block animate-pulse shadow-[0_0_8px_currentColor]"
                    style={{ backgroundColor: lbl.color }}
                  />
                  <span>{lbl.name}</span>
                  {lbl.desc && (
                    <span className="text-[10px] text-slate-300 font-normal border-l border-white/20 pl-1.5">
                      {lbl.desc}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick View Presets Toolbar (Góc nhìn chuẩn) */}
      <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex flex-wrap items-center gap-1 bg-slate-950/60 backdrop-blur-xl p-1.5 rounded-xl border border-white/15 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <span className="text-[11px] font-semibold text-slate-300 px-1.5 flex items-center gap-1">
          <Compass className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden sm:inline">Góc nhìn:</span>
        </span>
        <button
          id="btn-view-iso"
          onClick={() => handlePresetView('isometric')}
          className="px-2.5 py-1 text-xs font-medium rounded-lg text-slate-200 hover:bg-white/[0.12] hover:text-white active:scale-95 transition-all backdrop-blur-md"
        >
          Không gian
        </button>
        <button
          id="btn-view-top"
          onClick={() => handlePresetView('top')}
          className="px-2.5 py-1 text-xs font-medium rounded-lg text-slate-200 hover:bg-white/[0.12] hover:text-white active:scale-95 transition-all backdrop-blur-md"
        >
          Nhìn từ trên
        </button>
        <button
          id="btn-view-front"
          onClick={() => handlePresetView('front')}
          className="px-2.5 py-1 text-xs font-medium rounded-lg text-slate-200 hover:bg-white/[0.12] hover:text-white active:scale-95 transition-all backdrop-blur-md"
        >
          Chính diện
        </button>
        <button
          id="btn-view-side"
          onClick={() => handlePresetView('side')}
          className="px-2.5 py-1 text-xs font-medium rounded-lg text-slate-200 hover:bg-white/[0.12] hover:text-white active:scale-95 transition-all backdrop-blur-md"
        >
          Cạnh bên
        </button>
      </div>

      {/* 3D View Mode Badges (Khối đặc / Nhìn xuyên / Khung dây) */}
      <div className="absolute top-3 sm:top-4 right-3 sm:right-4 flex items-center gap-1 bg-slate-950/60 backdrop-blur-xl p-1.5 rounded-xl border border-white/15 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <Layers className="w-3.5 h-3.5 text-cyan-400 ml-1" />
        <button
          id="btn-mode-solid"
          onClick={() => onChangeConfig({ viewMode: 'solid' })}
          className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all backdrop-blur-md ${
            config.viewMode === 'solid'
              ? 'bg-indigo-600/90 text-white shadow-md shadow-indigo-500/25 border border-indigo-400/40'
              : 'text-slate-300 hover:bg-white/[0.08]'
          }`}
        >
          Đặc
        </button>
        <button
          id="btn-mode-trans"
          onClick={() => onChangeConfig({ viewMode: 'transparent' })}
          className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all backdrop-blur-md ${
            config.viewMode === 'transparent'
              ? 'bg-indigo-600/90 text-white shadow-md shadow-indigo-500/25 border border-indigo-400/40'
              : 'text-slate-300 hover:bg-white/[0.08]'
          }`}
        >
          Xuyên thấu
        </button>
        <button
          id="btn-mode-wire"
          onClick={() => onChangeConfig({ viewMode: 'wireframe' })}
          className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all backdrop-blur-md ${
            config.viewMode === 'wireframe'
              ? 'bg-indigo-600/90 text-white shadow-md shadow-indigo-500/25 border border-indigo-400/40'
              : 'text-slate-300 hover:bg-white/[0.08]'
          }`}
        >
          Khung dây
        </button>
      </div>

      {/* Quick Interactive Tooltip & Navigation Helper */}
      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 flex items-center gap-2 bg-slate-950/60 backdrop-blur-xl px-3 py-1.5 rounded-xl border border-white/15 text-xs text-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <Eye className="w-3.5 h-3.5 text-emerald-400" />
        <span className="hidden sm:inline">Chuột trái / chạm:</span> <b>Xoay 3D</b>
        <span className="text-white/20">|</span>
        <span className="hidden sm:inline">Lăn chuột / 2 ngón:</span> <b>Thu phóng</b>
      </div>

      {/* Action Floating Buttons (Xoay tự động, Thu/Phóng, Đặt lại) */}
      <div className="absolute bottom-3 sm:bottom-4 right-3 sm:right-4 flex items-center gap-1 bg-slate-950/60 backdrop-blur-xl p-1.5 rounded-xl border border-white/15 shadow-[0_4px_20px_rgba(0,0,0,0.25)]">
        <button
          id="btn-auto-rotate"
          onClick={() => onChangeConfig({ autoRotate: !config.autoRotate })}
          title={config.autoRotate ? 'Dừng xoay tự động' : 'Bật xoay tự động'}
          className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all active:scale-95 backdrop-blur-md ${
            config.autoRotate
              ? 'bg-amber-500 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.5)] border border-amber-300/50 animate-pulse font-bold'
              : 'text-slate-200 hover:bg-white/[0.12]'
          }`}
        >
          {config.autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span className="hidden md:inline">{config.autoRotate ? 'Dừng xoay' : 'Tự xoay'}</span>
        </button>

        <button
          id="btn-zoom-in"
          onClick={() => handleZoom(-3)}
          title="Phóng to"
          className="p-2 rounded-lg text-slate-200 hover:bg-white/[0.12] active:scale-95 transition-all backdrop-blur-md"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        <button
          id="btn-zoom-out"
          onClick={() => handleZoom(3)}
          title="Thu nhỏ"
          className="p-2 rounded-lg text-slate-200 hover:bg-white/[0.12] active:scale-95 transition-all backdrop-blur-md"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <button
          id="btn-reset-cam"
          onClick={handleResetCamera}
          title="Đặt lại góc nhìn"
          className="p-2 rounded-lg text-slate-200 hover:bg-white/[0.12] active:scale-95 transition-all backdrop-blur-md"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
