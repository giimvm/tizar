import "./ComoFunciona.css";

function ComoFunciona() {
  const etapas = [
    {
      dia: "SEG",
      titulo: "Inteligência e Auditoria",
      tag: "VARREDURA",
      descricao:
        "Varredura analítica de vendas, cálculo de quebras e rupturas, e checagem de preços dos concorrentes regionais.",
      tema: "mint",
    },
    {
      dia: "TER",
      titulo: "Mapeamento de Oportunidades",
      tag: "TOP 15",
      descricao:
        "Identificação do Top 15 fornecedores estratégicos para bonificação, renegociação de custos e combate à inflação de itens-chave.",
      tema: "yellow",
    },
    {
      dia: "QUA",
      titulo: "Compras Estratégicas",
      tag: "EXECUÇÃO",
      descricao:
        "Emissão de pedidos calculados pela equipe Tizar, garantindo prazos adequados, fluxo de caixa e abastecimento sem estoque ocioso.",
      tema: "pink",
    },
    {
      dia: "QUI",
      titulo: "Pricing & Ações Comerciais",
      tag: "TABLÓIDE",
      descricao:
        "Alinhamento do mark-up por categoria, desenho do tabloide promocional e táticas de aumento de margem para o fim de semana.",
      tema: "orange",
    },
    {
      dia: "SEX",
      titulo: "Fechamento & Prestação de Contas",
      tag: "DIRETORIA",
      descricao:
        "Relatório executivo para a diretoria com métricas transparentes de margem obtida, economia consolidada e próximas metas.",
      tema: "featured",
    },
  ];

  return (
    <section className="como-funciona" id="como-funciona" aria-labelledby="como-funciona-title">
      <div className="como-funciona-panel">
        <header className="como-funciona-header">
          <span className="section-tag">
            <span className="section-tag-icon" aria-hidden="true">
              ★
            </span>
            CADÊNCIA OPERACIONAL
          </span>

          <h2 className="section-title" id="como-funciona-title">
            Toda semana onde está o
            <br />
            próximo ganho.
          </h2>

          <p className="section-description">
            Rotina estruturada de segunda a sexta para blindar a rentabilidade
            do seu supermercado.
          </p>
        </header>

        <div className="cards">
          {etapas.map((etapa) => (
            <article
              className={`card card--${etapa.tema}`}
              key={etapa.dia}
            >
              <div className="card-day">
                <span>DIA</span>
                <span>{etapa.dia}</span>
              </div>

              <div className="card-content">
                <div className="card-header">
                  <h3>{etapa.titulo}</h3>
                  <span className="tag">{etapa.tag}</span>
                </div>

                <div className="card-body">
                  <p>{etapa.descricao}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ComoFunciona;