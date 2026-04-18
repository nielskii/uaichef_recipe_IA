// Importando via CDN diretamente para o navegador
import Groq from 'https://esm.sh';


// ATENÇÃO: Adicione o dangerouslyAllowBrowser para funcionar no front-end
const groq = new Groq({ 
    apiKey: process.env.GROQ_API_KEY,
    dangerouslyAllowBrowser: true 
});

let btnSubmit = document.getElementById("btnSubmit");

btnSubmit.addEventListener('click', async function() {
    let recipe_input = document.getElementById("receita_input").value;
    
    // O chatCompletion deve estar dentro do evento de clique
    const chatCompletion = await groq.chat.completions.create({
        "messages": [
            { "role": "user", "content": recipe_input }
        ],
        "model": "llama-3.3-70b-versatile", // Modelo atualizado e funcional na Groq
        "stream": true,
    });

    for await (const chunk of chatCompletion) {
        const conteudo = chunk.choices[0]?.delta?.content || '';
        // No navegador, process.stdout.write não existe. Use console.log ou exiba na tela:
        console.log(conteudo);
        // Exemplo: document.getElementById("seu_id_de_resultado").innerHTML += conteudo;
    }
});
