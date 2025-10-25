// 1. Importar as bibliotecas
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path'); // Módulo 'path' do Node para lidar com caminhos de arquivos

// 2. Inicializar o Express
const app = express();
const port = 3000; // Porta onde o servidor irá rodar

// 3. Configurar o 'body-parser'
// Isso informa ao Express para usar o body-parser para ler dados de formulários (URL-encoded)
app.use(bodyParser.urlencoded({ extended: true }));

// 4. Configurar o Express para servir arquivos estáticos
// Informa ao Express que a pasta 'public' contém arquivos (como index.html) que podem ser acessados diretamente.
app.use(express.static(path.join(__dirname, 'public')));

// 5. Definir a Rota para processar o formulário
// Esta rota (POST /calcular) deve ser a mesma do atributo 'action' no formulário HTML.
app.post('/calcular', (req, res) => {
    
    // 6. Receber os dados do formulário
    // O 'body-parser' coloca os dados do formulário dentro de 'req.body'
    const nome = req.body.nome;
    const nota1 = parseFloat(req.body.nota1); // Converte o texto para número
    const nota2 = parseFloat(req.body.nota2); // Converte o texto para número

    // 7. Aplicar a Regra de Negócio
    const media = (nota1 + nota2) / 2;
    let situacao = '';

    if (media >= 6) {
        situacao = 'Aprovado';
    } else if (media >= 2) { // Não precisa verificar "media < 6", pois já foi filtrado pelo 'if' anterior
        situacao = 'Exame Final';
    } else { // Se for menor que 2
        situacao = 'Reprovado';
    }

    // 8. Enviar a resposta (a página de resultado)
    // Estamos gerando o HTML diretamente aqui no servidor e enviando para o navegador.
    res.send(`
        <html>
            <head>
                <title>Resultado da Média</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .container { border: 1px solid #ccc; padding: 15px; border-radius: 5px; background-color: #f9f9f9; max-width: 500px; margin: auto; }
                    h1 { color: #333; }
                    p { font-size: 1.1em; }
                    span { font-weight: bold; }
                </style>
            </head>
            <body>
                <div class="container">
                    <h1>Resultado do Aluno</h1>
                    <p>Nome: <span>${nome}</span></p>
                    <p>Nota 1: <span>${nota1}</span></p>
                    <p>Nota 2: <span>${nota2}</span></p>
                    <hr>
                    <p>Média: <span>${media.toFixed(2)}</span></p>
                    <p>Situação: <span>${situacao}</span></p>
                    <br>
                    <a href="/">Calcular novamente</a>
                </div>
            </body>
        </html>
    `);
});

// 9. Iniciar o Servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
    console.log('Acesse http://localhost:3000 para ver o formulário.');
});