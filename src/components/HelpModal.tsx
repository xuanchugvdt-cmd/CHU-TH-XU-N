import React from 'react';
import { X, MousePointer, Move, ZoomIn, Sliders, Sparkles, BookOpen, Layers } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in transition-all">
      <div className="bg-slate-900/70 backdrop-blur-2xl border border-white/15 rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-[0_16px_40px_rgba(0,0,0,0.5)] text-slate-100 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          id="btn-close-help"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.1] backdrop-blur-md transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 flex items-center justify-center backdrop-blur-md shadow-md">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Hướng Dẫn Sử Dụng</h2>
            <p className="text-xs text-slate-400">Mô phỏng Hình chóp tam giác đều - Toán 8</p>
          </div>
        </div>

        {/* Guides */}
        <div className="space-y-3 text-xs text-slate-200">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] shadow-inner">
            <div className="p-2 rounded-lg bg-blue-500/20 text-blue-300 border border-blue-400/30">
              <Move className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs mb-0.5">1. Xoay và quan sát 3D</h4>
              <p className="text-slate-300">
                Nhấn giữ chuột trái (hoặc vuốt trên màn hình cảm ứng điện thoại) để xoay mô hình 360°.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] shadow-inner">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              <ZoomIn className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs mb-0.5">2. Phóng to và thu nhỏ</h4>
              <p className="text-slate-300">
                Lăn con trỏ chuột, dùng nút <b>+ / -</b> hoặc chụm hai ngón tay trên điện thoại.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] shadow-inner">
            <div className="p-2 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-400/30">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs mb-0.5">3. Thay đổi kích thước & Khai triển</h4>
              <p className="text-slate-300">
                Kéo thanh trượt <b>Cạnh đáy (a)</b>, <b>Chiều cao (h)</b> hoặc thanh <b>Khai triển phẳng 2D</b> để thấy biến đổi hình học.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] backdrop-blur-md border border-white/[0.08] shadow-inner">
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-400/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-bold text-white text-xs mb-0.5">4. Chế độ khám phá (Tự học)</h4>
              <p className="text-slate-300">
                Bấm <b>BẮT ĐẦU CHẾ ĐỘ KHÁM PHÁ</b> để trả lời các câu hỏi tìm hiểu số đỉnh, số cạnh, số mặt và tính chất hình học.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Button */}
        <div className="mt-5 pt-3 border-t border-white/10 flex justify-end">
          <button
            id="btn-understand-help"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600/90 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 border border-indigo-400/40 transition-all backdrop-blur-md active:scale-95"
          >
            Đã hiểu, bắt đầu khám phá!
          </button>
        </div>
      </div>
    </div>
  );
};
