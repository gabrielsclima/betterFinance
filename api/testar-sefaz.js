module.exports = async function (requisicao, resposta) {
  // Aceita somente requisições POST
  if (requisicao.method !== "POST") {
    return resposta.status(405).json({
      erro: "Método não permitido.",
    });
  }

  try {
    console.log("Iniciando consulta à PokeAPI");

    // Endereço da PokeAPI
    const url = "https://pokeapi.co/api/v2/pokemon/pikachu/";

    // Consulta a PokeAPI
    const consulta = await fetch(url);

    console.log("Resposta recebida da PokeAPI!");
    console.log("Status HTTP:", consulta.status);

    // Recebe os dados JSON
    const dados = await consulta.json();

    // Devolve algumas informações do Pokémon
    return resposta.status(200).json({
      mensagem: "Consulta realizada com sucesso!",
      statusHTTP: consulta.status,
      pokemon: dados.name,
      id: dados.id,
      altura: dados.height,
      peso: dados.weight,
      tipos: dados.types.map((tipo) => tipo.type.name),
    });
  } catch (erro) {
    console.error("Erro na consulta:", {
      nome: erro.name,
      mensagem: erro.message,
      causa: erro.cause?.message,
      codigo: erro.cause?.code,
    });

    return resposta.status(500).json({
      erro: "Não foi possível consultar a PokeAPI.",
      detalhe: erro.message,
      causa: erro.cause?.message || null,
      codigo: erro.cause?.code || null,
    });
  }
};
