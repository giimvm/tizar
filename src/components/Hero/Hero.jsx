import React from 'react';
import './Hero.css';
import heroImg from '../../assets/images/PessoaComprando.jpeg';
import mascotIcon from '../../assets/icons/Ilustração Personagem Gestual Celebrando (Estilo Le Piantagioni IMAGE_2 & IMAGE_5).png';
import starIcon from '../../assets/icons/estrela vermelha.png';
import checkIcon from '../../assets/icons/verificado verde.png';

const Hero = () => {
  return (
    <section className="hero-container" id="inicio">
      {/* Coluna da Esquerda: Conteúdo de Texto */}
      <div className="hero-content">
        <div className="hero-tag">
          <img src={starIcon} alt="" className="tag-icon" />
          <span>CRESCIMENTO COMO SERVIÇO PARA VAREJO ALIMENTAR</span>
        </div>

        <h1 className="hero-title">
          Transformamos <br />
          <span className="highlight-orange">compras</span> em <br />
          crescimento.
        </h1>

        <p className="hero-subtitle">
          A Tizar assume carteiras estratégicas do seu supermercado e transforma compras, pricing, mix e estoque em resultado econômico real.
        </p>

        <div className="hero-actions">
          <a href="#contato" className="btn-primary">
            Quero conhecer a Tizar
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
          <a href="#como-funciona" className="btn-secondary">
            Como funciona
          </a>
        </div>

        <div className="hero-disclaimer">
          <img src={checkIcon} alt="" className="disclaimer-icon-img" />
          <span>Sem burocracia comercial • Integração em menos de 10 dias</span>
        </div>
      </div>

      {/* Coluna da Direita: Imagem e Badges Flutuantes */}
      <div className="hero-image-wrapper">
        {/* Mascote transparente flutuante no topo direito */}
        <img
          src={mascotIcon}
          alt="Mascote Tizar"
          className="floating-mascot"
        />

        {/* Container da Foto */}
        <div className="image-frame">
          <img
            src={heroImg}
            alt="Pessoa comprando no setor de hortifruti"
            className="hero-image-main"
          />
        </div>

        {/* Badge flutuante amarelo (Inferior Esquerdo) */}
        <div className="floating-badge yellow-badge">
          <div className="badge-icon-box">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#00e676" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
              <polyline points="17 6 23 6 23 12"></polyline>
            </svg>
          </div>
          <div className="badge-text">
            <strong>+24%</strong>
            <span>MARGEM BRUTA MÉDIA</span>
          </div>
        </div>

        {/* Badge flutuante rosa (Inferior Direito) */}
        <div className="floating-badge pink-badge">
          <img src={starIcon} alt="" className="pink-badge-icon" />
          <span>Foco Total em Resultado</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;