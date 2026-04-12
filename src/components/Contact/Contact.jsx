import React from 'react';
import { CONTACT_CHANNELS } from '../../data/constants';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact">
      <div className="sec-label"><span className="n">04</span> Connect With Me</div>
      <h2 className="sec-title reveal">Let's<span className="red"> Create</span></h2>
      <div className="contact-channels reveal rd1">
        {CONTACT_CHANNELS.map((channel, i) => (
          <a key={i} href={channel.href} className="channel-link">
            <span className="channel-name">{channel.name}</span>
            <span className="channel-handle">{channel.handle}</span>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Contact;
