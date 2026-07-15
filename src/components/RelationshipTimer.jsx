import { useState, useEffect } from 'react';
import { HeartPulse } from 'lucide-react';
import { differenceInYears, differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';

export default function RelationshipTimer({ startDate }) {
  const [timeTogether, setTimeTogether] = useState({
    years: 0, days: 0, hours: 0, minutes: 0, seconds: 0
  });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      if (!startDate || startDate > now) return;

      let years = differenceInYears(now, startDate);
      let dateAfterYears = new Date(startDate);
      dateAfterYears.setFullYear(startDate.getFullYear() + years);

      let days = differenceInDays(now, dateAfterYears);
      let dateAfterDays = new Date(dateAfterYears);
      dateAfterDays.setDate(dateAfterYears.getDate() + days);

      let hours = differenceInHours(now, dateAfterDays);
      let dateAfterHours = new Date(dateAfterDays);
      dateAfterHours.setHours(dateAfterDays.getHours() + hours);

      let minutes = differenceInMinutes(now, dateAfterHours);
      let dateAfterMinutes = new Date(dateAfterHours);
      dateAfterMinutes.setMinutes(dateAfterHours.getMinutes() + minutes);

      let seconds = differenceInSeconds(now, dateAfterMinutes);

      setTimeTogether({ years, days, hours, minutes, seconds });
    };

    updateTimer();
    const timerId = setInterval(updateTimer, 1000);
    return () => clearInterval(timerId);
  }, [startDate]);

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-love-light text-center transform transition hover:scale-[1.02]">
      <div className="flex items-center justify-center gap-2 mb-6">
        <HeartPulse className="w-8 h-8 text-love animate-pulse" />
        <h2 className="text-2xl font-romantic text-love-dark">Together For</h2>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
        {[
          { label: 'Years', value: timeTogether.years },
          { label: 'Days', value: timeTogether.days },
          { label: 'Hours', value: timeTogether.hours },
          { label: 'Minutes', value: timeTogether.minutes },
          { label: 'Seconds', value: timeTogether.seconds }
        ].map(({ label, value }) => (
          <div key={label} className="flex flex-col items-center bg-love-light/30 rounded-xl p-3">
            <span className="text-3xl font-bold text-love">{value}</span>
            <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
