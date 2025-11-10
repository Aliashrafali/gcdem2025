import React from 'react';
import { Head, Link } from "@inertiajs/react";
import './Marque.css';

const Marque = () => {
  const RowLinks = [
    { text: 'Home', url: '/' },
    { text: 'About', url: '/about' },
    { text: 'Services', url: '/services' },
    { text: 'Contact', url: '/contact' },
    { text: 'Login', url: '/login' },
    { text: 'Register', url: '/register' },
    { text: 'Dashboard', url: '/dashboard' },
    { text: 'Logout', url: '/logout'},
    { text: 'Home', url: '/' },
    { text: 'About', url: '/about' },
    { text: 'Services', url: '/services' },
    { text: 'Contact', url: '/contact' },
    { text: 'Login', url: '/login' },
    { text: 'Register', url: '/register' },
    { text: 'Dashboard', url: '/dashboard' },
    { text: 'Logout', url: '/logout'}
  ];



  return (
    <div className="marque-container">
      <div className="marque-row marquee-right">
        {RowLinks.map((link, index) => (
          <Link key={index} to={link.url} className="marque-link">
            {link.text}
          </Link>
        ))}
      </div>
      <div className="marque-row marquee-left">
        {RowLinks.map((link, index) => (
          <Link key={index} to={link.url} className="marque-link">
            {link.text}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Marque;
