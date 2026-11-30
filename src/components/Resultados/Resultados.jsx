import './Resultados.css';

const metricas = [
  {
    id: 1,
    label: 'FATURAMENTO',
    valor: 'R$ 2.4M',
    forte: '+18.4%',
    detalhe: 'vs mês ant.',
    indicador: 'verde',
  },
  {
    id: 2,
    label: 'MARGEM',
    valor: '24.5%',
    forte: 'Margem protegida',
    detalhe: '',
    indicador: 'escuro',
  },
  {
    id: 3,
    label: 'MARGEM CONTRIB.',
    valor: '18.2%',
    forte: '+3.1 p.p. líquido',
    detalhe: '',
    indicador: 'verde',
  },
  {
    id: 4,
    label: 'GIRO',
    valor: '8.2×',
    forte: '',
    detalhe: 'Velocidade de caixa',
    indicador: 'verde',
  },
  {
    id: 5,
    label: 'RUPTURA',
    valor: '3.5%',
    forte: 'Setor opera em 8.5%',
    detalhe: '',
    indicador: 'vermelho',
  },
  {
    id: 6,
    label: 'CAPITAL',
    valor: 'R$ 850k',
    forte: '',
    detalhe: 'Caixa livre otimizado',
    indicador: 'verde',
  },
  {
    id: 7,
    label: 'ESTOQUE',
    valor: 'R$ 210k',
    forte: '-34% parado',
    detalhe: '',
    indicador: 'escuro',
  },
  {
    id: 8,
    label: 'TICKET',
    valor: 'R$ 52.8',
    forte: '',
    detalhe: 'Mix assertivo de cesta',
    indicador: 'verde',
  },
  {
    id: 9,
    label: 'CONV. PROMO.',
    valor: '12.5%',
    forte: 'Conversão efetiva',
    detalhe: '',
    indicador: 'amarelo',
  },
  {
    id: 10,
    label: 'RESULTADO',
    valor: 'R$ 85k',
    forte: 'Lucro líquido auditado',
    detalhe: '',
    indicador: 'check',
    destaque: true,
  },
];

const indicadorClass = {
  verde: 'resultados__indicador--verde',
  escuro: 'resultados__indicador--escuro',
  vermelho: 'resultados__indicador--vermelho',
  amarelo: 'resultados__indicador--amarelo',
};

const IconSparkle = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12 2l2.2 7.3L22 12l-7.8 2.7L12 22l-2.2-7.3L2 12l7.8-2.7L12 2z" />
  </svg>
);

const IconCheckCircle = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12 3l2 1.6 2.5-.2 1 2.3 2.2 1.2-.4 2.5L20.5 12l-1.2 2.1.4 2.5-2.2 1.2-1 2.3-2.5-.2L12 21l-2-1.6-2.5.2-1-2.3-2.2-1.2.4-2.5L3.5 12l1.2-2.1-.4-2.5 2.2-1.2 1-2.3 2.5.2L12 3z" />
    <path d="M8.8 12.2l2.2 2.2 4.2-4.4" />
  </svg>
);

const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const IconWhatsapp = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M3 21l1.65-4.8A8.5 8.5 0 1 1 8 19.4L3 21z" />
    <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.4-2-1.1-1 .8c-1-.4-1.9-1.3-2.3-2.3l.8-1-1.1-2L9 8.5z" />
  </svg>
);

const IconArrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);

function Resultados() {
  return (
    <section className="resultados" id="resultados">
      <div className="resultados__container">

        {/* Header */}
        <div className="resultados__header">
          <span className="resultados__badge">
            <span className="resultados__badge-icon"><IconSparkle /></span>
            MÉTRICAS
          </span>
          <h2 className="resultados__titulo">
            Não medimos apenas economia.
            <br />
            Medimos <span className="resultados__titulo-destaque">resultado</span>.
          </h2>
          <p className="resultados__subtitulo">
            Acompanhamento transparente dos índices reais que movem o ponteiro do
            <br />
            seu supermercado. Menos vaidade, mais margem na conta.
          </p>
        </div>

        {/* Grid de Métricas */}
        <div className="resultados__grid">
          {metricas.map((m) => (
            <div
              key={m.id}
              className={`resultados__card ${m.destaque ? 'resultados__card--destaque' : ''}`}
            >
              <div className="resultados__card-top">
                <span className="resultados__card-label">{m.label}</span>
                {m.indicador === 'check' ? (
                  <span className="resultados__card-check"><IconCheckCircle /></span>
                ) : (
                  <span className={`resultados__indicador ${indicadorClass[m.indicador]}`} />
                )}
              </div>
              <span className="resultados__card-valor">{m.valor}</span>
              <span className="resultados__card-detalhe">
                {m.forte && <strong>{m.forte}</strong>}
                {m.forte && m.detalhe ? ' ' : ''}
                {m.detalhe}
              </span>
            </div>
          ))}
        </div>

        {/* Nota */}
        <div className="resultados__nota-wrap">
          <span className="resultados__nota">
            <span className="resultados__nota-icon"><IconCheck /></span>
            Crescimento saudável &gt; crescimento artificial.
          </span>
        </div>

        {/* CTA */}
        <div className="resultados__cta">
          <span className="resultados__cta-badge">DIAGNÓSTICO SOB MEDIDA</span>
          <h3 className="resultados__cta-titulo">
            Pronto para medir resultado na sua operação?
          </h3>
          <p className="resultados__cta-subtitulo">
            Agende um diagnóstico com nossos especialistas sem compromisso e conheça a
            metodologia aplicada ao seu faturamento.
          </p>
          <a href="#contato" className="resultados__cta-btn">
            <span className="resultados__cta-btn-icon"><IconWhatsapp /></span>
            Falar com a Tizar
            <span className="resultados__cta-btn-seta"><IconArrow /></span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Resultados;