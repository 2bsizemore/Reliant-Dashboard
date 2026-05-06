import { useState } from 'react';
import { Panel, InputGroup, FieldInput, FieldTextarea, SectionHeader, Divider, SaveButton } from '../UI';

export function AttendanceTab({ dashboard }: { dashboard: any }) {
  const { monthData, currentMonth, updateMonth, avgAttendance } = dashboard;
  const [saved, setSaved] = useState(false);
  const d = monthData;

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const updateWeek = (idx: number, field: string, val: string) => {
    updateMonth(prev => {
      const weeks = [...prev.weeks];
      weeks[idx] = { ...weeks[idx], [field]: field === 'notes' ? val : (parseInt(val) || 0) };
      return { ...prev, weeks };
    });
  };

  return (
    <div>
      <SectionHeader title="Weekend Attendance" sub="Enter weekly counts below" />

      <Panel title="Weekly Attendance Log" badge={`${currentMonth} 2026`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                {['Week', 'Adults', 'Kids', 'Youth', 'Total', 'Notes'].map(h => (
                  <th key={h} className="text-left text-[11px] font-bold tracking-widest uppercase text-[#6b8a96] pb-2 px-2 border-b-2 border-[#e8eef1]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {d.weeks.map((w: any, i: number) => {
                const total = (w.adults || 0) + (w.kids || 0);
                return (
                  <tr key={i} className="border-b border-[#e8eef1]">
                    <td className="px-2 py-2.5 text-[12px] font-semibold text-[#6b8a96]">Week {i + 1}</td>
                    {(['adults', 'kids', 'youth'] as const).map(field => (
                      <td key={field} className="px-2 py-1.5">
                        <input
                          type="number"
                          value={w[field] || ''}
                          placeholder="0"
                          onChange={e => updateWeek(i, field, e.target.value)}
                          className="w-20 border-[1.5px] border-transparent rounded px-2 py-1.5 text-sm bg-[#f4f7f8] outline-none focus:border-[#82AEB7] focus:bg-white transition-colors"
                        />
                      </td>
                    ))}
                    <td className="px-2 py-2.5 font-black text-[18px] text-[#385E75]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                      {total || ''}
                    </td>
                    <td className="px-2 py-1.5">
                      <input
                        type="text"
                        value={w.notes || ''}
                        placeholder="notes…"
                        onChange={e => updateWeek(i, 'notes', e.target.value)}
                        className="w-36 border-[1.5px] border-transparent rounded px-2 py-1.5 text-sm bg-[#f4f7f8] outline-none focus:border-[#82AEB7] focus:bg-white transition-colors"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-[#385E75]">
                <td className="px-3 py-2.5 text-white font-bold text-sm" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>AVG</td>
                {[avgAttendance.adults, avgAttendance.kids, avgAttendance.youth, avgAttendance.total].map((v, i) => (
                  <td key={i} className="px-3 py-2.5 text-white font-black text-base" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{v || '—'}</td>
                ))}
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </Panel>

      <div className="grid grid-cols-2 gap-5">
        <Panel title="Membership">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <InputGroup label="Current Members">
              <FieldInput type="number" value={d.members || ''} placeholder="0"
                onChange={e => updateMonth(prev => ({ ...prev, members: parseInt(e.target.value) || 0 }))} />
            </InputGroup>
            <InputGroup label="Adults / Attenders">
              <FieldInput type="number" value={d.attenders || ''} placeholder="0"
                onChange={e => updateMonth(prev => ({ ...prev, attenders: parseInt(e.target.value) || 0 }))} />
            </InputGroup>
          </div>
          <Divider />
          <InputGroup label="New Members This Month">
            <FieldInput type="text" value={d.newMembers || ''} placeholder="Family names…"
              onChange={e => updateMonth(prev => ({ ...prev, newMembers: e.target.value }))} />
          </InputGroup>
        </Panel>

        <Panel title="School Calendar Notes">
          <FieldTextarea
            value={d.schoolNotes || ''}
            placeholder="School breaks, holidays, special events that affected attendance…"
            rows={5}
            onChange={e => updateMonth(prev => ({ ...prev, schoolNotes: e.target.value }))}
          />
        </Panel>
      </div>

      <SaveButton onSave={save} saved={saved} />
    </div>
  );
}
