'use client';

interface Props {
  count: number;
  onChange: (count: number) => void;
}

const OPTIONS = [1, 3, 5, 10];

export default function ProblemCountSelector({ count, onChange }: Props) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-600 mb-3">✏️ 생성할 문제 개수</h2>
      <div className="flex gap-8 justify-center items-center">
        <span className="text-sm font-semibold px-3 py-1.5 rounded-lg" style={{ background: '#fce7f3', color: '#db2777' }}>
          생성할 문제 개수:
        </span>
        {OPTIONS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`w-16 h-12 rounded-full font-bold text-sm transition-all border-2 flex items-center justify-center gap-0.5
              ${count === n
                ? 'bg-sky-200 text-sky-700 border-sky-200 shadow-md'
                : 'bg-white text-gray-600 border-gray-200 hover:border-sky-200 hover:text-sky-400'}
            `}
          >
            {n}<span className="text-xs font-medium">개</span>
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-2">선택한 개수만큼 유사 문제를 생성합니다</p>
    </div>
  );
}
