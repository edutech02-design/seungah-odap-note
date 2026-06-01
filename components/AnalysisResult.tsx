'use client';

import { AnalysisResult, GeneratedProblem, FillInTheBlank } from '@/types';
import { useState } from 'react';

interface Props {
  result: AnalysisResult;
}

export default function AnalysisResultView({ result }: Props) {
  const [showAnswers, setShowAnswers] = useState<Set<number>>(new Set());

  const toggleAnswer = (i: number) => {
    setShowAnswers((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* 주제 분석 */}
      <Section title="주제 분석" accent="border-l-indigo-500">
        <p className="font-bold text-gray-800 text-base mb-1">{result.topic}</p>
        <p className="text-gray-600 leading-relaxed text-sm whitespace-pre-line">{result.conceptAnalysis}</p>
      </Section>

      {/* 핵심 개념 */}
      <Section title="핵심 개념 정리" accent="border-l-violet-500">
        <ul className="space-y-2">
          {result.keyConcepts.map((c, i) => (
            <li key={i} className="flex items-start gap-2 text-gray-700 text-sm">
              <span className="mt-0.5 w-5 h-5 rounded-full bg-violet-100 text-violet-600 text-xs flex items-center justify-center flex-shrink-0 font-bold">
                {i + 1}
              </span>
              <span className="leading-relaxed">{c}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* 빈칸 뚫기 */}
      {result.fillInTheBlanks.length > 0 && (
        <Section title={`빈칸 뚫기 연습 (${result.fillInTheBlanks.length}문제)`} accent="border-l-emerald-500">
          <div className="space-y-3">
            {result.fillInTheBlanks.map((item, i) => (
              <FillBlankItem key={i} item={item} index={i} />
            ))}
          </div>
        </Section>
      )}

      {/* 유사 문제 */}
      <Section title="유사 문제" accent="border-l-blue-500">
        <div className="space-y-4">
          {result.generatedProblems.map((p, i) => (
            <ProblemItem
              key={i}
              problem={p}
              index={i}
              showAnswer={showAnswers.has(i)}
              onToggle={() => toggleAnswer(i)}
            />
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({
  title, accent, children,
}: {
  title: string; accent: string; children: React.ReactNode;
}) {
  return (
    <div className={`card p-5 border-l-4 ${accent}`}>
      <h3 className="font-bold text-gray-800 text-sm mb-3">{title}</h3>
      {children}
    </div>
  );
}

function ProblemItem({
  problem, index, showAnswer, onToggle,
}: {
  problem: GeneratedProblem;
  index: number;
  showAnswer: boolean;
  onToggle: () => void;
}) {
  void index;
  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
      <p className="font-semibold text-gray-800 text-sm mb-2">
        <span className="text-indigo-500 mr-1 font-bold">Q{problem.number}.</span>
        {problem.question}
      </p>
      {problem.options && problem.options.length > 0 && (
        <ol className="ml-4 mb-3 space-y-1">
          {problem.options.map((opt, j) => (
            <li key={j} className="text-gray-600 text-sm">
              {j + 1}. {opt}
            </li>
          ))}
        </ol>
      )}
      <button
        onClick={onToggle}
        className="text-xs font-semibold text-indigo-500 hover:text-indigo-700 transition-colors"
      >
        {showAnswer ? '▲ 정답 숨기기' : '▼ 정답 보기'}
      </button>
      {showAnswer && (
        <div className="mt-2 p-3 bg-indigo-50 rounded-lg border border-indigo-100">
          <p className="text-sm font-semibold text-indigo-700">정답: {problem.answer}</p>
          <p className="text-sm text-gray-600 mt-1 leading-relaxed">{problem.explanation}</p>
        </div>
      )}
    </div>
  );
}

function FillBlankItem({ item, index }: { item: FillInTheBlank; index: number }) {
  const [revealed, setRevealed] = useState(false);
  const parts = item.sentence.split('___');

  return (
    <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
      <p className="text-xs font-semibold text-emerald-600 mb-1">문제 {index + 1}</p>
      <p className="text-gray-700 text-sm leading-relaxed mb-2">
        {parts.map((part, i) => (
          <span key={i}>
            {part}
            {i < parts.length - 1 && (
              <span
                onClick={() => setRevealed(!revealed)}
                className={`inline-block mx-1 px-2 py-0.5 rounded cursor-pointer font-semibold text-sm transition-all border
                  ${revealed
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-emerald-100 text-emerald-100 border-emerald-200 hover:opacity-80'}
                `}
              >
                {item.blanks[i] ?? '?'}
              </span>
            )}
          </span>
        ))}
      </p>
      <button
        onClick={() => setRevealed(!revealed)}
        className="text-xs font-semibold text-emerald-600 hover:text-emerald-800 transition-colors"
      >
        {revealed ? '▲ 답 숨기기' : '▼ 정답 보기'}
      </button>
    </div>
  );
}
