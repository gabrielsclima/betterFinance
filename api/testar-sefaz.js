module.exports = async function (requisicao, resposta) {
  // Aceita somente requisições POST
  if (requisicao.method !== "POST") {
    return resposta.status(405).json({
      erro: "Método não permitido.",
    });
  }

  // Recebe a chave da nota fiscal
  const chave = requisicao.body?.chave;

  // Valida se a chave possui 44 números
  if (!/^\d{44}$/.test(chave || "")) {
    return resposta.status(400).json({
      erro: "Chave NFC-e inválida.",
    });
  }

  try {
    // Monta o endereço oficial da SEFAZ-SP
    const url = new URL(
      "https://www.nfce.fazenda.sp.gov.br/NFCeConsultaPublica/Paginas/ConsultaQRCode.aspx",
    );

    url.searchParams.set("p", `${chave}|3|1`);

    // Consulta a SEFAZ
    const consulta = await fetch(url, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0",
        Accept:
          "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "pt-BR,pt;q=0.9",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });

    // Recebe o HTML
    const html = await consulta.text();

    // Verifica se a página contém a tabela de produtos
    const encontrouTabela = html.includes('id="tabResult"');

    // Conta as linhas de produtos
    const produtos = html.match(/<tr\b[^>]*id=["']Item\d+["']/gi) || [];

    // Verifica possíveis sinais da proteção TSPD
    const encontrouTSPD = /TSPD/i.test(html);

    // Devolve somente informações de diagnóstico
    return resposta.status(200).json({
      statusHTTP: consulta.status,
      tipoConteudo: consulta.headers.get("content-type"),
      tamanhoHTML: html.length,
      encontrouTabela,
      quantidadeProdutos: produtos.length,
      encontrouTSPD,
    });
  } catch (erro) {
    console.error("Erro na consulta:", {
      nome: erro.name,
      mensagem: erro.message,
      causa: erro.cause?.message,
      codigo: erro.cause?.code,
    });

    return resposta.status(500).json({
      erro: "Não foi possível consultar a SEFAZ.",
      detalhe: erro.message,
      causa: erro.cause?.message || null,
      codigo: erro.cause?.code || null,
    });
  }
};
