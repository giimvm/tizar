// Seção de contato: texto e dados de contato à esquerda,
// formulário à direita.
//
// O que este componente faz:
//   1. Guarda o que a pessoa digita em cada campo.
//   2. Confere os dados (validação) e mostra os erros na tela.
//   3. Chama a função de envio e avisa se deu certo ou errado.

import { useState } from 'react'
import './Contato.css'
import {
  validarCampo,
  validarFormulario,
  formatarTelefone,
} from '../../utils/validacao'
import { enviarContato } from '../../services/enviarContato'

// Dados que aparecem nos cards da coluna esquerda.
// Estes valores ainda são de exemplo: trocar pelos reais antes de publicar.
const DADOS_CONTATO = {
  email: 'contato@tizar.com.br',
  telefone: '(00) 0000-0000',
  local: 'São Paulo - SP • Brasil',
}

// Estado inicial do formulário: todos os campos vazios.
const estadoInicial = { nome: '', rede: '', telefone: '', email: '' }

/* ---------------- Ícones ----------------
   São desenhos em SVG, escritos direto no código para não
   depender de nenhuma biblioteca de ícones. */
function IconeEmail() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6.5L20.5 7" />
    </svg>
  )
}

function IconeTelefone() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.22 2.2Z" />
    </svg>
  )
}

function IconeLocal() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  )
}

function IconeCadeado() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  )
}

// Lista dos três cards de contato. Cada item diz qual texto, qual ícone
// e qual cor de fundo usar. Assim o HTML não precisa ser repetido 3 vezes.
const contatos = [
  { id: 'email', texto: DADOS_CONTATO.email, icone: <IconeEmail />, cor: 'forest' },
  { id: 'telefone', texto: DADOS_CONTATO.telefone, icone: <IconeTelefone />, cor: 'yellow' },
  { id: 'local', texto: DADOS_CONTATO.local, icone: <IconeLocal />, cor: 'orange' },
]

/* ---------------- Campo do formulário ----------------
   Componente pequeno que monta um campo completo: rótulo, caixa de
   digitação e mensagem de erro. Usamos ele 4 vezes, mudando só os dados
   (id, label, placeholder...), em vez de copiar o mesmo HTML 4 vezes.

   Os parâmetros id, label e erro são os que usamos aqui.
   O "...restoDasProps" recebe todo o resto (type, value, onChange...)
   e repassa direto para o <input>. */
function Campo({ id, label, erro, ...restoDasProps }) {
  return (
    <div className="contato-form__campo">
      <label htmlFor={id}>{label}</label>

      {/* aria-invalid e aria-describedby avisam leitores de tela
          que o campo tem erro e onde está a mensagem. */}
      <input
        id={id}
        name={id}
        aria-invalid={erro ? 'true' : 'false'}
        aria-describedby={erro ? `${id}-erro` : undefined}
        {...restoDasProps}
      />

      {/* A mensagem só aparece se existir um erro para este campo. */}
      {erro && (
        <span id={`${id}-erro`} className="contato-form__erro" role="alert">
          {erro}
        </span>
      )}
    </div>
  )
}

