exports.handler = async (event) => ({
  mensagem: `Olá, ${event.nome || "mundo"}!`,
  recebido: event
});
