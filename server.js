const express = require('express');
const crypto = require('crypto');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
        type: 'spki',
        format: 'pem'
    },
    privateKeyEncoding: {
        type: 'pkcs8',
        format: 'pem'
    }
});

console.log("Llaves RSA generadas correctamente");

app.get('/api/public-key', (req, res) => {
    res.json({ publicKey });
});

app.post('/api/secure-message', (req, res) => {

    console.log("Payload recibido:");
    console.log(req.body);

    res.json({ message: "Payload recibido correctamente" });
});

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});