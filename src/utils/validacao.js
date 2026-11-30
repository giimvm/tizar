// Funções que conferem se o que a pessoa digitou no formulário está certo.
//
// Todas funcionam do mesmo jeito: recebem um valor e devolvem um texto.
// Se o texto vier vazio (''), está tudo certo.
// Se vier preenchido, é a mensagem de erro que vamos mostrar na tela.

// Tira espaços do começo e do fim e junta espaços repetidos no meio.
// Exemplo: "  Maria   Silva " vira "Maria Silva".
export function limparTexto(valor) {
  return String(valor ?? '').trim().replace(/\s+/g, ' ')
  
}

// Deixa só os números de um texto.
// Exemplo: "(81) 99999-0000" vira "81999990000".
export function apenasDigitos(valor) {
  return String(valor ?? '').replace(/\D/g, '')
}

// Coloca a máscara do telefone enquanto a pessoa digita.
// Exemplo: "81999990000" vira "(81) 99999-0000".
// Limitamos a 11 dígitos, que é o tamanho de um celular com DDD.
export function formatarTelefone(valor) {
  const d = apenasDigitos(valor).slice(0, 11)

  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

// Regra simples para e-mail: algo + @ + algo + ponto + pelo menos 2 letras.
// Não pega todos os casos possíveis, mas barra os erros mais comuns.
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Confere UM campo. O primeiro parâmetro é o nome do campo
// ('nome', 'rede', 'telefone' ou 'email') e o segundo é o que foi digitado.
export function validarCampo(campo, valorBruto) {
  const valor = limparTexto(valorBruto)

  switch (campo) {
    case 'nome':
      if (!valor) return 'Informe seu nome.'
      if (valor.length < 3) return 'O nome precisa ter pelo menos 3 letras.'
      if (valor.length > 100) return 'O nome pode ter no máximo 100 caracteres.'
      if (/\d/.test(valor)) return 'O nome não pode conter números.'
      return ''

    case 'rede':
      // Aqui aceitamos números, porque a pessoa pode escrever
      // algo como "Rede Bom Preço / 12 lojas".
      if (!valor) return 'Informe o nome do supermercado ou da rede.'
      if (valor.length < 2) return 'Informe pelo menos 2 caracteres.'
      if (valor.length > 120) return 'Use no máximo 120 caracteres.'
      return ''

    case 'telefone': {
      // Para o telefone, o que importa são só os números.
      const d = apenasDigitos(valorBruto)
      if (!d) return 'Informe seu WhatsApp ou telefone.'
      if (d.length < 10 || d.length > 11) return 'Digite o DDD + número (10 ou 11 dígitos).'
      if (d[0] === '0') return 'O DDD não pode começar com 0.'
      // Celular tem 11 dígitos e o número começa com 9 depois do DDD.
      if (d.length === 11 && d[2] !== '9') return 'Celular com 11 dígitos deve começar com 9 depois do DDD.'
      return ''
    }

    case 'email':
      if (!valor) return 'Informe seu e-mail.'
      if (valor.length > 254) return 'E-mail muito longo.'
      if (!REGEX_EMAIL.test(valor)) return 'Digite um e-mail válido, ex: nome@empresa.com.br'
      return ''

    default:
      // Campo que não conhecemos: não validamos.
      return ''
  }
}

// Lista dos campos que precisam ser conferidos ao enviar o formulário.
const CAMPOS = ['nome', 'rede', 'telefone', 'email']

// Confere o formulário inteiro de uma vez.
// Devolve um objeto só com os campos que têm erro.
// Exemplo: { nome: 'Informe seu nome.', email: 'Informe seu e-mail.' }
// Se o objeto voltar vazio ({}), o formulário está válido.
export function validarFormulario(dados) {
  const erros = {}

  for (const campo of CAMPOS) {
    const erro = validarCampo(campo, dados[campo])
    if (erro) erros[campo] = erro
  }

  return erros
}