import React, { useState, useEffect } from 'react';
import { differenceInDays, differenceInMonths, differenceInYears, parseISO } from 'date-fns';
import { Heart } from 'lucide-react';

const Counter = ({ startDate }) => {
  const [timeTogether, setTimeTogether] = useState({ years: 0, months: 0, days: 0 });

  useEffect(() => {
    if (!startDate) return;

    const calculateTime = () => {
      const start = parseISO(startDate);
      const now = new Date();

      const totalMonths = differenceInMonths(now, start);
      const years = Math.floor(totalMonths / 12);
      const months = totalMonths % 12;

      // Calculate remaining days
      const dateAfterMonths = new Date(start);
      dateAfterMonths.setMonth(start.getMonth() + totalMonths);
      const days = differenceInDays(now, dateAfterMonths);

      setTimeTogether({ years, months, days });
    };

    calculateTime();
    // Update every day at midnight
    const timer = setInterval(calculateTime, 1000 * 60 * 60 * 24);

    return () => clearInterval(timer);
  }, [startDate]);

  if (!startDate) return null;

  return (
    <div className="bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-3xl shadow-xl border border-white max-w-2xl mx-auto text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-love-300 via-love-500 to-love-300"></div>

      <div className="flex justify-center mb-4">
        <div className="bg-love-100 p-3 rounded-full">
          <Heart className="w-8 h-8 text-love-500 fill-love-500 animate-pulse" />
        </div>
      </div>

      <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-6">We've been together for</h2>

      <div className="grid grid-cols-3 gap-4 md:gap-8">
        <div className="flex flex-col items-center">
          <div className="text-4xl md:text-5xl font-bold text-love-600 font-sans tracking-tight mb-1">
            {timeTogether.years}
          </div>
          <div className="text-sm md:text-base text-gray-500 font-medium uppercase tracking-wider">Years</div>
        </div>

        <div className="flex flex-col items-center border-x border-love-100 px-4 md:px-8">
          <div className="text-4xl md:text-5xl font-bold text-love-600 font-sans tracking-tight mb-1">
            {timeTogether.months}
          </div>
          <div className="text-sm md:text-base text-gray-500 font-medium uppercase tracking-wider">Months</div>
        </div>

        <div className="flex flex-col items-center">
          <div className="text-4xl md:text-5xl font-bold text-love-600 font-sans tracking-tight mb-1">
            {timeTogether.days}
          </div>
          <div className="text-sm md:text-base text-gray-500 font-medium uppercase tracking-wider">Days</div>
        </div>
      </div>

      <p className="mt-8 text-love-400 font-cursive text-2xl">...and counting every beautiful moment.</p>
    </div>
  );
};

export default Counter;
