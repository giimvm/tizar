// Seção "Modelo Comercial": explica como a Tizar cobra, em 3 etapas.
// O fundo é verde escuro e o card do meio fica em destaque.

import './ModeloComercial.css'

// Os dados dos 3 cards ficam aqui, separados do HTML.
// Para mudar um texto, basta editar esta lista.
//   - rotulo: o texto pequeno do topo do card (ex: "01 • BASE")
//   - cor: cor do rótulo e da bolinha (só os cards 1 e 3 usam)
//   - destaque: true no card do meio, que ganha o visual verde com a etiqueta POPULAR
const etapas = [
  {
    id: 'base',
    rotulo: '01 • BASE',
    titulo: 'Taxa Operacional',
    texto:
      'Cobre a dedicação da equipe especializada e o acesso à tecnologia proprietária de inteligência comercial.',
    cor: 'neon',
  },
  {
    id: 'crescimento',
    rotulo: '02 • CRESCIMENTO',
    titulo: 'Ganho Incremental',
    texto:
      'Comissão vinculada ao lucro real e ao crescimento gerado na categoria operada em relação ao histórico.',
    destaque: true,
  },
  {
    id: 'sucesso',
    rotulo: '03 • SUCESSO',
    titulo: 'Margem Garantida',
    texto:
      'Parcela vinculada ao atingimento das metas acordadas de margem bruta e giro de estoque estipuladas em contrato.',
    cor: 'amarelo',
  },
]

function ModeloComercial() {
  return (
    // O id "modelo" é o destino do link "Modelo" no rodapé.
    <section className="modelo" id="modelo">
      {/* Círculo decorativo no canto. É só enfeite, por isso aria-hidden. */}
      <span className="modelo__circulo" aria-hidden="true" />

      <div className="modelo__container">
        <span className="modelo__selo">ALINHAMENTO DE INTERESSES</span>

        <h2 className="modelo__titulo">
          Alinhamos nossa
          <br />
          remuneração ao resultado<span className="modelo__ponto">.</span>
        </h2>

        <p className="modelo__subtitulo">
          Sem custos ocultos. Nós só prosperamos quando o seu supermercado
          aumenta a margem líquida.
        </p>

        {/* Um card para cada item da lista "etapas" lá em cima. */}
        <div className="modelo__cards">
          {etapas.map((etapa) => (
            <article
              key={etapa.id}
              // Se for o card em destaque, adiciona a classe extra
              // que muda a cor de fundo e o tamanho.
              className={`modelo-card ${etapa.destaque ? 'modelo-card--destaque' : ''}`}
            >
              <header className="modelo-card__topo">
                <span
                  className={`modelo-card__rotulo ${
                    etapa.cor ? `modelo-card__rotulo--${etapa.cor}` : ''
                  }`}
                >
                  {/* A bolinha só aparece nos cards que têm cor definida. */}
                  {etapa.cor && <i className="modelo-card__ponto" />}
                  {etapa.rotulo}
                </span>

                {/* A etiqueta POPULAR só aparece no card em destaque. */}
                {etapa.destaque && (
                  <span className="modelo-card__popular">★ POPULAR</span>
                )}
              </header>

              <h3 className="modelo-card__titulo">{etapa.titulo}</h3>
              <p className="modelo-card__texto">{etapa.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ModeloComercial
