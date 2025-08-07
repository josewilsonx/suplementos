import React from 'react';
import Header from '../components/Header';
import Menu from '../components/Menu';
import Footer from '../components/Footer';
import Link from 'next/link';

const Home = () => {
  return (
    <div>
      <Header />
      <Menu />
      <main>
        <h2>Bem-vindo à nossa loja de suplementos!</h2>
        <p>Aqui você encontra os melhores produtos para turbinar seus resultados.</p>
      </main>
      <Footer />
    </div>
  );
};

export default Home;

