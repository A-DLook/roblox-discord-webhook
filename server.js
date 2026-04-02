const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// PEGA AQUÍ TU WEBHOOK DE DISCORD
const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1489111683463905433/JXszuY04g2pgIVOsq8jY7HZ9bqKqX4GHjPFey4rA1_NeGlYhVWOBIDn1SDL5NllpsZnW';

app.post('/send', async (req, res) => {
    try {
        const { content, username, avatar_url, embeds } = req.body;
        
        const payload = {};
        if (content) payload.content = content;
        if (username) payload.username = username;
        if (avatar_url) payload.avatar_url = avatar_url;
        if (embeds) payload.embeds = embeds;
        
        const response = await fetch(DISCORD_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (response.ok) {
            res.status(200).json({ success: true });
        } else {
            res.status(500).json({ success: false, error: 'Discord error' });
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
