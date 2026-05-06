import { useState } from 'react';
import { useDashboard } from '../hooks/useDashboard';
import { MONTHS } from '../data/initialData';
import { ReliantLogo } from './ReliantLogo';
import { OverviewTab } from './tabs/OverviewTab';
import { AttendanceTab } from './tabs/AttendanceTab';
import { GuestsTab } from './tabs/GuestsTab';
import { DiscipleshipTab } from './tabs/DiscipleshipTab';
import { EngagementTab } from './tabs/EngagementTab';
import { GivingTab } from './tabs/GivingTab';
import { StrategicGrowthTab } from './tabs/StrategicGrowthTab';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'attendance', label: 'Attendance' },
  { id: 'guests', label: 'Guests' },
  { id: 'discipleship', label: 'Discipleship' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'giving', label: 'Giving' },
  { id: 'growth', label: 'Strategic Growth' },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const dashboard = useDashboard();
  const { currentMonth, setCurrentMonth, allData } = dashboard;

  return (
    <div className="min-h-screen bg-[#f4f7f8]" style={{ fontFamily: "'Barlow', sans-serif" }}>

      {/* HEADER */}
      <div className="bg-[#385E75] relative overflow-hidden">
        <div
          className="absolute bottom-0 left-0 right-0 h-1.5"
          style={{ background: 'linear-gradient(90deg, #82AEB7, #c9a84c, #82AEB7)' }}
        />
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
          <ReliantLogo height={52} />
          <div className="text-right">
            <div
              className="text-[#82AEB7] text-[13px] font-semibold tracking-[3px] uppercase mb-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              Monthly Staff Dashboard
            </div>
            <div className="flex items-center gap-3 justify-end">
              <label className="text-[#b0c4cd] text-[11px] tracking-widest uppercase">Month</label>
              <select
                value={currentMonth}
                onChange={e => setCurrentMonth(e.target.value)}
                className="bg-white/10 border border-[#82AEB7]/40 text-white px-3 py-1.5 rounded text-sm outline-none cursor-pointer"
              >
                {MONTHS.map(m => (
                  <option key={m} value={m} className="bg-[#385E75]">{m} 2026</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* NAV TABS */}
      <div className="bg-[#1a2f3a] overflow-x-auto">
        <div className="max-w-7xl mx-auto px-8 flex">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3.5 text-[12px] font-bold tracking-[2px] uppercase whitespace-nowrap border-b-[3px] transition-all ${
                activeTab === tab.id
                  ? 'text-white border-[#82AEB7]'
                  : 'text-[#b0c4cd] border-transparent hover:text-[#b8d4da]'
              }`}
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-8 py-9 pb-16">
        {activeTab === 'overview' && <OverviewTab dashboard={dashboard} allData={allData} />}
        {activeTab === 'attendance' && <AttendanceTab dashboard={dashboard} />}
        {activeTab === 'guests' && <GuestsTab dashboard={dashboard} />}
        {activeTab === 'discipleship' && <DiscipleshipTab dashboard={dashboard} />}
        {activeTab === 'engagement' && <EngagementTab dashboard={dashboard} />}
        {activeTab === 'giving' && <GivingTab dashboard={dashboard} />}
        {activeTab === 'growth' && <StrategicGrowthTab dashboard={dashboard} />}
      </div>
    </div>
  );
}
