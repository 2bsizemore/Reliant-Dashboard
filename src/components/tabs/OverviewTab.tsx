import { MONTHS, MonthData } from '../../data/initialData';
import { StatCard, Panel, ProgressBar, FieldTextarea } from '../UI';

interface Props {
  dashboard: any;
  allData: Record<string, MonthData>;
}

export function OverviewTab({ dashboard, allData }: Props) {
  const {
    monthData, currentMonth, updateMonth,
    avgAttendance, groupPct, discTotal, discPct, guestReturnRate,
    ytdTotal, ytdDonors, ytdAvg, ytdMonths, fmt
  } = dashboard;

  const d = monthData;
  const thisMonthGiving = d.giving?.total ?? 0;
  const pcPct = d.attenders ? Math.round((d.pc / d.attenders) * 100) : 0;
  const maxGiving = Math.max(...MONTHS.map(m => allData[m]?.giving?.total ?? 0), 1);

  const frameworkCards = [
    { label: 'Attract', value: d.firstGuests || '—', sub: 'New Guests', color: '#82AEB7' },
    { label: 'Gather', value: avgAttendance.total || '—', sub: 'Avg Attendance', color: '#385E75' },
    { label: 'Assimilate', value: d.enrolled || '—', sub: 'In Groups', color: '#4caf82' },
    { label: 'Grow', value: discTotal || '—', sub: 'In Discipleship', color: '#c9a84c' },
    { label: 'Multiply', value: (d.salvations + d.baptisms) || '—', sub: 'Salvations + Baptisms', color: '#e08a52' },
  ];

  return (
    <div>
      <div className="flex items-baseline gap-4 mb-7">
        <div className="font-black text-[26px] uppercase tracking-tight text-[#385E75]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
          Monthly Snapshot
        </div>
        <div className="text-sm text-[#6b8a96] tracking-wide">{currentMonth} 2026</div>
      </div>

      {/* Framework row */}
      <div className="grid grid-cols-5 gap-3 mb-8">
        {frameworkCards.map(card => (
          <div key={card.label} className="rounded-lg p-4 text-center relative overflow-hidden bg-white shadow-sm" style={{ borderTop: `4px solid ${card.color}` }}>
            <div className="text-[11px] font-bold tracking-[2px] uppercase text-[#6b8a96] mb-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{card.label}</div>
            <div className="font-black text-[34px] leading-none text-[#1a2f3a]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{card.value}</div>
            <div className="text-[11px] text-[#6b8a96] mt-1">{card.sub}</div>
          </div>
        ))}
      </div>

      {/* Key stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard label="Total Membership" value={d.members || '—'} sub="Current members & attenders" />
        <StatCard label="Weekend Attendance" value={avgAttendance.total || '—'} sub="Avg total (adults + kids)" accent="teal" />
        <StatCard label="Group Participation" value={groupPct ? `${groupPct}%` : '—'} sub="% of adults in groups" accent="green" />
        <StatCard label="Salvations" value={d.salvations || '—'} sub="This month" accent="gold" />
        <StatCard label="Baptisms" value={d.baptisms || '—'} sub="This month" accent="orange" />
        <StatCard label="Total Engagement" value={d.totalEngage || '—'} sub="Monthly touchpoints" accent="teal" />
      </div>

      {/* Health indicators */}
      <Panel title="Health Indicators" badge="Formation Focus">
        <ProgressBar label="Adults in Small Groups" value={`${groupPct}% (${d.enrolled} of ${d.attenders})`} pct={groupPct} />
        <ProgressBar label="Adults in Discipleship" value={`${discPct}% (${discTotal} adults)`} pct={discPct} />
        <ProgressBar label="Guest Return Rate (1st → 2nd)" value={`${guestReturnRate}% (${d.secondGuests} of ${d.firstGuests})`} pct={guestReturnRate} />
        <ProgressBar label="Potter's Clay Participants" value={`${d.pc} participants`} pct={pcPct} />
      </Panel>

      {/* YTD Giving */}
      <Panel title="Year-to-Date Giving" badge="2026 Running Total">
        <div className="grid grid-cols-4 gap-4 mb-6">
          <StatCard label="YTD Total" value={fmt(ytdTotal)} sub="All months to date" />
          <StatCard label="Monthly Average" value={fmt(ytdAvg)} sub="Avg per month" accent="teal" />
          <StatCard label="This Month" value={fmt(thisMonthGiving)} sub={currentMonth} accent="green" />
          <StatCard label="YTD Donors" value={ytdDonors} sub="Unique givers (sum)" accent="gold" />
        </div>
        <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-3">Monthly Giving Trend</div>
        <div className="flex items-end gap-2 h-24">
          {MONTHS.map(m => {
            const amount = allData[m]?.giving?.total ?? 0;
            const heightPct = amount ? Math.max(Math.round((amount / maxGiving) * 100), 4) : 4;
            const isActive = m === currentMonth;
            return (
              <div key={m} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t transition-all"
                  style={{
                    height: `${heightPct}%`,
                    background: amount > 0 ? (isActive ? '#385E75' : '#82AEB7') : '#e8eef1',
                    minHeight: 4
                  }}
                  title={amount > 0 ? `${m}: ${fmt(amount)}` : m}
                />
              </div>
            );
          })}
        </div>
        <div className="flex gap-2 mt-1.5">
          {MONTHS.map(m => (
            <div key={m} className={`flex-1 text-center text-[10px] ${m === currentMonth ? 'font-bold text-[#385E75]' : 'text-[#6b8a96]'}`}>
              {m.substring(0, 3)}
            </div>
          ))}
        </div>
      </Panel>

      {/* Pastoral Notes */}
      <Panel title="Pastoral Notes" badge="Staff Only">
        <FieldTextarea
          value={d.ovNotes}
          onChange={e => updateMonth(prev => ({ ...prev, ovNotes: e.target.value }))}
          placeholder="Monthly observations, answered prayer, key decisions, areas of concern…"
          rows={4}
        />
      </Panel>
    </div>
  );
}
