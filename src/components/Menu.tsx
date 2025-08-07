import React from 'react';
import Link from 'next/link';

const Menu = () => {
  return (
    <nav>
      <ul>
        <img src="icones/logo.png" className='logo' />
        <li><a href="/">Home</a></li>
        <Link href="produtos">Produtos</Link>
        <Link href='/sobre'>Sobre</Link>
        <li><a href="/contato">Contato</a></li>
      </ul>
    </nav>
  );
};

export default Menu;
