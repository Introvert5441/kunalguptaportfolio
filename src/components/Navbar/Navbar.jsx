import React, { useState } from 'react';
import { NAV_LINKS } from '../../data/constants';
import './Navbar.css';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav>
      <div className="nav-logo">KG<span>.</span></div>
      <ul className="nav-links">
        {NAV_LINKS.map((link, index) => (
          <li key={index}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>

      <button className="nav-hamburger" onClick={() => setOpen(!open)}>
        <span className={open ? 'bar bar1 open' : 'bar bar1'}></span>
        <span className={open ? 'bar bar2 open' : 'bar bar2'}></span>
        <span className={open ? 'bar bar3 open' : 'bar bar3'}></span>
      </button>

      <div className={open ? 'nav-mobile-menu open' : 'nav-mobile-menu'}>
        {NAV_LINKS.map((link, index) => (
          <a key={index} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;