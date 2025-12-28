import './App.css';
import React from 'react';
import Header from './components/header';
import Landing from './components/Landing';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans text-gray-900">
      <Header />
      <main>
        <Landing />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
