const url =
  "https://www.nfce.fazenda.sp.gov.br/NFCeConsultaPublica/Paginas/ConsultaQRCode.aspx?p=35261247508411097303651070004804471349773883%7C3%7C1";

async function testar() {
  try {
    const resposta = await fetch(url);
    const html = await resposta.text();

    console.log("Status:", resposta.status);
    console.log("Tamanho:", html.length);
    console.log("Tabela:", html.includes('id="tabResult"'));
    console.log("TSPD:", html.includes("TSPD"));
  } catch (erro) {
    console.log("Erro:", erro);
    console.log("Causa:", erro.cause);
  }
}

testar();
console.log("ARQUIVO EXECUTADO!");
