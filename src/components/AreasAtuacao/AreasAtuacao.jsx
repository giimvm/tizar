import "./AreasAtuacao.css";

function AreasAtuacao() {
  const areas = [
    {
      titulo: "Açougue & Carnes",
      descricao:
        "Gestão de rendimento de carcaça, controle de quebras, negociação direta com frigoríficos e padronização do balcão.",
      imagem: "/images/acougue.jpg",
    },
    {
      titulo: "Frios & Laticínios",
      descricao:
        "Controle rigoroso da cadeia de frio e validade curta (shelf-life), além de parcerias com cooperativas regionais.",
      imagem: "/images/frios.jpg",
    },
    {
      titulo: "Hortifrúti",
      descricao:
        "Cotações diretas na fonte produtora e CEASA, frescor visual impecável e redução de perdas pós-colheita.",
      imagem: "/images/hortifruti.jpg",
    },
    {
      titulo: "Adegas & Bebidas",
      descricao:
        "Curadoria de rótulos de alta margem, aumento do ticket médio e escala agressiva com grandes engarrafadoras.",
      imagem: "/images/adega.jpg",
    },
  ];

  return (
    <section className="areas-atuacao" id="areas-de-atuacao">
      <div className="areas-container">
        <header className="areas-header">
          <span className="section-tag">
            ● ESCOPO DE ATUAÇÃO
          </span>

          <h2 className="section-title">
            Escolha onde a Tizar pode
            <br />
            assumir sua carteira.
          </h2>

          <p className="section-description">
            Delegue departamentos pontuais ou múltiplas seções estratégicas do
            seu supermercado.
          </p>
        </header>

        <div className="areas-grid">
          {areas.map((area) => (
            <article className="area-card" key={area.titulo}>
              <div className="area-image-wrapper">
                <img
                  src={area.imagem}
                  alt={area.titulo}
                  className="area-image"
                />
              </div>

              <div className="area-content">
                <h3>{area.titulo}</h3>
                <p>{area.descricao}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AreasAtuacao;