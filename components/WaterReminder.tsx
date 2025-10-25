
import React, { useState, useEffect } from 'react';

const REMINDER_INTERVAL = 3600 * 1000; // 1 hour

const WaterReminder: React.FC = () => {
  const [showReminder, setShowReminder] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setShowReminder(true);
      new Notification("Stay Hydrated!", { body: "Time for a water break." });
    }, REMINDER_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  if (!showReminder) return null;

  return (
    <div className="fixed bottom-5 right-5 w-80 bg-blue-500 text-white p-4 rounded-lg shadow-2xl animate-bounce z-50">
      <div className="flex items-start">
        <div className="text-3xl mr-3">💧</div>
        <div>
          <h3 className="font-bold">Stay Hydrated!</h3>
          <p className="text-sm">Time for a water break. Keep your mind sharp!</p>
        </div>
        <button onClick={() => setShowReminder(false)} className="ml-auto text-xl font-bold">&times;</button>
      </div>
    </div>
  );
};

export default WaterReminder;
