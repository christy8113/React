import React from 'react';
import img from '../assets/img.jpg'; // Put an image in /src/assets/

const Landing = () => {
  return (
    <section id="landing" className="text-center py-20 bg-gray-100">
      <img src={img} alt="img" className="mx-auto w-32 h-32 rounded-full mb-4 border-4 border-indigo-500" />
      <h2 className="text-3xl font-bold mb-2">Hi, I'm Christy Philip</h2>
      <p className="text-gray-700 max-w-xl mx-auto">Full Stack Developer | Passionate about creating beautiful and functional websites using React, Node.js, and Machine Learning tools.</p>
    </section>
  );
};

export default Landing;
