const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Simulação de Banco de Dados de Usuários
let usuarios = [
    { id: 1, email: "admin@loja.com", senha: "123" }
];

// 1. GET - Listar usuários
app.get('/usuarios', (req, res) => {
    res.status(200).json(usuarios);
});

// 2. POST - Realizar o Login
app.post('/login', (req, res) => {
    const { email, senha } = req.body;
    const usuarioExiste = usuarios.find(u => u.email === email && u.senha === senha);
    
    if (usuarioExiste) {
        return res.status(200).json({ mensagem: "Login realizado com sucesso!", sucesso: true });
    } else {
        return res.status(401).json({ mensagem: "E-mail ou senha incorretos.", sucesso: false });
    }
});

// 3. PUT - Atualizar dados de um usuário
app.put('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const { email, senha } = req.body;
    const usuario = usuarios.find(u => u.id === parseInt(id));
    if (!usuario) return res.status(404).json({ mensagem: "Usuário não encontrado." });

    usuario.email = email || usuario.email;
    usuario.senha = senha || usuario.senha;
    res.status(200).json({ mensagem: "Usuário atualizado com sucesso!", usuario });
});

// 4. DELETE - Excluir um usuário
app.delete('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    const index = usuarios.findIndex(u => u.id === parseInt(id));
    if (index === -1) return res.status(404).json({ mensagem: "Usuário não encontrado." });

    usuarios.splice(index, 1);
    res.status(200).json({ mensagem: "Usuário deletado com sucesso." });
});

// Inicializa o servidor local
app.listen(PORT, () => {
    console.log("Servidor rodando localmente em http://localhost:3000");
});