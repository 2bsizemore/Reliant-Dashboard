import React from 'react';

// ── STAT CARD ──────────────────────────────────────────────────
interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  accent?: 'navy' | 'teal' | 'green' | 'gold' | 'orange';
}
export function StatCard({ label, value, sub, accent = 'navy' }: StatCardProps) {
  const border = {
    navy: 'border-t-[#385E75]', teal: 'border-t-[#82AEB7]',
    green: 'border-t-[#4caf82]', gold: 'border-t-[#c9a84c]', orange: 'border-t-[#e08a52]'
  }[accent];
  return (
    <div className={`bg-white rounded-lg p-5 border-t-4 ${border} shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all`}>
      <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-2">{label}</div>
      <div className="font-black text-[38px] leading-none text-[#1a2f3a] font-condensed">{value}</div>
      {sub && <div className="text-xs text-[#6b8a96] mt-1.5">{sub}</div>}
    </div>
  );
}

// ── PANEL ──────────────────────────────────────────────────────
interface PanelProps {
  title: string;
  badge?: string;
  children: React.ReactNode;
  className?: string;
}
export function Panel({ title, badge, children, className = '' }: PanelProps) {
  return (
    <div className={`bg-white rounded-lg shadow-sm overflow-hidden mb-5 ${className}`}>
      <div className="bg-[#385E75] px-5 py-3.5 flex items-center justify-between">
        <div className="font-bold text-[13px] tracking-[2px] uppercase text-white font-condensed">{title}</div>
        {badge && <div className="text-[11px] text-[#b8d4da] tracking-wide">{badge}</div>}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

// ── PROGRESS BAR ───────────────────────────────────────────────
interface ProgressBarProps {
  label: string;
  value: string;
  pct: number;
}
export function ProgressBar({ label, value, pct }: ProgressBarProps) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-xs text-[#6b8a96] font-medium mb-1.5">
        <span>{label}</span><span>{value}</span>
      </div>
      <div className="h-2 bg-[#e8eef1] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${Math.min(pct, 100)}%`, background: 'linear-gradient(90deg, #385E75, #82AEB7)' }}
        />
      </div>
    </div>
  );
}

// ── INPUT GROUP ────────────────────────────────────────────────
interface InputGroupProps {
  label: string;
  children: React.ReactNode;
}
export function InputGroup({ label, children }: InputGroupProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96]">{label}</label>
      {children}
    </div>
  );
}

// ── FIELD INPUT ────────────────────────────────────────────────
interface FieldInputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export function FieldInput(props: FieldInputProps) {
  return (
    <input
      {...props}
      className="border-[1.5px] border-[#e8eef1] rounded-md px-3 py-2 text-[15px] text-[#1a2f3a] bg-[#f4f7f8] outline-none focus:border-[#82AEB7] focus:bg-white transition-colors w-full"
    />
  );
}

// ── TEXTAREA ───────────────────────────────────────────────────
interface FieldTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}
export function FieldTextarea(props: FieldTextareaProps) {
  return (
    <textarea
      {...props}
      className="border-[1.5px] border-[#e8eef1] rounded-md px-3 py-2.5 text-sm text-[#1a2f3a] bg-[#f4f7f8] outline-none focus:border-[#82AEB7] focus:bg-white transition-colors w-full resize-y min-h-[80px]"
    />
  );
}

// ── SECTION HEADER ─────────────────────────────────────────────
interface SectionHeaderProps { title: string; sub?: string; }
export function SectionHeader({ title, sub }: SectionHeaderProps) {
  return (
    <div className="flex items-baseline gap-4 mb-7">
      <div className="font-black text-[26px] uppercase tracking-tight text-[#385E75] font-condensed">{title}</div>
      {sub && <div className="text-sm text-[#6b8a96] tracking-wide">{sub}</div>}
    </div>
  );
}

// ── DIVIDER ────────────────────────────────────────────────────
export function Divider() {
  return <hr className="border-none border-t border-[#e8eef1] my-4" />;
}

// ── BTN ROW ────────────────────────────────────────────────────
interface SaveButtonProps { onSave: () => void; saved: boolean; }
export function SaveButton({ onSave, saved }: SaveButtonProps) {
  return (
    <div className="flex items-center gap-3 mt-7">
      <button
        onClick={onSave}
        className="px-7 py-2.5 bg-[#385E75] text-white font-bold text-[13px] tracking-widest uppercase rounded-md hover:bg-[#1a2f3a] transition-colors font-condensed"
      >
        Save Month
      </button>
      {saved && <span className="text-sm font-semibold text-[#4caf82]">Saved ✓</span>}
    </div>
  );
}
