// ------------------------------------------------------------------
// Exemplo de código de BACKEND (Servidor) - NÃO é para o seu arquivo JS do frontend!
// ------------------------------------------------------------------

const express = require('express');
const app = express();
const bodyParser = require('body-parser');

// Middlewares
app.use(bodyParser.json());
// Configuração de CORS (importante para permitir a requisição do frontend)
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'http://seu-dominio-frontend.com'); // Mude para o seu domínio
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// Endpoint para registro
app.post('/api/register', async (req, res) => {
    const registrationData = req.body;
    console.log('Dados recebidos do frontend:', registrationData);

    // 1. Validação Adicional (Ex: Email já existe)
    if (!registrationData.email || !registrationData.password) {
        return res.status(400).json({ message: 'Email e senha são obrigatórios.' });
    }

    try {
        // 2. Hashing da Senha (CRUCIAL para segurança!)
        // Ex: const hashedPassword = await bcrypt.hash(registrationData.password, 10);
        
        // registrationData.password = hashedPassword; // Substitui a senha simples pela hash
        
        // 3. SALVAR NO BANCO DE DADOS
        
        /*
        await seuBancoDeDados.insert({
            profile: registrationData.profile,
            fullName: registrationData.fullName,
            email: registrationData.email,
            passwordHash: registrationData.password, // Salvar a hash!
            // ... outros campos
        });
        */

        // 4. Resposta de Sucesso
        res.status(201).json({ 
            success: true, 
            message: 'Usuário registrado com sucesso!',
            userId: 'ID_GERADO_PELO_DB' // Retornar dados úteis, mas nunca a senha!
        });

    } catch (error) {
        console.error('Erro ao salvar no banco:', error);
        res.status(500).json({ message: 'Erro interno do servidor ao registrar o usuário.' });
    }
});

// Iniciar o servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});