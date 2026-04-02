const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

app.post('/send', async (req, res) => {
    try {
        const { player, item, rarity, content, embeds } = req.body;
        
        let payload = {};
        
        // Si viene con formato de Roblox (player, item, rarity)
        if (player && item) {
            const colors = {
                ['Common']: 0x808080,
                ['Uncommon']: 0x00ff00,
                ['Rare']: 0x0099ff,
                ['Epic']: 0x9900ff,
                ['Legendary']: 0xff9900,
                ['Mythic']: 0xff0000
            };
            
            payload.embeds = [{
                title: '🎁 Nuevo Item Obtenido!',
                color: colors[rarity] || 0x5865F2,
                fields: [
                    { name: 'Jugador', value: player, inline: true },
                    { name: 'Item', value: item, inline: true },
                    { name: 'Rareza', value: rarity || 'Desconocida', inline: true }
                ],
                timestamp: new Date().toISOString()
            }];
        } 
        // Si viene con formato personalizado
        else if (content || embeds) {
            if (content) payload.content = content;
            if (embeds) payload.embeds = embeds;
        }
        else {
            return res.status(400).json({ success: false, error: 'Faltan datos requeridos' });
        }
        
        const response = await fetch(DISCORD_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (response.ok) {
            res.status(200).json({ success: true });
        } else {
            const errorData = await response.text();
            res.status(500).json({ success: false, error: 'Discord error: ' + errorData });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('Servidor en puerto ' + PORT);
});
