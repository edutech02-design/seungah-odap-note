'use client';

import { Subject } from '@/types';

interface Props {
  selected: Subject | null;
  onSelect: (subject: Subject) => void;
}

function IconKorean({ active }: { active: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="36" height="32" rx="4" fill={active ? '#fff3' : '#fee2e2'} stroke={active ? 'white' : '#f87171'} strokeWidth="2.5"/>
      <text x="24" y="31" textAnchor="middle" fontSize="20" fontWeight="bold" fill={active ? 'white' : '#ef4444'} fontFamily="serif">가</text>
    </svg>
  );
}

function IconEnglish({ active }: { active: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="36" height="32" rx="4" fill={active ? '#fff3' : '#dbeafe'} stroke={active ? 'white' : '#60a5fa'} strokeWidth="2.5"/>
      <text x="24" y="31" textAnchor="middle" fontSize="20" fontWeight="bold" fill={active ? 'white' : '#3b82f6'} fontFamily="serif">A</text>
    </svg>
  );
}

function IconMath({ active }: { active: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="8" width="36" height="32" rx="4" fill={active ? '#fff3' : '#ede9fe'} stroke={active ? 'white' : '#a78bfa'} strokeWidth="2.5"/>
      <line x1="15" y1="24" x2="33" y2="24" stroke={active ? 'white' : '#7c3aed'} strokeWidth="3" strokeLinecap="round"/>
      <line x1="24" y1="15" x2="24" y2="33" stroke={active ? 'white' : '#7c3aed'} strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}

function IconScience({ active }: { active: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 8 L18 22 L10 38 Q9 40 11 40 L37 40 Q39 40 38 38 L30 22 L30 8 Z" fill={active ? '#fff3' : '#d1fae5'} stroke={active ? 'white' : '#34d399'} strokeWidth="2.5" strokeLinejoin="round"/>
      <line x1="15" y1="14" x2="33" y2="14" stroke={active ? 'white' : '#059669'} strokeWidth="2" strokeLinecap="round"/>
      <circle cx="20" cy="32" r="2.5" fill={active ? 'white' : '#059669'}/>
      <circle cx="29" cy="28" r="2" fill={active ? 'white' : '#059669'} opacity="0.7"/>
    </svg>
  );
}

function IconHistory({ active }: { active: boolean }) {
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="36" width="32" height="4" rx="2" fill={active ? '#fff3' : '#fde68a'} stroke={active ? 'white' : '#f59e0b'} strokeWidth="2"/>
      <rect x="12" y="10" width="4" height="26" rx="2" fill={active ? '#fff3' : '#fde68a'} stroke={active ? 'white' : '#f59e0b'} strokeWidth="2"/>
      <rect x="32" y="10" width="4" height="26" rx="2" fill={active ? '#fff3' : '#fde68a'} stroke={active ? 'white' : '#f59e0b'} strokeWidth="2"/>
      <rect x="10" y="8" width="28" height="5" rx="2" fill={active ? 'white' : '#f59e0b'} opacity={active ? '0.4' : '1'}/>
    </svg>
  );
}

const SUBJECTS: {
  name: Subject;
  color: string;
  active: string;
  Icon: React.ComponentType<{ active: boolean }>;
}[] = [
  { name: '국어', color: 'bg-white text-rose-500 border-rose-200 hover:bg-rose-50', active: 'bg-rose-500 text-white border-rose-500', Icon: IconKorean },
  { name: '영어', color: 'bg-white text-blue-500 border-blue-200 hover:bg-blue-50', active: 'bg-blue-500 text-white border-blue-500', Icon: IconEnglish },
  { name: '수학', color: 'bg-white text-violet-500 border-violet-200 hover:bg-violet-50', active: 'bg-violet-500 text-white border-violet-500', Icon: IconMath },
  { name: '과학', color: 'bg-white text-emerald-600 border-emerald-200 hover:bg-emerald-50', active: 'bg-emerald-500 text-white border-emerald-500', Icon: IconScience },
  { name: '역사', color: 'bg-white text-amber-600 border-amber-200 hover:bg-amber-50', active: 'bg-amber-500 text-white border-amber-500', Icon: IconHistory },
];

export default function SubjectSelector({ selected, onSelect }: Props) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-600 mb-3">📖 과목 선택</h2>
      <div className="flex flex-wrap gap-4 justify-center">
        {SUBJECTS.map((s) => {
          const isActive = selected === s.name;
          return (
            <button
              key={s.name}
              onClick={() => onSelect(s.name)}
              className={`subject-btn flex flex-col items-center gap-1 px-4 py-2 ${isActive ? s.active : s.color}`}
            >
              <s.Icon active={isActive} />
              <span className="text-xs font-bold">{s.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
