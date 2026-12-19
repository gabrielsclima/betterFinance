// Nome e versão do banco de dados
const nomeBancoDados = "MeuControle";
const versaoBancoDados = 1;

// Conexão com o banco de dados
let conexaoBancoDados = null;

// Abre o banco de dados
function abrirBancoDados() {
  // Verifica se já existe uma conexão aberta
  if (conexaoBancoDados) {
    return Promise.resolve(conexaoBancoDados);
  }

  return new Promise((resolve, reject) => {
    const requisicaoBancoDados = indexedDB.open(
      nomeBancoDados,
      versaoBancoDados,
    );

    // Cria as estruturas do banco de dados
    requisicaoBancoDados.onupgradeneeded = function (evento) {
      const bancoDados = evento.target.result;

      // Estrutura de compras
      if (!bancoDados.objectStoreNames.contains("compras")) {
        bancoDados.createObjectStore("compras", {
          keyPath: "id",
          autoIncrement: true,
        });
      }

      // Estrutura de itens
      if (!bancoDados.objectStoreNames.contains("itens")) {
        const armazenamentoItens = bancoDados.createObjectStore("itens", {
          keyPath: "id",
          autoIncrement: true,
        });

        armazenamentoItens.createIndex("compraId", "compraId", {
          unique: false,
        });
      }
    };

    // Banco de dados aberto com sucesso
    requisicaoBancoDados.onsuccess = function (evento) {
      conexaoBancoDados = evento.target.result;

      resolve(conexaoBancoDados);
    };

    // Erro ao abrir o banco de dados
    requisicaoBancoDados.onerror = function () {
      reject(requisicaoBancoDados.error);
    };
  });
}
