import { useState } from 'react';
import { Panel, SectionHeader, StatCard, ProgressBar, InputGroup, FieldInput, FieldTextarea, Divider, SaveButton } from '../UI';
import { Guest } from '../../data/initialData';

// ── GUESTS TAB ─────────────────────────────────────────────────
export function GuestsTab({ dashboard }: { dashboard: any }) {
  const { monthData, updateMonth } = dashboard;
  const [saved, setSaved] = useState(false);
  const d = monthData;
  const guests: Guest[] = d.guests || [];

  const firstCount = guests.filter(g => g.v1).length;
  const secondCount = guests.filter(g => g.v2).length;
  const thirdCount = guests.filter(g => g.v3).length;

  const addGuest = () => updateMonth(prev => ({
    ...prev,
    guests: [...(prev.guests || []), { name:'',v1:false,v2:false,v3:false,forge:false,pc:false,rd:false,sg:false,st:false,mem:false }]
  }));

  const updateGuest = (idx: number, field: keyof Guest, val: any) => {
    updateMonth(prev => {
      const gs = [...(prev.guests || [])];
      gs[idx] = { ...gs[idx], [field]: val };
      return { ...prev, guests: gs };
    });
  };

  const COLS: { key: keyof Guest; label: string }[] = [
    {key:'v1',label:'1st'},{key:'v2',label:'2nd'},{key:'v3',label:'3rd'},
    {key:'forge',label:'Forge/W2W'},{key:'pc',label:"Potter's Clay"},
    {key:'rd',label:'Rel. Disc.'},{key:'sg',label:'Small Group'},
    {key:'st',label:'Serve Team'},{key:'mem',label:'Membership'},
  ];

  return (
    <div>
      <SectionHeader title="Guest Tracking" sub="Attract → Assimilate Journey" />
      <div className="grid grid-cols-4 gap-4 mb-6">
        <StatCard label="Plan My Visit" value={d.pmv || 0} />
        <StatCard label="1st Time Families" value={firstCount} accent="teal" />
        <StatCard label="2nd Time Families" value={secondCount} accent="green" />
        <StatCard label="3rd Time Families" value={thirdCount} accent="gold" />
      </div>

      <Panel title="Guest Assimilation Log" badge="Track each guest family's journey">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left text-[11px] font-bold tracking-widest uppercase text-[#6b8a96] pb-2 px-2 border-b-2 border-[#e8eef1]">#</th>
                <th className="text-left text-[11px] font-bold tracking-widest uppercase text-[#6b8a96] pb-2 px-2 border-b-2 border-[#e8eef1]">Guest / Family</th>
                {COLS.map(c => (
                  <th key={c.key} className="text-center text-[11px] font-bold tracking-widest uppercase text-[#6b8a96] pb-2 px-2 border-b-2 border-[#e8eef1] whitespace-nowrap">{c.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guests.map((g, i) => (
                <tr key={i} className="border-b border-[#e8eef1] hover:bg-[#f4f7f8]">
                  <td className="px-2 py-2 text-[12px] font-semibold text-[#6b8a96]">{i + 1}</td>
                  <td className="px-2 py-1.5">
                    <input
                      type="text"
                      value={g.name || ''}
                      placeholder="Guest name / family…"
                      onChange={e => updateGuest(i, 'name', e.target.value)}
                      className="w-44 border-[1.5px] border-transparent rounded px-2 py-1.5 text-sm bg-[#f4f7f8] outline-none focus:border-[#82AEB7] focus:bg-white transition-colors"
                    />
                  </td>
                  {COLS.map(c => (
                    <td key={c.key} className="px-2 py-2 text-center">
                      <input
                        type="checkbox"
                        checked={!!g[c.key]}
                        onChange={e => updateGuest(i, c.key, e.target.checked)}
                        className="w-4 h-4 cursor-pointer accent-[#82AEB7]"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <button
            onClick={addGuest}
            className="mt-3 border-[1.5px] border-dashed border-[#b0c4cd] rounded px-4 py-2 text-sm text-[#6b8a96] hover:border-[#82AEB7] hover:text-[#82AEB7] hover:bg-[#f4f7f8] transition-all"
          >
            + Add Guest
          </button>
        </div>
      </Panel>
      <SaveButton onSave={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }} saved={saved} />
    </div>
  );
}

// ── DISCIPLESHIP TAB ───────────────────────────────────────────
export function DiscipleshipTab({ dashboard }: { dashboard: any }) {
  const { monthData, updateMonth, discTotal, discPct } = dashboard;
  const [saved, setSaved] = useState(false);
  const d = monthData;

  return (
    <div>
      <SectionHeader title="Discipleship Path" sub="Formation Metrics" />
      <div className="grid grid-cols-2 gap-5">
        <Panel title="Discipleship Classes">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <InputGroup label="Potter's Clay">
              <FieldInput type="number" value={d.pc || ''} placeholder="0"
                onChange={e => updateMonth((p: any) => ({ ...p, pc: parseInt(e.target.value) || 0 }))} />
            </InputGroup>
            <InputGroup label="Other Classes">
              <FieldInput type="number" value={d.otherDisc || ''} placeholder="0"
                onChange={e => updateMonth((p: any) => ({ ...p, otherDisc: parseInt(e.target.value) || 0 }))} />
            </InputGroup>
          </div>
          <Divider />
          <div className="mb-3">
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-1">Total in Discipleship</div>
            <div className="font-black text-[32px] text-[#385E75]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{discTotal}</div>
          </div>
          <Divider />
          <div>
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-1">% of Adult Attenders</div>
            <div className="font-black text-[32px] text-[#82AEB7]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              {d.attenders ? `${discPct}%` : '—'}
            </div>
          </div>
        </Panel>

        <Panel title="Evangelism">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <InputGroup label="Salvations">
              <FieldInput type="number" value={d.salvations || ''} placeholder="0"
                onChange={e => updateMonth((p: any) => ({ ...p, salvations: parseInt(e.target.value) || 0 }))} />
            </InputGroup>
            <InputGroup label="Baptisms">
              <FieldInput type="number" value={d.baptisms || ''} placeholder="0"
                onChange={e => updateMonth((p: any) => ({ ...p, baptisms: parseInt(e.target.value) || 0 }))} />
            </InputGroup>
          </div>
          <Divider />
          <InputGroup label="Leaders Developed / Deployed">
            <FieldInput type="number" value={d.leaders || ''} placeholder="0"
              onChange={e => updateMonth((p: any) => ({ ...p, leaders: parseInt(e.target.value) || 0 }))} />
          </InputGroup>
          <Divider />
          <InputGroup label="Notes">
            <FieldTextarea value={d.discNotes || ''} placeholder="Key discipleship wins, prayer needs…" rows={3}
              onChange={e => updateMonth((p: any) => ({ ...p, discNotes: e.target.value }))} />
          </InputGroup>
        </Panel>
      </div>
      <SaveButton onSave={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }} saved={saved} />
    </div>
  );
}

// ── ENGAGEMENT TAB ─────────────────────────────────────────────
export function EngagementTab({ dashboard }: { dashboard: any }) {
  const { monthData, updateMonth } = dashboard;
  const [saved, setSaved] = useState(false);
  const d = monthData;
  const groupPct = d.attenders ? Math.round((d.enrolled / d.attenders) * 100) : 0;

  return (
    <div>
      <SectionHeader title="Engagement & Groups" sub="Assimilation Health" />
      <div className="grid grid-cols-2 gap-5">
        <Panel title="Small Groups">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <InputGroup label="Adults Enrolled">
              <FieldInput type="number" value={d.enrolled || ''} placeholder="0"
                onChange={e => updateMonth((p: any) => ({ ...p, enrolled: parseInt(e.target.value) || 0 }))} />
            </InputGroup>
            <InputGroup label="Attended a Group">
              <FieldInput type="number" value={d.attended || ''} placeholder="0"
                onChange={e => updateMonth((p: any) => ({ ...p, attended: parseInt(e.target.value) || 0 }))} />
            </InputGroup>
          </div>
          <Divider />
          <div>
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-1">% of Adults Active in Groups</div>
            <div className="font-black text-[32px] text-[#82AEB7]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              {d.attenders ? `${groupPct}%` : '—'}
            </div>
          </div>
        </Panel>

        <Panel title="Total Monthly Engagement">
          <InputGroup label="Total Engagement Touchpoints">
            <FieldInput type="number" value={d.totalEngage || ''} placeholder="0"
              onChange={e => updateMonth((p: any) => ({ ...p, totalEngage: parseInt(e.target.value) || 0 }))} />
          </InputGroup>
          <Divider />
          <InputGroup label="Serve Team Participants">
            <FieldInput type="number" value={d.serve || ''} placeholder="0"
              onChange={e => updateMonth((p: any) => ({ ...p, serve: parseInt(e.target.value) || 0 }))} />
          </InputGroup>
          <Divider />
          <InputGroup label="Online / Streaming Engagement">
            <FieldInput type="number" value={d.online || ''} placeholder="0"
              onChange={e => updateMonth((p: any) => ({ ...p, online: parseInt(e.target.value) || 0 }))} />
          </InputGroup>
        </Panel>
      </div>

      <Panel title="Staff Notes & Next Steps">
        <FieldTextarea value={d.engNotes || ''} placeholder="What's working? What needs attention? Action items for next month…" rows={4}
          onChange={e => updateMonth((p: any) => ({ ...p, engNotes: e.target.value }))} />
      </Panel>
      <SaveButton onSave={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }} saved={saved} />
    </div>
  );
}

// ── GIVING TAB ─────────────────────────────────────────────────
export function GivingTab({ dashboard }: { dashboard: any }) {
  const { monthData, updateMonth, fmt } = dashboard;
  const [saved, setSaved] = useState(false);
  const d = monthData;
  const g = d.giving || {};
  const funds = g.funds || [];
  const fundTotal = funds.reduce((s: number, f: any) => s + (f.amount || 0), 0);
  const total = fundTotal > 0 ? fundTotal : (g.total || 0);
  const avgGift = g.transactions ? total / g.transactions : 0;

  const updateGiving = (field: string, val: any) => {
    updateMonth((p: any) => ({ ...p, giving: { ...p.giving, [field]: val } }));
  };

  const updateFund = (idx: number, field: string, val: any) => {
    updateMonth((p: any) => {
      const funds = [...(p.giving?.funds || [])];
      funds[idx] = { ...funds[idx], [field]: val };
      return { ...p, giving: { ...p.giving, funds } };
    });
  };

  const addFund = () => updateMonth((p: any) => ({
    ...p, giving: { ...p.giving, funds: [...(p.giving?.funds || []), { name: '', amount: 0 }] }
  }));

  const removeFund = (idx: number) => updateMonth((p: any) => {
    const funds = [...(p.giving?.funds || [])];
    funds.splice(idx, 1);
    return { ...p, giving: { ...p.giving, funds } };
  });

  return (
    <div>
      <SectionHeader title="Giving" sub="Stewardship & Generosity Metrics" />

      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard label="Total Donations" value={fmt(total)} sub="This month" />
        <StatCard label="Total Donors" value={g.donors || 0} sub="Unique givers" accent="teal" />
        <StatCard label="New Donors" value={g.newDonors || 0} sub="First-time givers" accent="green" />
        <StatCard label="Recurring Donors" value={g.recurring || 0} sub="Automated gifts" accent="gold" />
        <StatCard label="Total Transactions" value={g.transactions || 0} sub="This month" accent="orange" />
        <StatCard label="Avg Gift Size" value={fmt(avgGift)} sub="Per transaction" />
      </div>

      <div className="grid grid-cols-2 gap-5">
        <Panel title="Fund Breakdown" badge="By Designation">
          <div className="text-sm text-[#6b8a96] mb-3">Enter fund totals from Planning Center each month.</div>
          <Divider />
          <div className="space-y-2 mb-3">
            {funds.map((f: any, i: number) => (
              <div key={i} className="flex gap-2 items-center">
                <input type="text" value={f.name || ''} placeholder="Fund name…"
                  onChange={e => updateFund(i, 'name', e.target.value)}
                  className="flex-1 border-[1.5px] border-[#e8eef1] rounded px-2.5 py-2 text-sm bg-[#f4f7f8] outline-none focus:border-[#82AEB7] focus:bg-white transition-colors" />
                <input type="number" value={f.amount || ''} placeholder="0.00" step="0.01"
                  onChange={e => updateFund(i, 'amount', parseFloat(e.target.value) || 0)}
                  className="w-28 border-[1.5px] border-[#e8eef1] rounded px-2.5 py-2 text-sm bg-[#f4f7f8] outline-none focus:border-[#82AEB7] focus:bg-white transition-colors" />
                <button onClick={() => removeFund(i)} className="text-[#b0c4cd] hover:text-[#e05252] text-xl font-bold px-1 transition-colors">×</button>
              </div>
            ))}
          </div>
          <button onClick={addFund}
            className="border-[1.5px] border-dashed border-[#b0c4cd] rounded px-4 py-2 text-sm text-[#6b8a96] hover:border-[#82AEB7] hover:text-[#82AEB7] hover:bg-[#f4f7f8] transition-all">
            + Add Fund
          </button>
          {funds.length > 0 && fundTotal > 0 && (
            <>
              <Divider />
              <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-3">Allocation</div>
              {funds.map((f: any, i: number) => {
                const pct = fundTotal ? Math.round((f.amount / fundTotal) * 100) : 0;
                return <ProgressBar key={i} label={f.name || 'Fund'} value={`${fmt(f.amount)} · ${pct}%`} pct={pct} />;
              })}
            </>
          )}
        </Panel>

        <Panel title="Payment Methods" badge="Channel Breakdown">
          <div className="grid grid-cols-2 gap-3 mb-3">
            {[
              { label: 'ACH / Bank Transfer', field: 'ach' },
              { label: 'Card', field: 'card' },
              { label: 'Check', field: 'check' },
              { label: 'Cash', field: 'cash' },
            ].map(({ label, field }) => (
              <InputGroup key={field} label={label}>
                <FieldInput type="number" value={g[field] || ''} placeholder="0.00" step="0.01"
                  onChange={e => updateGiving(field, parseFloat(e.target.value) || 0)} />
              </InputGroup>
            ))}
          </div>
          <Divider />
          <InputGroup label="Online (Stripe)">
            <FieldInput type="number" value={g.onlineAmt || ''} placeholder="0.00" step="0.01"
              onChange={e => updateGiving('onlineAmt', parseFloat(e.target.value) || 0)} />
          </InputGroup>
          <Divider />
          <InputGroup label="Batched / In-Person">
            <FieldInput type="number" value={g.batched || ''} placeholder="0.00" step="0.01"
              onChange={e => updateGiving('batched', parseFloat(e.target.value) || 0)} />
          </InputGroup>
        </Panel>
      </div>

      <Panel title="Stewardship Notes">
        <FieldTextarea value={g.givingNotes || ''} placeholder="Giving trends, generosity wins, budget pacing, special campaigns…" rows={3}
          onChange={e => updateGiving('givingNotes', e.target.value)} />
      </Panel>
      <SaveButton onSave={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }} saved={saved} />
    </div>
  );
}

// ── STRATEGIC GROWTH TAB ───────────────────────────────────────
export function StrategicGrowthTab({ dashboard }: { dashboard: any }) {
  const { monthData, updateMonth, avgAttendance, fmt } = dashboard;
  const [saved, setSaved] = useState(false);
  const d = monthData;
  const sg = d.growth || {};
  const giving = d.giving?.total || 0;
  const budget = sg.budget || 0;
  const reserve = sg.reserve || 0;
  const outpostRaised = sg.outpostRaised || 0;
  const outpostGoal = sg.outpostGoal || 1;
  const attendPct = Math.min(Math.round((avgAttendance.total / 500) * 100), 100);
  const reservePct = Math.min(Math.round((reserve / 500000) * 100), 100);
  const outpostPct = sg.outpostGoal ? Math.min(Math.round((outpostRaised / outpostGoal) * 100), 100) : 0;
  const diff = giving - budget;
  const attenders = d.attenders || avgAttendance.total || 1;
  const gpa = attenders ? giving / attenders : 0;
  const monthsRes = budget ? (reserve / budget).toFixed(1) : '—';
  const conversion = d.firstGuests ? Math.round((d.thirdGuests / d.firstGuests) * 100) : 0;
  const servePct = d.members ? Math.round(((d.serve || 0) / d.members) * 100) : 0;
  const totalLeaders = (sg.leadersDev||0) + (sg.leadersReady||0) + (sg.leadersActive||0);
  const leadersNeeded = sg.leadersNeeded || 50;
  const leaderPct = Math.min(Math.round((totalLeaders / leadersNeeded) * 100), 100);
  const yoyAttendDelta = sg.yoyAttend ? avgAttendance.total - sg.yoyAttend : null;
  const yoyGivingDelta = sg.yoyGiving ? giving - sg.yoyGiving : null;
  const yoyGroupsDelta = sg.yoyGroups ? d.enrolled - sg.yoyGroups : null;

  const upd = (field: string, val: any) => updateMonth((p: any) => ({ ...p, growth: { ...p.growth, [field]: val } }));

  const DeltaBadge = ({ delta, isAmt }: { delta: number | null; isAmt?: boolean }) => {
    if (delta === null) return <span className="text-[#6b8a96]">—</span>;
    const color = delta >= 0 ? 'text-[#4caf82]' : 'text-[#e05252]';
    return <span className={`font-black text-[26px] ${color}`} style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
      {delta >= 0 ? '+' : ''}{isAmt ? fmt(delta) : delta}
    </span>;
  };

  return (
    <div>
      <SectionHeader title="Strategic Growth" sub="Tracking toward 500 people · $500K reserve" />

      <Panel title="Vision Targets" badge="500 People · $500K Reserve">
        <ProgressBar label="Attendance toward 500" value={`${avgAttendance.total} of 500 (${attendPct}%)`} pct={attendPct} />
        <ProgressBar label="Reserve Fund toward $500,000" value={`${fmt(reserve)} of $500,000 (${reservePct}%)`} pct={reservePct} />
        <ProgressBar label="Outpost Building Fund toward goal" value={sg.outpostGoal ? `${fmt(outpostRaised)} of ${fmt(outpostGoal)} (${outpostPct}%)` : '—'} pct={outpostPct} />
        <Divider />
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Current Reserve Balance ($)', field: 'reserve' },
            { label: 'Outpost Fund Raised ($)', field: 'outpostRaised' },
            { label: 'Outpost Fund Goal ($)', field: 'outpostGoal' },
            { label: 'Monthly Budget ($)', field: 'budget' },
          ].map(({ label, field }) => (
            <InputGroup key={field} label={label}>
              <FieldInput type="number" value={(sg as any)[field] || ''} placeholder="0" step="100"
                onChange={e => upd(field, parseFloat(e.target.value) || 0)} />
            </InputGroup>
          ))}
        </div>
      </Panel>

      <div className="grid grid-cols-2 gap-5">
        <Panel title="Financial Health">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-1">Monthly Giving</div>
              <div className="font-black text-[24px] text-[#385E75]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{fmt(giving)}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-1">Monthly Budget</div>
              <div className="font-black text-[24px] text-[#82AEB7]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{budget ? fmt(budget) : '—'}</div>
            </div>
          </div>
          <Divider />
          <div className="mb-3">
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-1">Budget vs. Actual</div>
            <div className={`font-black text-[22px] ${budget ? (diff >= 0 ? 'text-[#4caf82]' : 'text-[#e05252]') : 'text-[#6b8a96]'}`} style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              {budget ? `${diff >= 0 ? '+' : ''}${fmt(diff)}` : '—'}
            </div>
          </div>
          <Divider />
          <div className="mb-3">
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-1">Giving Per Attender</div>
            <div className="font-black text-[22px] text-[#385E75]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{attenders ? fmt(gpa) : '—'}</div>
          </div>
          <Divider />
          <div>
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-1">Months of Reserve</div>
            <div className="font-black text-[22px] text-[#4caf82]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{budget ? `${monthsRes} months` : '—'}</div>
          </div>
        </Panel>

        <Panel title="Assimilation Conversion">
          <div className="mb-4">
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-1">Guest → Member Conversion Rate</div>
            <div className="font-black text-[28px] text-[#385E75]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{d.firstGuests ? `${conversion}%` : '—'}</div>
            <div className="text-xs text-[#6b8a96] mt-1">3rd-time guests vs. 1st-time guests this month</div>
          </div>
          <Divider />
          <InputGroup label="Avg Weeks to Group Connection">
            <FieldInput type="number" value={sg.weeksConnect || ''} placeholder="0"
              onChange={e => upd('weeksConnect', parseInt(e.target.value) || 0)} />
          </InputGroup>
          <Divider />
          <div className="mb-4">
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-1">Serve Team as % of Members</div>
            <div className="font-black text-[28px] text-[#82AEB7]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{d.members ? `${servePct}%` : '—'}</div>
          </div>
          <Divider />
          <InputGroup label="YTD Net New Disciples (Retained)">
            <FieldInput type="number" value={sg.netDisciples || ''} placeholder="0"
              onChange={e => upd('netDisciples', parseInt(e.target.value) || 0)} />
          </InputGroup>
        </Panel>
      </div>

      <Panel title="Leadership Pipeline" badge="People develop people">
        <div className="grid grid-cols-4 gap-3 mb-4">
          {[
            { label: 'In Development', field: 'leadersDev' },
            { label: 'Ready to Deploy', field: 'leadersReady' },
            { label: 'Active Leaders', field: 'leadersActive' },
            { label: 'Needed at 500', field: 'leadersNeeded' },
          ].map(({ label, field }) => (
            <InputGroup key={field} label={label}>
              <FieldInput type="number" value={(sg as any)[field] || ''} placeholder="0"
                onChange={e => upd(field, parseInt(e.target.value) || 0)} />
            </InputGroup>
          ))}
        </div>
        <ProgressBar label={`Leadership Pipeline toward ${leadersNeeded}-person need`}
          value={`${totalLeaders} of ${leadersNeeded} needed (${leaderPct}%)`} pct={leaderPct} />
      </Panel>

      <Panel title="Reliant West Campus" badge="Campus Health">
        <div className="grid grid-cols-4 gap-3 mb-4">
          {[
            { label: 'West Attendance', field: 'westAttend' },
            { label: 'West Groups', field: 'westGroups' },
            { label: 'West Giving', field: 'westGiving' },
            { label: 'West Leaders', field: 'westLeaders' },
          ].map(({ label, field }) => (
            <InputGroup key={field} label={label}>
              <FieldInput type="number" value={(sg as any)[field] || ''} placeholder="0"
                onChange={e => upd(field, parseInt(e.target.value) || 0)} />
            </InputGroup>
          ))}
        </div>
        <Divider />
        <InputGroup label="West Campus Notes">
          <FieldTextarea value={sg.westNotes || ''} placeholder="Campus health, wins, concerns…" rows={2}
            onChange={e => upd('westNotes', e.target.value)} />
        </InputGroup>
      </Panel>

      <Panel title="Year-over-Year Momentum" badge="Same month, prior year">
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: 'Attendance (Same Month 2025)', field: 'yoyAttend' },
            { label: 'Giving (Same Month 2025)', field: 'yoyGiving' },
            { label: 'Groups (Same Month 2025)', field: 'yoyGroups' },
          ].map(({ label, field }) => (
            <InputGroup key={field} label={label}>
              <FieldInput type="number" value={(sg as any)[field] || ''} placeholder="0"
                onChange={e => upd(field, parseFloat(e.target.value) || 0)} />
            </InputGroup>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4 border-t-4 border-t-[#385E75] shadow-sm">
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-2">Attendance Growth</div>
            <DeltaBadge delta={yoyAttendDelta} />
            <div className="text-xs text-[#6b8a96] mt-1">vs. same month last year</div>
          </div>
          <div className="bg-white rounded-lg p-4 border-t-4 border-t-[#82AEB7] shadow-sm">
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-2">Giving Growth</div>
            <DeltaBadge delta={yoyGivingDelta} isAmt />
            <div className="text-xs text-[#6b8a96] mt-1">vs. same month last year</div>
          </div>
          <div className="bg-white rounded-lg p-4 border-t-4 border-t-[#4caf82] shadow-sm">
            <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6b8a96] mb-2">Group Growth</div>
            <DeltaBadge delta={yoyGroupsDelta} />
            <div className="text-xs text-[#6b8a96] mt-1">vs. same month last year</div>
          </div>
        </div>
      </Panel>

      <Panel title="Strategic Notes & Next Steps">
        <FieldTextarea value={sg.notes || ''} rows={4}
          placeholder="What's the next bottleneck to growth? What system needs to be built? What leader needs to be developed? What's God saying about the direction?"
          onChange={e => upd('notes', e.target.value)} />
      </Panel>

      <SaveButton onSave={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }} saved={saved} />
    </div>
  );
}
