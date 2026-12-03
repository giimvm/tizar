// Este arquivo cuida de "entregar" os dados do formulário.
//
// Por enquanto o envio é uma SIMULAÇÃO: não existe servidor, então nada
// sai do navegador. A função espera um pouco, como se estivesse enviando,
// e devolve sucesso.
//
// A vantagem de deixar isso separado é que o formulário (Contato.jsx)
// não precisa saber como o envio é feito. No dia em que o projeto tiver
// um destino de verdade (e-mail, API, WhatsApp...), só este arquivo muda.
export async function enviarContato(dados) {
  // Espera 0,8 segundo para dar para ver o botão "Enviando...".
  await new Promise((resolve) => setTimeout(resolve, 800))

  // Mostra os dados no console do navegador (F12) só para conferência.
  console.log('Contato (simulação de envio):', dados)

  return { ok: true }
}
