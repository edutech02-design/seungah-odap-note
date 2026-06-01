'use client';

import { useState } from 'react';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUploader from '@/components/ImageUploader';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import AnalysisResultView from '@/components/AnalysisResult';
import { Subject, AnalysisResult } from '@/types';

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [count, setCount] = useState<number>(3);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (_file: File, dataUrl: string) => {
    setPreview(dataUrl);
    setResult(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!subject) { setError('과목을 먼저 선택해주세요.'); return; }
    if (!preview) { setError('문제 사진을 업로드해주세요.'); return; }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: preview, subject, count }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? '분석에 실패했습니다.');
      }

      const data: AnalysisResult = await res.json();
      setResult(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const hearts = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: `${Math.floor((i * 37 + 5) % 100)}%`,
    delay: `${(i * 0.7) % 6}s`,
    duration: `${4 + (i * 0.5) % 4}s`,
    emoji: i % 2 === 0 ? '🩷' : '✨',
  }));

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="heart-rain">
        {hearts.map((h) => (
          <span
            key={h.id}
            className="heart"
            style={{ left: h.left, animationDelay: h.delay, animationDuration: h.duration }}
          >
            {h.emoji}
          </span>
        ))}
      </div>
      <div className="max-w-2xl mx-auto relative z-10">
        {/* 헤더 */}
        <header className="mb-6">
          <div className="bg-white rounded-2xl px-6 py-4 shadow-sm border border-pink-100">
            <div className="text-3xl text-center mb-1">📚</div>
            <h1 className="text-2xl font-bold text-sky-200 text-center">✨ 승아의 오답노트 ✨</h1>
            <p className="text-sm mt-1 text-center font-semibold" style={{ color: '#f9a8d4' }}>문제 사진을 올리면 AI가 유사 문제를 만들어줘요</p>
          </div>
        </header>

        {/* 입력 카드 */}
        <div className="card p-6 space-y-6">
          <SubjectSelector
            selected={subject}
            onSelect={(s) => { setSubject(s); setResult(null); setError(null); }}
          />
          <hr className="border-gray-100" />
          <ImageUploader onImageSelect={handleImageSelect} preview={preview} />
          <hr className="border-gray-100" />
          <ProblemCountSelector count={count} onChange={setCount} />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <button
            className="btn-primary w-full py-3.5 text-base"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <span className="spinner" />
                AI가 분석 중입니다...
              </span>
            ) : (
              '🩷 문제 생성하기 🩷'
            )}
          </button>
        </div>

        {/* 결과 */}
        {result && (
          <div className="mt-6 animate-fade-in">
            <div className="flex items-center gap-2 mb-4 px-1">
              <h2 className="text-base font-bold text-gray-700">분석 결과</h2>
              <span className="ml-auto text-sm bg-indigo-50 text-indigo-600 font-semibold px-3 py-1 rounded-full border border-indigo-100">
                {result.subject}
              </span>
            </div>
            <AnalysisResultView result={result} />
          </div>
        )}

        <footer className="text-center mt-10 text-xs text-gray-400">
          Powered by GPT-4o Vision · 승아의 오답노트
        </footer>
      </div>
    </div>
  );
}
