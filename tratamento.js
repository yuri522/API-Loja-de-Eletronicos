try {
    let resp;
    if (id) {
      resp = await fetch(`${apiURL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(produto)
      });
    } else {
      resp = await fetch(apiURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(produto)
      });
    }
  
    if (!resp.ok) {
      const erro = await resp.json();
      alert("Erro: " + (erro.msg || resp.statusText));
      return;
    }
  
    alert("✅ Produto salvo com sucesso!");
    fecharFormulario();
    carregarProdutos();
  
  } catch (err) {
    alert("⚠️ Erro inesperado: " + err.message);
  }
  