async function editarProduto(id) {
    try {
      const resp = await fetch(`${apiURL}/${id}`);
      if (!resp.ok) {
        alert("Erro ao carregar produto.");
        return;
      }
      const produto = await resp.json();
      abrirFormulario(produto);
    } catch (err) {
      alert("⚠️ Erro inesperado: " + err.message);
    }
  }
  