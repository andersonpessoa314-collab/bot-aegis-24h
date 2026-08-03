const http = require('http');
const TelegramBot = require('node-telegram-bot-api');

// --- CONFIGURAÇÕES DO SEU TELEGRAM (ALTERE AQUI) ---
const token = '8751179734:AAFrj9_FpEAdh5suiGmOeaRkiNmND4rzqog'; 
const chatId = '-1004459574361'; 

// Inicializa o assistente do Telegram
const bot = new TelegramBot(token, { polling: true });

// Banco de dados simulado profissional
const nomes = ["Carlos Albuquerque", "Roberto Marinho", "Roberto Shinyashiki", "Alessandra Ambrósio", "Mariana Rios", "Ricardo Eletro", "Fernando Parrillo", "Abilio Diniz", "Jorge Paulo Lemann", "Eduardo Saverin", "Guilherme Benchimol", "Alexandre Costa", "Luiza Trajano"];
const idades =;
const localizacoes = ["São Paulo, Brasil", "Rio de Janeiro, Brasil", "Miami, Estados Unidos", "Lisboa, Portugal", "Londres, Reino Unido", "Mônaco", "Dubai, Emirados Árabes"];
const empresas = ["Tech Global Corp", "Vanguard Investments", "Aegis Holding Group", "Alpha Trading", "Nexus Energy", "Quantum Capital"];

// Patrimônio inicial do grupo guardado em memória
let totalPatrimonioGrupo = 152400000;

// MOTOR AUTOMÁTICO 24 HORAS
// O servidor na nuvem vai executar essa função de minuto em minuto sozinho
setInterval(() => {
    // Sorteia os dados da lista
    const nomeSel = nomes[Math.floor(Math.random() * nomes.length)];
    const idadeSel = idades[Math.floor(Math.random() * idades.length)];
    const localSel = localizacoes[Math.floor(Math.random() * localizacoes.length)];
    const empSel = empresas[Math.floor(Math.random() * empresas.length)];
    
    // Gera patrimônio milionário individual (entre 1.5M e 48.5M)
    const patrimonioIndividual = Math.floor(Math.random() * 47000000) + 1500000;
    
    // Soma o valor fictício na conta do grupo
    totalPatrimonioGrupo += patrimonioIndividual;

    // Formata os números como Moeda Brasileira (R$)
    const formatar = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    // Monta o relatório texto estilo Hacker para o Telegram
    const mensagemTelegram = `
⚡ <b>AEGIS // CYBER DIVISION</b> ⚡
━━━━━━━━━━━━━━━━━━━━
🕵️‍♂️ <b>ALVO LOCALIZADO:</b> <code>${nomeSel}</code>
🎂 <b>IDADE:</b> ${idadeSel} anos
📍 <b>LOCAL:</b> ${localSel}
🏢 <b>EMPRESA:</b> ${empSel}
💰 <b>PATRIMÔNIO EXTRAÍDO:</b> <code>${formatar(patrimonioIndividual)}</code>
━━━━━━━━━━━━━━━━━━━━
📈 <b>PATRIMÔNIO TOTAL DO GRUPO:</b>
👉 <code>${formatar(totalPatrimonioGrupo)}</code>

🟢 <i>Valores injetados na conta fictícia com sucesso.</i>
`;

    // Envia o comando de disparo para o chat do grupo
    bot.sendMessage(chatId, message => console.log(`[AEGIS] Relatório enviado para o grupo: ${nomeSel}`))
        .catch((err) => console.error("[ERRO TELEGRAM]", err.message));

}, 60000); // 60000ms = 1 Minuto

// Mantém uma porta web aberta exigida para o servidor funcionar na nuvem
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end("Servidor AEGIS // CYBER DIVISION ativo e transmitindo para o Telegram.");
});

const port = process.env.PORT || 3000;
server.listen(port, () => {
    console.log(`Monitor online na porta ${port}`);
});
