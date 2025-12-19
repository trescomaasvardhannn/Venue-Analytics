import React from 'react';
import './StatsCard.css';

const StatsCard = ({ title, value, color, highlight }) => {
  return (
    <div className={`stats-card ${highlight ? 'highlight' : ''}`} style={{ borderTopColor: color }}>
      <div className="stats-card-content">
        <h3 className="stats-card-title">{title}</h3>
        <div className="stats-card-value" style={{ color: color }}>
          {value}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;

