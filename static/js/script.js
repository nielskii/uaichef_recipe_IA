const btnSubmit = document.getElementById('btnSubmit');
    const input = document.getElementById('receita_input');
    const grid = document.getElementById('receitas-grid');
    const modal = document.getElementById('recipeModal');
    const modalBody = document.getElementById('modalBody');
    const closeModal = document.getElementById('closeModal');

    let receitasGeradas = [];

    btnSubmit.addEventListener('click', async () => {
        const query = input.value;
        if (!query) return alert("Por favor, digite os ingredientes!");

        btnSubmit.innerText = "⏳ A COZINHAR...";
        btnSubmit.disabled = true;

        try {
            const response = await fetch('/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `ingredientes=${encodeURIComponent(query)}`
            });

            const data = await response.json();
            const fullData = typeof data === 'string' ? JSON.parse(data) : data;
            const receita = fullData.receita;

            receitasGeradas.push(receita);
            const index = receitasGeradas.length - 1;

            let icone = "🍳";
            const tituloLower = receita.titulo.toLowerCase();
            if (tituloLower.includes("suco") || tituloLower.includes("bebida")) icone = "🍹";
            else if (tituloLower.includes("doce") || tituloLower.includes("bolo") || tituloLower.includes("sobremesa")) icone = "🍰";
            else if (tituloLower.includes("carne") || tituloLower.includes("frango") || tituloLower.includes("porco")) icone = "🍗";
            else if (tituloLower.includes("massa") || tituloLower.includes("macarrão") || tituloLower.includes("penne")) icone = "🍝";
            else if (tituloLower.includes("salada") || tituloLower.includes("alface") || tituloLower.includes("fit")) icone = "🥗";

            const cardHTML = `
                <div class="mini-card">
                    <div class="recipe-pattern">
                        <span class="icon">${icone}</span>
                        <span class="badge">⏱️ ${receita.tempo_preparo}</span>
                    </div>
                    <div class="mini-card-info">
                        <h3>${receita.titulo}</h3>
                        <button class="btn-ver-mais" onclick="abrirModal(${index})">VER MAIS</button>
                    </div>
                </div>
            `;

            grid.insertAdjacentHTML('afterbegin', cardHTML);
            input.value = ""; 

        } catch (error) {
            console.error("Erro ao gerar receita:", error);
            alert("Erro ao contactar o Chef IA.");
        } finally {
            btnSubmit.innerText = "✨ GERAR RECEITA MÁGICA";
            btnSubmit.disabled = false;
        }
    });

    window.abrirModal = (index) => {
        const r = receitasGeradas[index];
       modalBody.innerHTML = `
    <h2>${r.titulo}</h2>
    <div class="modal-meta">
        ⏱️ <strong>${r.tempo_preparo}</strong> | 
        👥 <strong>${r.porcoes}</strong> pessoas | 
        🔥 <strong>${r.calorias}</strong> | 
        🟢 <strong>${r.dificuldade}</strong>
    </div>
    <div class="modal-section">
        <h4>Ingredientes</h4>
        <ul>${r.ingredientes.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>
    <div class="modal-section">
        <h4>Modo de Preparo</h4>
        <ol>${r.passo_a_passo.map(p => `<li>${p}</li>`).join('')}</ol>
    </div>
`;
modal.style.display = "block";
    };

    closeModal.onclick = () => modal.style.display = "none";
    window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; };