function Contato() {
  // useState guarda um valor que pode mudar. Quando o valor muda, o React
  // redesenha a tela sozinho. Cada linha cria o valor e a função que o altera.

  // O que a pessoa digitou em cada campo.
  const [form, setForm] = useState(estadoInicial)

  // Mensagens de erro de cada campo. Exemplo: { nome: 'Informe seu nome.' }
  const [erros, setErros] = useState({})

  // Em que ponto do envio estamos: 'parado', 'enviando', 'sucesso' ou 'erro'.
  const [status, setStatus] = useState('parado')

  // Mensagem de erro geral, usada quando o envio falha.
  const [mensagemErro, setMensagemErro] = useState('')

  // Roda a cada tecla digitada em qualquer campo.
  function handleChange(evento) {
    const { name, value } = evento.target

    // Só o telefone recebe máscara. Os outros ficam como foram digitados.
    const novoValor = name === 'telefone' ? formatarTelefone(value) : value

    // Atualiza só o campo que mudou e mantém os outros como estavam.
    setForm((atual) => ({ ...atual, [name]: novoValor }))

    // Apaga o erro deste campo, porque a pessoa já está corrigindo.
    setErros((atual) => ({ ...atual, [name]: '' }))

    // Se a pessoa voltou a digitar, some a mensagem de sucesso ou de erro.
    if (status !== 'enviando') setStatus('parado')
  }

  // Roda quando a pessoa sai de um campo (clica em outro lugar).
  // É o momento de conferir só aquele campo e mostrar o erro, se houver.
  function handleBlur(evento) {
    const { name, value } = evento.target

    // Se o campo está vazio, não reclamamos ao sair dele: a pessoa pode
    // só ter passado por ali. O aviso de campo obrigatório aparece apenas
    // quando ela clica em "Enviar mensagem" (função handleSubmit).
    if (!value.trim()) return

    setErros((atual) => ({ ...atual, [name]: validarCampo(name, value) }))
  }

  // Roda ao clicar em "Enviar mensagem".
  async function handleSubmit(evento) {
    // Impede o comportamento padrão do navegador, que seria recarregar a página.
    evento.preventDefault()

    // Se já está enviando, ignora cliques extras.
    if (status === 'enviando') return

    // Passo 1: conferir todos os campos.
    const novosErros = validarFormulario(form)

    if (Object.keys(novosErros).length > 0) {
      // Tem erro: mostra as mensagens e leva o cursor para o primeiro campo errado.
      setErros(novosErros)
      document.getElementById(Object.keys(novosErros)[0])?.focus()
      return
    }

    // Passo 2: enviar. Por enquanto é simulado (veja services/enviarContato.js).
    setStatus('enviando')
    setMensagemErro('')

    try {
      await enviarContato(form)

      // Deu certo: limpa o formulário e mostra a mensagem de sucesso.
      setForm(estadoInicial)
      setErros({})
      setStatus('sucesso')
    } catch {
      // Deu errado: mostra uma mensagem para a pessoa tentar de novo.
      setMensagemErro('Não foi possível enviar. Tente novamente em instantes.')
      setStatus('erro')
    }
  }

  // Roda ao clicar em "Limpar campos": volta tudo ao estado inicial.
  function limparCampos() {
    setForm(estadoInicial)
    setErros({})
    setStatus('parado')
    setMensagemErro('')
    document.getElementById("nome").focus()
  }

  // Atalho para deixar o código mais legível mais abaixo.
  const enviando = status === 'enviando'

  return (
    <section className="contato" id="contato">
      <div className="contato__container">
        {/* ---------- Coluna esquerda: textos e dados de contato ---------- */}
        <div className="contato__info">
          <span className="contato__selo">VAMOS CONVERSAR</span>
          <h2 className="contato__titulo">Fale com a Tizar.</h2>
          <p className="contato__texto">
            Converse com nossos especialistas e descubra quanto a sua rede pode
            economizar e lucrar a mais a partir do próximo mês.
          </p>

          {/* Os três cards são gerados a partir da lista "contatos" lá em cima.
              O "key" ajuda o React a identificar cada item da lista. */}
          <ul className="contato__lista">
            {contatos.map((item) => (
              <li key={item.id} className="contato-item">
                <span className={`contato-item__icone contato-item__icone--${item.cor}`}>
                  {item.icone}
                </span>
                <span className="contato-item__texto">{item.texto}</span>
              </li>
            ))}
          </ul>

          {/* Aviso de confidencialidade (caixa amarela) */}
          <div className="contato__nda">
            <strong className="contato__nda-titulo">
              <IconeCadeado /> Confidencialidade Assegurada
            </strong>
            <p>
              Suas informações comerciais e dados de faturamento são protegidos
              por sigilo estrito e Acordo de Confidencialidade (NDA).
            </p>
          </div>
        </div>

        {/* ---------- Formulário ----------
            O noValidate desliga as mensagens padrão do navegador,
            para aparecerem só as nossas, já no estilo do site. */}
        <form className="contato-form" onSubmit={handleSubmit} noValidate>
          <Campo
            id="nome"
            label="SEU NOME *"
            type="text"
            placeholder="Nome completo"
            autoComplete="name"
            maxLength={100}
            value={form.nome}
            onChange={handleChange}
            onBlur={handleBlur}
            erro={erros.nome}
          />

          <Campo
            id="rede"
            label="SUPERMERCADO OU REDE *"
            type="text"
            placeholder="Nome da sua rede / quantidade de lojas"
            autoComplete="organization"
            maxLength={120}
            value={form.rede}
            onChange={handleChange}
            onBlur={handleBlur}
            erro={erros.rede}
          />

          {/* Telefone e e-mail ficam lado a lado no desktop */}
          <div className="contato-form__linha">
            <Campo
              id="telefone"
              label="WHATSAPP / TELEFONE *"
              type="tel"
              inputMode="tel"
              placeholder="(00) 00000-0000"
              autoComplete="tel"
              value={form.telefone}
              onChange={handleChange}
              onBlur={handleBlur}
              erro={erros.telefone}
            />

            <Campo
              id="email"
              label="E-MAIL CORPORATIVO *"
              type="email"
              placeholder="email@supermercado.com.br"
              autoComplete="email"
              maxLength={254}
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              erro={erros.email}
            />
          </div>

          <div className="contato-form__acoes">
            {/* Enquanto envia, o botão fica desativado e muda o texto. */}
            <button type="submit" className="contato-form__enviar" disabled={enviando}>
              {enviando ? 'Enviando...' : 'Enviar mensagem'}
            </button>

            <button
              type="button"
              className="contato-form__limpar"
              onClick={limparCampos}
              disabled={enviando}
            >
              Limpar campos
            </button>
          </div>

          {/* Mensagem de sucesso: só aparece depois de enviar. */}
          {status === 'sucesso' && (
            <p className="contato-form__sucesso" role="status">
              Mensagem enviada! Nossa equipe entrará em contato em breve.
            </p>
          )}

          {/* Mensagem de erro geral: só aparece se o envio falhar. */}
          {status === 'erro' && (
            <p className="contato-form__erro-geral" role="alert">
              {mensagemErro}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contato