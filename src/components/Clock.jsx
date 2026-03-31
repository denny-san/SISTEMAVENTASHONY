import React, { useState, useEffect } from 'react';
import { Clock as ClockIcon, Calendar } from 'lucide-react';

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <div className="flex items-center gap-4 text-text-muted font-medium bg-surface px-3 py-1.5 rounded-xl border border-border/50">
      <div className="flex items-center gap-1.5 border-r border-border pr-4">
        <Calendar size={14} className="text-primary" />
        <span className="text-xs">{formatDate(time)}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <ClockIcon size={14} className="text-primary" />
        <span className="text-xs font-mono">{formatTime(time)}</span>
      </div>
    </div>
  );
};

export default Clock;
