import React from 'react';
import { TICKER_ITEMS } from '../../data/constants';
import './Ticker.css';

const Ticker = () => {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map((item, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-sep"></span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Ticker;