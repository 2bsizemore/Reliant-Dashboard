import { useState, useEffect, useCallback } from 'react';
import { MONTHS, MonthData, emptyMonth, PRELOADED_DATA } from '../data/initialData';

const STORAGE_KEY = 'reliant_dashboard_v2';

function buildInitialData(): Record<string, MonthData> {
  const base: Record<string, MonthData> = {};
  MONTHS.forEach(m => { base[m] = emptyMonth(); });

  // Merge preloaded — preloaded giving always wins
  Object.entries(PRELOADED_DATA).forEach(([m, preloaded]) => {
    base[m] = { ...base[m], ...preloaded };
  });

  // Merge localStorage but let preloaded giving data win
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed: Record<string, MonthData> = JSON.parse(saved);
      Object.entries(parsed).forEach(([m, savedMonth]) => {
        const preloadedGiving = PRELOADED_DATA[m]?.giving;
        base[m] = { ...base[m], ...savedMonth };
        if (preloadedGiving && preloadedGiving.total > 0) {
          base[m].giving = preloadedGiving;
        }
      });
    }
  } catch {}

  return base;
}

export function useDashboard() {
  const [allData, setAllData] = useState<Record<string, MonthData>>(buildInitialData);
  const [currentMonth, setCurrentMonth] = useState('January');

  const monthData = allData[currentMonth] ?? emptyMonth();

  const updateMonth = useCallback((updater: (prev: MonthData) => MonthData) => {
    setAllData(prev => ({
      ...prev,
      [currentMonth]: updater(prev[currentMonth] ?? emptyMonth())
    }));
  }, [currentMonth]);

  // Auto-save to localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(allData)); } catch {}
    }, 1000);
    return () => clearTimeout(timer);
  }, [allData]);

  // Computed averages
  const avgAttendance = (() => {
    const validWeeks = monthData.weeks.filter(w => (w.adults + w.kids) > 0);
    if (!validWeeks.length) return { adults: 0, kids: 0, youth: 0, total: 0 };
    const adults = Math.round(validWeeks.reduce((s, w) => s + w.adults, 0) / validWeeks.length);
    const kids = Math.round(validWeeks.reduce((s, w) => s + w.kids, 0) / validWeeks.length);
    const youth = Math.round(validWeeks.reduce((s, w) => s + w.youth, 0) / validWeeks.length);
    return { adults, kids, youth, total: adults + kids };
  })();

  const groupPct = monthData.attenders
    ? Math.round((monthData.enrolled / monthData.attenders) * 100) : 0;

  const discTotal = monthData.pc + monthData.otherDisc;
  const discPct = monthData.attenders
    ? Math.round((discTotal / monthData.attenders) * 100) : 0;

  const guestReturnRate = monthData.firstGuests
    ? Math.round((monthData.secondGuests / monthData.firstGuests) * 100) : 0;

  // YTD giving
  const ytdMonths = MONTHS.filter(m => allData[m]?.giving?.total > 0);
  const ytdTotal = ytdMonths.reduce((s, m) => s + (allData[m]?.giving?.total ?? 0), 0);
  const ytdDonors = ytdMonths.reduce((s, m) => s + (allData[m]?.giving?.donors ?? 0), 0);
  const ytdAvg = ytdMonths.length ? ytdTotal / ytdMonths.length : 0;

  const fmt = (n: number) =>
    '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return {
    allData, currentMonth, setCurrentMonth,
    monthData, updateMonth,
    avgAttendance, groupPct, discTotal, discPct, guestReturnRate,
    ytdTotal, ytdDonors, ytdAvg, ytdMonths,
    fmt,
  };
}
