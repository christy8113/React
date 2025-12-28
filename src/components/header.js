import React from 'react';

const Header = () => {
  return (
    <header className="bg-gray-900 text-white py-4 px-8 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-xl font-bold">MyPortfolio</h1>
      <nav className="flex gap-6">
        <a href="#landing">Home</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
        <a href="https://github.com/christy8113" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="www.linkedin.com/in/christy-philip-29270626a" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </nav>
    </header>
  );
};

export default Header;

