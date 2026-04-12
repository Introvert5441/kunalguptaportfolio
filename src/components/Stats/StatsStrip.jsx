import React from 'react';
import { STATS } from '../../data/constants';
import './Stats.css';

import CountUp from '../CountUp/CountUp';

const StatsStrip = () => {
  return (
    <div className="stats-strip">
      {STATS.map((stat, i) => (
        <div key={i} className="stat">
          <div className="stat-num"><CountUp end={stat.num} /><span>{stat.suffix}</span></div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsStrip;
