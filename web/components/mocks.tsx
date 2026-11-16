// Illustrative product mock-ups, shared by the homepage cards and the case study covers.
// ponytail: CSS mocks stand in for real screenshots; swap for Sanity images once real project visuals exist.
import type { CSSProperties } from 'react';
import { Icon } from './Icon';

/** Gold redline that measures a real vertical gap, in px. */
export const Gap = ({ h }: { h: number }) => (
  <div className="rl-gap" style={{ '--h': `${h}px` } as CSSProperties}><span className="redline">{h}</span></div>
);

/** Spec-card padding marker: spans `h` px starting `t` px from the top. */
export const SpecPad = ({ h, t }: { h: number; t?: number }) => (
  <span className="spec-pad" style={{ '--h': `${h}px`, ...(t && { '--t': `${t}px` }) } as CSSProperties}>{h}</span>
);

export const PayrollMock = () => (
  <div className="mock payroll">
    <div className="pr-side">
      <div className="pr-logo">Payroll</div>
      <div className="pr-nav is-active">Overview</div><div className="pr-nav">People</div><div className="pr-nav">Pay runs</div><div className="pr-nav">Reports</div>
    </div>
    <div className="pr-main">
      <div className="pr-head"><div><div className="pr-title">October 2026</div><div className="pr-sub">Pay run closes 28 October</div></div><span className="pr-btn">Review run</span></div>
      <div className="pr-stats">
        <div><div className="pr-label">Employees</div><div className="pr-fig">124</div><div className="pr-delta">+6 vs September</div></div>
        <div><div className="pr-label">Gross pay</div><div className="pr-fig">$84,210</div><div className="pr-delta">+3.1% vs September</div></div>
        <div className="pr-stat-3"><div className="pr-label">Countries</div><div className="pr-fig">9</div><div className="pr-delta pr-flat">Same as September</div></div>
      </div>
      <Gap h={24} />
      <div className="pr-chart">
        <div className="pr-label">Gross pay, last six months</div>
        <svg viewBox="0 0 400 120" role="presentation">
          <g className="grid"><line x1="0" x2="400" y1="10" y2="10" /><line x1="0" x2="400" y1="43" y2="43" /><line x1="0" x2="400" y1="76" y2="76" /><line x1="0" x2="400" y1="110" y2="110" /></g>
          <polyline className="line" points="20,90 92,77.5 164,66.7 236,53.3 308,46.7 380,25" />
          <circle className="now" cx="380" cy="25" r="4" />
        </svg>
        <div className="pr-months"><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span></div>
      </div>
    </div>
  </div>
);

export const AiRow = ({ label, count }: { label: string; count: string }) => (
  <div className="ai-row"><span>{label}</span><span className="mono">{count}</span></div>
);

export const AiMock = () => (
  <div className="mock ai">
    <div className="ai-top"><span>Research synthesis</span><span className="mono">Workspace 4</span></div>
    <div className="ai-q">What should move forward this week?</div>
    <Gap h={16} />
    <AiRow label="Review research findings" count="12 notes" />
    <AiRow label="Map the next workflow" count="4 flows" />
    <AiRow label="Turn notes into decisions" count="7 notes" />
  </div>
);

export const MuProgress = () => (
  <><div className="mu-bar"><i /></div><div className="mu-times mono"><span>1:42</span><span>3:58</span></div></>
);

export const MusicMock = () => (
  <div className="mock music">
    <div className="record"><i /></div>
    <div className="mu-info">
      <div className="mu-label">Now playing</div>
      <div className="mu-title">Monsoon, side A</div>
      <div className="mu-artist">The Lowland Hours</div>
      <Gap h={20} />
      <MuProgress />
      <span className="mu-play"><Icon name="pause" /></span>
    </div>
  </div>
);

export const PhRow = ({ label, count }: { label: string; count: number }) => (
  <div className="ph-row"><span>{label}</span><span className="mono">{count}</span></div>
);

export const PhoneMock = () => (
  <div className="mock phone">
    <div className="ph-screen">
      <div className="ph-status mono"><span>9:41</span><span>100%</span></div>
      <div className="ph-title">Today</div>
      <div className="ph-focus"><div className="ph-k">Focus block</div><div className="ph-v">Make room</div><div className="ph-t mono">2:00–4:00 pm</div></div>
      <Gap h={12} />
      <PhRow label="Saved ideas" count={14} />
      <PhRow label="Recently viewed" count={6} />
      <PhRow label="Notes" count={23} />
    </div>
  </div>
);

export type IllustrationKey = 'payroll' | 'ai' | 'music' | 'phone';

export const ILLUSTRATIONS: Record<IllustrationKey, () => React.JSX.Element> = {
  payroll: PayrollMock,
  ai: AiMock,
  music: MusicMock,
  phone: PhoneMock,
};

/** Close-up spec card for the "Key decisions" block, one per illustration. */
export const DETAILS: Record<IllustrationKey, React.JSX.Element> = {
  payroll: (
    <div className="spec-card spec-light">
      <div className="pr-label">Gross pay</div><div className="pr-fig">$84,210</div><div className="pr-delta">+3.1% vs September</div>
      <SpecPad h={12} />
    </div>
  ),
  ai: (
    <div className="spec-card spec-dark">
      <AiRow label="Review research findings" count="12 notes" />
      <SpecPad h={12} />
    </div>
  ),
  music: (
    <div className="spec-card spec-paper">
      <MuProgress />
      <SpecPad h={24} />
    </div>
  ),
  phone: (
    <div className="spec-card spec-paper spec-wide">
      <PhRow label="Saved ideas" count={14} />
      <PhRow label="Recently viewed" count={6} />
      <SpecPad t={8} h={44} />
    </div>
  ),
};
