import React, { useState } from 'react';
import './Header.css';
import zapIcon from '../../assets/icons/zap logo.png';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header-container">
      <div className="header-inner">
        {/* Logo */}
        <a href="#inicio" className="header-logo" onClick={closeMenu}>
          <span className="logo-text">Tizar</span>
        </a>

        {/* Navegação Desktop e Mobile */}
        <nav className={`header-nav ${menuOpen ? 'open' : ''}`}>
          <ul>
            <li><a href="#nossa-solucao" onClick={closeMenu}>Nossa solução</a></li>
            <li><a href="#como-funciona" onClick={closeMenu}>Como funciona</a></li>
            <li><a href="#areas-de-atuacao" onClick={closeMenu}>Áreas de atuação</a></li>
            <li><a href="#diferenciais" onClick={closeMenu}>Diferenciais</a></li>
            <li><a href="#resultados" onClick={closeMenu}>Resultados</a></li>
          </ul>
          <div className="mobile-cta">
            <a href="#contato" className="btn-cta" onClick={closeMenu}>
              <img src={zapIcon} alt="" className="cta-icon" />
              <span>Falar com a Tizar</span>
            </a>
          </div>
        </nav>

        {/* Botão CTA Desktop */}
        <div className="header-cta">
          <a href="#contato" className="btn-cta">
            <img src={zapIcon} alt="" className="cta-icon" />
            <span>Falar com a Tizar</span>
          </a>
        </div>

        {/* Botão Hambúrguer (Mobile) */}
        <button
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;