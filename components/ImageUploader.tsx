'use client';

import { useRef, useState, DragEvent, ChangeEvent } from 'react';

interface Props {
  onImageSelect: (file: File, preview: string) => void;
  preview: string | null;
}

export default function ImageUploader({ onImageSelect, preview }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => onImageSelect(file, e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-600 mb-3">📷 문제 사진 업로드</h2>
      <div
        className={`relative rounded-xl border-2 border-dashed transition-all cursor-pointer
          ${dragging ? 'border-sky-400 bg-sky-100' : 'border-sky-300 bg-sky-50 hover:border-sky-400 hover:bg-sky-100'}
        `}
        style={{ minHeight: 180 }}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        {preview ? (
          <div className="p-3">
            <img
              src={preview}
              alt="업로드된 문제"
              className="max-h-64 mx-auto rounded-lg object-contain"
            />
            <p className="text-center text-sm text-gray-400 mt-2">클릭해서 다른 사진으로 변경</p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 gap-2 text-gray-400">
            <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="font-medium text-gray-500 text-sm">사진을 드래그하거나 클릭해서 업로드</p>
            <p className="text-xs text-gray-400">JPG, PNG, WEBP 지원</p>
          </div>
        )}
      </div>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onChange} />
    </div>
  );
}
