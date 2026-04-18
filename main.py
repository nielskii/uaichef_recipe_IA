from flask import Flask,render_template,jsonify,request,send_from_directory
from groq import Groq

app = Flask(__name__)

#Ela funciona como uma ponte pro meu navegador conseguir encontrar a pasta do meu arquivo e renderizar
@app.route('/assets/img/<path:filename>')
def serve_custom_assets(filename):
    # O 'r' antes das aspas é para o Windows não bugar com as barras \
    root_dir = r"C:\projetos\recipe_ia\assets\img"
    return send_from_directory(root_dir, filename)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/submit", methods=['POST'])
def submit():
    client = Groq(api_key="your_api_key")
    # Variável de entrada 
    ingredientes = request.form.get('ingredientes')
    print(ingredientes)
    chat_completion = client.chat.completions.create(
        model="qwen/qwen3-32b",
        messages=[
            {
                "role": "system",
                "content": (
                    "Atue como um chef especialista em tecnologia. "
                    "Retorne SEMPRE um JSON estruturado para uma interface de UI/UX. "
                    "Siga este esquema: {'receita': {'titulo': '', 'tempo_preparo': '', "
                    "'porcoes': '', 'calorias': '', 'dificuldade': '', "
                    "'ingredientes': [], 'passo_a_passo': []}}"
                    )
                },
                {
                    "role": "user",
                    "content": f"Gere uma receita perfeita com esses ingredientes: {ingredientes}",
                }
            ],
            temperature=0.6,
            max_tokens=4096,
            top_p=0.95,
            stream=False, # Alterado para False para o print funcionar diretamente abaixo
            response_format={"type": "json_object"}
        )
        # Exibe o JSON gerado
    print(chat_completion.choices[0].message.content)
    return jsonify(chat_completion.choices[0].message.content),200




if __name__ == "__main__":
    app.run(debug=True)