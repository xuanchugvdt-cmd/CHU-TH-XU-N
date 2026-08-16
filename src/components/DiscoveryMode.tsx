import React, { useState } from 'react';
import { DISCOVERY_QUESTIONS } from '../data/questions';
import { PyramidConfig } from '../types';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  HelpCircle,
  Lightbulb,
  Award,
  BookOpen
} from 'lucide-react';

interface Props {
  config: PyramidConfig;
  onChangeConfig: (newConfig: Partial<PyramidConfig>) => void;
  onExitDiscovery: () => void;
}

export const DiscoveryMode: React.FC<Props> = ({
  config,
  onChangeConfig,
  onExitDiscovery,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = DISCOVERY_QUESTIONS[currentIdx];

  // Set highlight on 3D model according to current question
  React.useEffect(() => {
    if (currentQ) {
      onChangeConfig({
        highlightMode: currentQ.highlightTarget,
        showVertices: true,
        showEdges: true,
        showBaseFace: true,
        showLateralFaces: true,
        showVertexLabels: true,
      });
    }
  }, [currentIdx, onChangeConfig]);

  const handleSelectOption = (idx: number) => {
    if (isSubmitted && isCorrect) return;
    setSelectedOption(idx);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);

    if (selectedOption === currentQ.correctIndex) {
      setIsCorrect(true);
      setShowHint(false);
      setCompletedCount((prev) => Math.max(prev, currentIdx + 1));

      // Trigger Confetti Effect
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.75 },
        colors: ['#22c55e', '#3b82f6', '#f59e0b', '#ec4899'],
      });
    } else {
      setIsCorrect(false);
      setAttempts((prev) => prev + 1);
      setShowHint(true);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx < DISCOVERY_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
      setIsCorrect(null);
      setShowHint(false);
      setAttempts(0);
    } else {
      setIsFinished(true);
    }
  };

  const handlePrevQuestion = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
      setSelectedOption(null);
      setIsSubmitted(false);
      setIsCorrect(null);
      setShowHint(false);
      setAttempts(0);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setIsCorrect(null);
    setShowHint(false);
    setAttempts(0);
    setIsFinished(false);
    setCompletedCount(0);
  };

  if (isFinished) {
    return (
      <div className="w-full bg-slate-900/50 backdrop-blur-2xl p-6 rounded-2xl border border-emerald-500/40 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] text-slate-100 flex flex-col items-center text-center animate-fade-in transition-all">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-400/40 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(16,185,129,0.3)] backdrop-blur-md">
          <Award className="w-8 h-8 animate-bounce" />
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-400/30 uppercase tracking-wider mb-2 backdrop-blur-md">
          Xuất Sắc! Hoàn Thành Khám Phá
        </span>

        <h2 className="text-xl font-bold text-white mb-2 tracking-tight">
          Em Đã Nắm Vững Đặc Điểm Hình Chóp Tam Giác Đều!
        </h2>

        <div className="text-left bg-white/[0.03] backdrop-blur-md p-4 rounded-xl border border-white/[0.08] text-xs text-slate-200 space-y-2.5 my-4 w-full max-w-md shadow-inner">
          <div className="font-semibold text-emerald-400 flex items-center gap-1.5 text-sm pb-1 border-b border-white/10">
            <BookOpen className="w-4 h-4" />
            Tóm tắt kiến thức cốt lõi (Toán 8 GDPT 2018):
          </div>
          <p>• <b>Đỉnh:</b> 4 đỉnh (1 đỉnh chóp $S$ và 3 đỉnh đáy $A, B, C$).</p>
          <p>• <b>Cạnh:</b> 6 cạnh (3 cạnh bên $SA=SB=SC$ và 3 cạnh đáy $AB=BC=CA$).</p>
          <p>• <b>Mặt đáy:</b> 1 mặt đáy là tam giác đều $ABC$.</p>
          <p>• <b>Mặt bên:</b> 3 mặt bên $SAB, SBC, SCA$ là các tam giác cân bằng nhau.</p>
          <p>• <b>Đường cao:</b> Đoạn thẳng $SH$ hạ từ đỉnh vuông góc với mặt đáy tại tâm $H$.</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-md pt-2">
          <button
            id="btn-quiz-restart"
            onClick={handleRestartQuiz}
            className="flex-1 py-2.5 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 font-semibold text-xs border border-white/10 flex items-center justify-center gap-1.5 transition-all backdrop-blur-md active:scale-95 shadow-sm"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Khám phá lại từ đầu
          </button>

          <button
            id="btn-quiz-exit"
            onClick={() => {
              onChangeConfig({ highlightMode: 'none' });
              onExitDiscovery();
            }}
            className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600/90 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 border border-indigo-400/40 flex items-center justify-center gap-1.5 transition-all backdrop-blur-md active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Về mô hình tự do
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-4 bg-slate-900/50 backdrop-blur-2xl p-4 sm:p-5 rounded-2xl border border-amber-500/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] text-slate-100 transition-all">
      {/* Header with Step Progress */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-sm border border-amber-400/30 backdrop-blur-md">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">Chế Độ Khám Phá</h2>
            <p className="text-xs text-amber-300/90 font-medium">
              Câu hỏi {currentIdx + 1}/{DISCOVERY_QUESTIONS.length}
            </p>
          </div>
        </div>

        <button
          id="btn-exit-discovery-mode"
          onClick={() => {
            onChangeConfig({ highlightMode: 'none' });
            onExitDiscovery();
          }}
          className="text-xs font-semibold px-3 py-1 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-slate-300 border border-white/10 backdrop-blur-md transition-all active:scale-95 shadow-sm"
        >
          Thoát
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-950/60 rounded-full h-2 overflow-hidden border border-white/5 p-0.5">
        <div
          className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500 h-full rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
          style={{ width: `${((currentIdx + 1) / DISCOVERY_QUESTIONS.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white/[0.03] backdrop-blur-md p-4 rounded-xl border border-white/[0.08] space-y-3 shadow-inner">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-amber-300 uppercase tracking-wide px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-400/30 backdrop-blur-md">
            {currentQ.badge}
          </span>
          <span className="text-[11px] text-slate-400 flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
            Quan sát mô hình 3D bên trái
          </span>
        </div>

        <h3 className="text-sm sm:text-base font-bold text-white leading-snug">
          {currentQ.question}
        </h3>

        {/* Options List */}
        <div className="space-y-2 pt-1">
          {currentQ.options.map((opt, oIdx) => {
            let itemStyle = 'bg-white/[0.04] border-white/10 text-slate-200 hover:bg-white/[0.08] hover:border-white/20';

            if (selectedOption === oIdx) {
              if (isSubmitted) {
                if (oIdx === currentQ.correctIndex) {
                  itemStyle = 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.25)]';
                } else {
                  itemStyle = 'bg-rose-500/20 border-rose-400 text-rose-200 font-semibold shadow-[0_0_15px_rgba(244,63,94,0.25)]';
                }
              } else {
                itemStyle = 'bg-indigo-500/20 border-indigo-400 text-indigo-200 font-semibold shadow-[0_0_15px_rgba(99,102,241,0.25)]';
              }
            } else if (isSubmitted && isCorrect && oIdx === currentQ.correctIndex) {
              itemStyle = 'bg-emerald-500/20 border-emerald-400 text-emerald-200 font-semibold shadow-[0_0_15px_rgba(16,185,129,0.25)]';
            }

            return (
              <button
                key={oIdx}
                id={`btn-option-${currentIdx}-${oIdx}`}
                onClick={() => handleSelectOption(oIdx)}
                className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between transition-all backdrop-blur-md active:scale-98 ${itemStyle}`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-white/[0.08] text-slate-200 text-xs font-mono font-bold flex items-center justify-center border border-white/15">
                    {String.fromCharCode(65 + oIdx)}
                  </span>
                  <span>{opt}</span>
                </span>
                {isSubmitted && oIdx === currentQ.correctIndex && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Feedback Section (Đúng: Giải thích | Sai: Gợi ý quan sát) */}
      {isSubmitted && (
        <div className="space-y-2 animate-fade-in">
          {isCorrect ? (
            <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-200 text-xs space-y-1 backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <div className="font-bold flex items-center gap-1.5 text-emerald-300 text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Chính xác!
              </div>
              <p className="leading-relaxed text-slate-100">{currentQ.explanation}</p>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-xs space-y-1.5 backdrop-blur-md shadow-[0_0_15px_rgba(245,158,11,0.15)]">
              <div className="font-bold flex items-center gap-1.5 text-amber-300 text-sm">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                Chưa chính xác, em hãy thử quan sát lại nhé!
              </div>
              <p className="text-slate-200 leading-relaxed font-medium">
                💡 <b>Gợi ý:</b> {currentQ.hint}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          id="btn-quiz-prev"
          onClick={handlePrevQuestion}
          disabled={currentIdx === 0}
          className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center gap-1 border backdrop-blur-md transition-all active:scale-95 ${
            currentIdx === 0
              ? 'opacity-30 cursor-not-allowed bg-transparent border-white/5 text-slate-500'
              : 'bg-white/[0.06] border-white/10 text-slate-200 hover:bg-white/[0.12]'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Câu trước
        </button>

        {!isSubmitted || !isCorrect ? (
          <button
            id="btn-quiz-check"
            onClick={handleCheckAnswer}
            disabled={selectedOption === null}
            className={`py-2.5 px-4 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 backdrop-blur-md ${
              selectedOption === null
                ? 'opacity-40 cursor-not-allowed bg-white/[0.04] border border-white/5 text-slate-500'
                : 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.35)] border border-amber-300/40 hover:brightness-110'
            }`}
          >
            <span>Kiểm Tra Đáp Án</span>
          </button>
        ) : (
          <button
            id="btn-quiz-next"
            onClick={handleNextQuestion}
            className="py-2.5 px-4 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.35)] border border-emerald-400/40 transition-all backdrop-blur-md active:scale-95"
          >
            <span>
              {currentIdx === DISCOVERY_QUESTIONS.length - 1 ? 'Xem Kết Quả Tổng Kết' : 'Câu Tiếp Theo'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};
