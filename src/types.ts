export interface PyramidConfig {
  baseA: number;        // Chiều dài cạnh đáy (cm)
  heightH: number;      // Chiều cao h (cm)
  showVertices: boolean;
  showEdges: boolean;
  showBaseFace: boolean;
  showLateralFaces: boolean;
  showHeightLine: boolean;
  showVertexLabels: boolean;
  showApothem: boolean;  // Trung đoạn SM
  autoRotate: boolean;
  viewMode: 'solid' | 'wireframe' | 'transparent';
  unfoldProgress: number; // 0 (chóp 3D) -> 1 (khai triển phẳng 2D)
  highlightMode: 'none' | 'vertices' | 'edges' | 'lateral_edges' | 'base_edges' | 'base_face' | 'lateral_faces' | 'height_line';
}

export interface CalculatedStats {
  a: number;             // Cạnh đáy
  h: number;             // Chiều cao
  baseRadiusR: number;   // Bán kính ngoại tiếp đáy = a * sqrt(3) / 3
  baseRadiusRIn: number; // Bán kính nội tiếp đáy = a * sqrt(3) / 6
  lateralEdge: number;   // Cạnh bên = sqrt(h^2 + R^2)
  apothem: number;       // Trung đoạn d = sqrt(h^2 + r^2)
  basePerimeter: number; // Chu vi đáy = 3a
  semiPerimeter: number; // Nửa chu vi đáy = 3a/2
  baseArea: number;      // Diện tích đáy = a^2 * sqrt(3) / 4
  lateralArea: number;   // Diện tích xung quanh = p * d
  totalArea: number;     // Diện tích toàn phần = Sxq + Sday
  volume: number;        // Thể tích = 1/3 * Sday * h
}

export interface QuestionItem {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hint: string;
  highlightTarget: PyramidConfig['highlightMode'];
  badge: string;
}
