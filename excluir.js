async function excluirProduto(id) {
    if (confirm("Tem certeza que deseja excluir?")) {
      try {
        const resp = await fetch(`${apiURL}/${id}`, { method: "DELETE" });
  
        if (!resp.ok) {
          const erro = await resp.json();
          alert("Erro ao excluir: " + (erro.msg || resp.statusText));
          return;
        }
  
        alert("🗑️ Produto excluído com sucesso!");
        carregarProdutos();
  
      } catch (err) {
        alert("⚠️ Erro inesperado: " + err.message);
      }
    }
  }
  