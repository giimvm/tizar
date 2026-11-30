import './Diferenciais.css';

const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

// Lista de cards com os diferenciais competitivos
const diferenciais = [
  {
    id: 1,
    icon: (
      <svg {...svgProps}>
        <path d="M4 4h16l1 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0l1-5z" />
        <path d="M5 12v8h14v-8" />
        <path d="M10 20v-4h4v4" />
      </svg>
    ),
    iconBg: '#0a3d24',
    iconColor: '#4ade80',
    cardBase: '#ffffff',
    cardGlow: '#dcf8ee',
    borderColor: '#e6ebe8',
    titulo: 'Assumimos a carteira',
    descricao: 'A Tizar toca a carteira como se fosse dela. Compras, preço, estoque, mix, campanhas — tudo.',
  },
  {
    id: 2,
    icon: (
      <svg {...svgProps}>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 16v-3" />
        <path d="M12 16V8" />
        <path d="M16 16v-5" />
      </svg>
    ),
    iconBg: '#d97706',
    iconColor: '#ffffff',
    cardBase: '#fffcee',
    cardGlow: '#fff2a8',
    borderColor: '#f6e9b0',
    titulo: 'Dados próprios + sistema',
    descricao: 'Não dependemos do ERP do cliente. Nosso sistema de Inteligência lê, analisa e prescreve ações.',
  },
  {
    id: 3,
    icon: (
      <svg {...svgProps}>
        <circle cx="12" cy="8" r="2.5" />
        <path d="M7.5 19c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2" />
        <circle cx="5.5" cy="9.5" r="1.8" />
        <path d="M2.5 17c0-1.7 1.2-3 3-3" />
        <circle cx="18.5" cy="9.5" r="1.8" />
        <path d="M21.5 17c0-1.7-1.2-3-3-3" />
      </svg>
    ),
    iconBg: '#0f9488',
    iconColor: '#ffffff',
    cardBase: '#ffffff',
    cardGlow: '#dffaf5',
    borderColor: '#e6ebe8',
    titulo: 'Time completo dedicado',
    descricao: 'Comprador, Analista, Pricing, Marketing e Líder de Crescimento por carteira.',
  },
  {
    id: 4,
    icon: (
      <svg {...svgProps} strokeWidth={2}>
        <polyline points="3 17 9 11 13 15 21 7" />
        <polyline points="15 7 21 7 21 13" />
      </svg>
    ),
    iconBg: '#0f9d6e',
    iconColor: '#ffffff',
    cardBase: '#f3fbf7',
    cardGlow: '#d3f3e0',
    borderColor: '#cdeedb',
    titulo: 'Resultado incremental real',
    descricao: 'Medimos o que a Tizar trouxe vs. o que já existia. Não confundimos efeito sazonal com mérito.',
  },
  {
    id: 5,
    icon: (
      <svg {...svgProps}>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    iconBg: '#08261a',
    iconColor: '#4ade80',
    cardBase: '#ffffff',
    cardGlow: '#e8edf9',
    borderColor: '#e6e9ee',
    titulo: 'Zero risco contratual',
    descricao: 'Sem multa, sem fidelidade, sem taxa de implantação. Ajustamos ou saímos sem custo.',
  },
  {
    id: 6,
    icon: (
      <svg {...svgProps} strokeWidth={2}>
        <path d="m11 17 2 2a1 1 0 1 0 3-3" />
        <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
        <path d="m21 3 1 11h-2" />
        <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" />
        <path d="M3 4h8" />
      </svg>
    ),
    iconBg: '#00e676',
    iconColor: '#0a2a16',
    cardBase: '#f3fbf7',
    cardGlow: '#d3f5e0',
    borderColor: '#cdeedb',
    titulo: 'Só crescemos se você crescer',
    descricao: 'A remuneração é vinculada à margem de contribuição incremental atribuída.',
  },
];

function Diferenciais() {
  return (
    <section className="diferenciais" id="diferenciais">
      <div className="diferenciais__container">

        <div className="diferenciais__header">
          <h2 className="diferenciais__titulo">Por que a Tizar é diferente?</h2>
          <p className="diferenciais__subtitulo">
            Gestão ativa de ponta a ponta na sua cadeia com incentivos 100% alinhados
            <br />
            ao seu crescimento real.
          </p>
        </div>

        <div className="diferenciais__grid">
          {diferenciais.map((item) => (
            <div
              key={item.id}
              className="diferenciais__card"
              style={{
                background: `radial-gradient(circle 170px at 100% 0%, ${item.cardGlow} 0%, transparent 100%), ${item.cardBase}`,
                borderColor: item.borderColor,
              }}
            >
              <div
                className="diferenciais__card-icon"
                style={{ backgroundColor: item.iconBg, color: item.iconColor }}
              >
                {item.icon}
              </div>
              <h3 className="diferenciais__card-titulo">{item.titulo}</h3>
              <p className="diferenciais__card-descricao">{item.descricao}</p>
            </div>
          ))}
        </div>

        <div className="diferenciais__cta">
          <span className="diferenciais__cta-badge">
            <span className="diferenciais__cta-badge-dot" />
            PRÓXIMO PASSO
          </span>
          <h3 className="diferenciais__cta-titulo">
            Pronto para colocar a Tizar na sua operação?
          </h3>
          <p className="diferenciais__cta-subtitulo">
            Simulamos o potencial de ganho de margem para sua rede sem compromisso.
          </p>
          <div className="diferenciais__cta-botoes">
            <a href="#contato" className="diferenciais__btn diferenciais__btn--primario">
              Falar com a Tizar →
            </a>
            <a href="#como-funciona" className="diferenciais__btn diferenciais__btn--secundario">
              Conhecer o Modelo
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Diferenciais;