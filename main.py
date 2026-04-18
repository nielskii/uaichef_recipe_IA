from flask import Flask,render_template,jsonify,request,send_from_directory
from groq import Groq
from dotenv import load_dotenv
import os

app = Flask(__name__)
load_dotenv()
api_key = os.getenv('GROQ_API_KEY')

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/submit", methods=['POST'])
def submit():
    client = Groq(api_key=api_key)
    # Variável de entrada 
    ingredientes = request.form.get('ingredientes')
    print(ingredientes)
    chat_completion = client.chat.completions.create(
        model="qwen/qwen3-32b",
        messages=[
            {
                "role": "system",
                "content": (
                    "Atue como um chef especialista em tecnologia . "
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
    
    return jsonify(chat_completion.choices[0].message.content),200
