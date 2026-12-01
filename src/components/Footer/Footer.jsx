// Rodapé do site: logo, links de navegação, direitos autorais e contato.

import './Footer.css'

// Links do rodapé. O "href" com # leva a página até o elemento que tem
// aquele id. Por exemplo, "#contato" rola até a seção de contato.
// Os ids de "como-funciona", "verticais" e "diferenciais" precisam existir.
// nas seções feitas pelos outros integrantes para esses links funcionarem.
const links = [
  { label: 'Modelo', href: '#modelo' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Áreas de Atuação', href: '#areas-de-atuacao' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Contato', href: '#contato' },
]

function Footer() {
  // Pega o ano atual para o copyright não ficar desatualizado.
  const ano = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Linha de cima: marca à esquerda, links à direita */}
        <div className="footer__topo">
          <div className="footer__marca">
            {/* Logo: círculo verde com uma estrela dentro (desenhada em SVG) */}
            <span className="footer__logo" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="m12 2.8 2.7 5.9 6.4.7-4.8 4.3 1.4 6.3L12 16.8l-5.7 3.2 1.4-6.3L2.9 9.4l6.4-.7L12 2.8Z" />
              </svg>
            </span>
            <strong className="footer__nome">Tizar</strong>
            <span className="footer__slogan">
              Crescimento como Serviço para Varejo Alimentar
            </span>
          </div>

          {/* Um link para cada item da lista "links" lá em cima */}
          <nav className="footer__nav" aria-label="Rodapé">
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Linha fina que separa as duas partes do rodapé */}
        <hr className="footer__divisor" />

        {/* Linha de baixo: direitos autorais à esquerda, contato à direita */}
        <div className="footer__base">
          <small>© {ano} Tizar Tecnologia. Todos os direitos reservados.</small>
          <small className="footer__contato">
            <i className="footer__ponto" />
            contato@tizar.com.br • São Paulo - SP
          </small>
        </div>
      </div>
    </footer>
  )
}

export default Footer
