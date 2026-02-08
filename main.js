require('dotenv').config();
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const { google } = require('googleapis');

// --- CONFIGURAÇÕES ---
const API_KEY = process.env.CHAVE_API;
const CHANNEL_ID = process.env.ID_CANAL;

const youtube = google.youtube('v3');

// Lista de Grupos
const NOME_DOS_GRUPOS = [
    'TeamStreaming | IAP BRNHA'
    //'Homens Da Promessa',
    //'Geral Min. Comun. BRNHA',
    //'Somos Flame',
    //'Família IAP Barreirinha - Informações'
];

async function getLiveLink() {
    try {
        console.log('Verificando se há lives ativas...');
        
        // Adaptado exatamente aos parâmetros que você passou
        const res = await youtube.search.list({
            part: 'snippet',
            channelId: CHANNEL_ID,
            key: API_KEY,
            type: 'video',
            eventType: 'upcoming' // Aqui ele só trará o que estiver AO VIVO agora
        });

        if (res.data.items && res.data.items.length > 0) {
            // Pegamos a primeira live da lista de 50 resultados
            const video = res.data.items[0];
            return {
                url: `https://www.youtube.com/watch?v=${video.id.videoId}`,
                titulo: video.snippet.title
            };
        }
        
        return null; // Nenhuma live encontrada
    } catch (err) {
        console.error('Erro ao consumir API do YouTube:', err.message);
        return null;
    }
}

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { args: ['--no-sandbox'] }
});

client.on('qr', qr => qrcode.generate(qr, { solar: true, small: true }));

client.on('ready', async () => {
    console.log('Bot conectado com sucesso!');

    const liveInfo = await getLiveLink();
    
    if (liveInfo) {
        console.log(`Live detectada: ${liveInfo.titulo}`);

        const MENSAGEM = `🔴 *Transmissão Ao Vivo* 🔴\n\n` +
                         `Junte-se a nós para o culto ao vivo no YouTube!\n\n` +
                         `📌 *${liveInfo.titulo}*\n` +
                         `📺 Assista agora: ${liveInfo.url}\n\n` +
                         `Que Deus te abençoe! 🙏`;

        const chats = await client.getChats();
        const gruposAlvo = chats.filter(chat => chat.isGroup && NOME_DOS_GRUPOS.includes(chat.name));

        for (const grupo of gruposAlvo) {
            try {
                await client.sendMessage(grupo.id._serialized, MENSAGEM);
                console.log(`✅ Divulgado em: ${grupo.name}`);
            } catch (err) {
                console.error(`❌ Erro em ${grupo.name}:`, err.message);
            }
        }
    } else {
        console.log('Nenhuma live "AO VIVO" encontrada no momento com esses parâmetros.');
    }
    
    console.log('Tarefa finalizada.');
});

client.initialize();