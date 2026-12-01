import React from 'react';
import './Hero.css';
import heroImg from '../../assets/images/PessoaComprando.jpeg';
import mascotIcon from '../../assets/icons/Ilustração Personagem Gestual Celebrando (Estilo Le Piantagioni IMAGE_2 & IMAGE_5).png';
import starIcon from '../../assets/icons/estrela vermelha.png';
import checkIcon from '../../assets/icons/verificado verde.png';

const Hero = () => {
  return (
    <>
      {/* PARTE 1: Abertura do Hero */}
      <section className="hero-container" id="inicio">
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

        <div className="hero-image-wrapper">
          <img
            src={mascotIcon}
            alt="Mascote Tizar"
            className="floating-mascot"
          />

          <div className="image-frame">
            <img
              src={heroImg}
              alt="Pessoa comprando no setor de hortifruti"
              className="hero-image-main"
            />
          </div>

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

          <div className="floating-badge pink-badge">
            <img src={starIcon} alt="" className="pink-badge-icon" />
            <span>Foco Total em Resultado</span>
          </div>
        </div>
      </section>

      {/* PARTE 2: Faixa de 4 Indicadores */}
      <section className="hero-metrics-strip">
        <div className="metrics-grid">
          <div className="metric-card metric-green-light">
            <strong>R$ 2.4M+</strong>
            <span>FATURAMENTO INCREMENTAL</span>
          </div>

          <div className="metric-card metric-pink-light">
            <strong>+24%</strong>
            <span>MARGEM BRUTA MÉDIA</span>
          </div>

          <div className="metric-card metric-yellow-light">
            <strong>8.2x</strong>
            <span>GIRO DE ESTOQUE</span>
          </div>

          <div className="metric-card metric-green-dark">
            <strong>31+</strong>
            <span>SUPERMERCADOS ATENDIDOS</span>
          </div>
        </div>
      </section>

      {/* PARTE 3: Arquitetura Integrada */}
      <section className="solution-section" id="nossa-solucao">
        <div className="solution-header">
          <span className="solution-pill-yellow">ARQUITETURA INTEGRADA</span>
          <h2 className="solution-title">
            Seu comprador não deveria <br />
            olhar <span className="highlight-orange">apenas para compras.</span>
          </h2>
          <p className="solution-subtitle">
            No modelo tradicional, o varejo é fragmentado. Cada departamento cuida de uma etapa e ninguém responde pelo resultado unificado.
          </p>
        </div>

        <div className="solution-box">
          <div className="solution-box-top">
            <span className="solution-pill-green">CONCEITO TIZAR</span>
            <h3 className="solution-box-title">
              Um Comprador, uma carteira, <span className="highlight-green">um P&amp;L.</span>
            </h3>
            <p className="solution-box-subtitle">
              A Tizar combina Compras + Estoque + Pricing + Margem em uma única cadência operacional.
            </p>
          </div>

          {/* Comparativo Lado a Lado */}
          <div className="comparison-grid">
            {/* Card Esquerdo: Comprador Tradicional */}
            <div className="comparison-card card-traditional">
              <div className="card-header-row">
                <h4>COMPRADOR TRADICIONAL</h4>
                <span className="card-icon-muted" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="6" y="3" width="12" height="18" rx="2"></rect>
                    <line x1="12" y1="7" x2="12" y2="17"></line>
                  </svg>
                </span>
              </div>

              <ul className="comparison-list">
                <li>
                  <span className="icon-circle-minus" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                      <line x1="6" y1="12" x2="18" y2="12"></line>
                    </svg>
                  </span>
                  <span>Foco restrito em tirar pedidos e repor prateleira</span>
                </li>
                <li>
                  <span className="icon-circle-minus" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                      <line x1="6" y1="12" x2="18" y2="12"></line>
                    </svg>
                  </span>
                  <span>Decisão desvinculada do pricing e da margem final</span>
                </li>
                <li>
                  <span className="icon-circle-minus" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                      <line x1="6" y1="12" x2="18" y2="12"></line>
                    </svg>
                  </span>
                  <span>Sem visão integral do giro e capital de giro imobilizado</span>
                </li>
              </ul>

              <div className="card-footer-muted">
                Resultado: Ruptura frequente e margens comprimidas
              </div>
            </div>

            {/* Card Direito: Comprador Tizar */}
            <div className="comparison-card card-tizar">
              <div className="card-corner-star" aria-hidden="true">
                <svg width="42" height="42" viewBox="0 0 48 48" fill="#ff3d00">
                  <polygon points="24,1 30,13 44,9 37,22 47,32 33,34 35,47 24,38 13,47 15,34 1,32 11,22 4,9 18,13" />
                </svg>
              </div>

              <div className="card-header-row">
                <h4>COMPRADOR TIZAR</h4>
                <span className="card-tag-green">CATEGORY CEO</span>
              </div>

              <ul className="comparison-list">
                <li>
                  <span className="icon-circle-check" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Gerencia o P&amp;L completo da categoria</span>
                </li>
                <li>
                  <span className="icon-circle-check" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Inteligência de dados aplicada semanalmente</span>
                </li>
                <li>
                  <span className="icon-circle-check" aria-hidden="true">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span>Compromisso estrito com ganho de margem e giro rápido</span>
                </li>
              </ul>

              <div className="card-footer-tizar">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                </svg>
                <span>Remuneração alinhada ao crescimento real</span>
              </div>
            </div>
          </div>

          {/* Dois Banners Inferiores */}
          <div className="solution-bottom-banners">
            <div className="bottom-banner banner-green">
              <div className="banner-number-circle dark-circle">01</div>
              <div className="banner-copy">
                <strong>REDUÇÃO DE CUSTOS</strong>
                <span>Negociação agressiva direto com a indústria</span>
              </div>
            </div>

            <div className="bottom-banner banner-pink">
              <div className="banner-number-circle orange-circle">02</div>
              <div className="banner-copy">
                <strong>MARGEM BLINDADA</strong>
                <span>Preço dinâmico sem afugentar a clientela</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;