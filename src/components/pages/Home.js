import React from 'react';
import '../../App.css';
import Projects from '../Projects';
import Welcome from '../Welcome';
import Contact from '../Contact'
import Footer from '../Footer';

function Home() {
  return (
    <main className="home-layout">
      <Welcome />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}

export default Home;
