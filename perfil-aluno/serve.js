// server.js (Lógica principal do Node.js)
const express = require('express');
const path = require('path'); // Importe o 'path' que estava faltando
const app = express();
const port = 3000;

// Configuração do EJS como motor de visualização
app.set('view engine', 'ejs');
// Note: O 'path' precisa ser importado (const path = require('path');)
app.set('views', path.join(__dirname, 'views'));

// Servir arquivos estáticos (CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true })); // Para processar formulários

// --- Banco de Dados Fictício (Em um projeto real, você usaria MongoDB, PostgreSQL, etc.)
const alunosDB = {
    '12345': {
        id: '12345',
        nome: 'João da Silva',
        matricula: 'T-9876',
        proficiencias: [
            { id: 1, nome: 'Inteligência Artificial (IA)', icone: 'fa-brain', status: 'Disponivel' },
            { id: 2, nome: 'Computação em Nuvem (Cloud)', icone: 'fa-cloud', status: 'Pendente' },
            { id: 3, nome: 'Banco de Dados SQL', icone: 'fa-database', status: 'Pendente' },
            { id: 4, nome: 'JavaScript (Linguagem)', icone: 'fa-js-square', status: 'Pendente' },
        ]
    }
};

// --- Middleware Fictício de Autenticação (Comentado/Mantido para referência)
/*
const isAuth = (req, res, next) => {
    // Em um sistema real, você verifica a sessão/token do usuário
    req.alunoId = '12345'; // Finge que o aluno '12345' está logado
    if (req.alunoId) {
        next();
    } else {
        res.redirect('/login');
    }
};
*/
// Define o ID do aluno que será exibido por padrão (para visualização pública)
const ID_ALUNO_PADRAO = '12345';

// --- ROTAS ---

// Rota do Perfil (AGORA PÚBLICA PARA VISUALIZAÇÃO)
// Removemos o 'isAuth' e usamos o ID_ALUNO_PADRAO
// Rota do Perfil
app.get('/perfil', (req, res) => {
    // ... lógica para obter o aluno ...
    res.render('perfil', { // <--- A string 'perfil' deve bater com o nome do arquivo
        aluno: aluno,
        proficiencias: aluno.proficiencias
    });
});


// As rotas POST abaixo devem idealmente ser protegidas,
// mas vou mantê-las com a lógica anterior apenas adaptando
// para usar o ID_ALUNO_PADRAO para que o servidor não quebre.

// Rota de Processamento do Teste (Permitindo a visualização de mudança no DB)
app.post('/teste/:proficienciaId', (req, res) => {
    const aluno = alunosDB[ID_ALUNO_PADRAO]; // Usa o ID_ALUNO_PADRAO
    
    // Verifica se o aluno existe antes de tentar manipular as proficiências
    if (!aluno) {
        return res.status(404).send("Aluno não encontrado para processar o teste.");
    }
    
    const proficienciaId = parseInt(req.params.proficienciaId);
    const proficiencia = aluno.proficiencias.find(p => p.id === proficienciaId);
    
    // Supondo que a pontuação do teste foi processada e resultou em sucesso
    const pontuacaoTeste = 4; // Ex: 4 acertos em 5 (sucesso)

    if (proficiencia && pontuacaoTeste >= 3) { // Regra: Passar se acertar 3 ou mais
        // Altera o status da proficiência
        proficiencia.status = 'Disponivel';
        console.log(`Proficiência ${proficiencia.nome} desbloqueada para ${aluno.nome}`);
    }
    
    // Redireciona de volta para o perfil
    res.redirect('/perfil');
});

// Rota para Adicionar Nova Proficiência (Permitindo a visualização de mudança no DB)
app.post('/proficiencia/adicionar', (req, res) => {
    const aluno = alunosDB[ID_ALUNO_PADRAO]; // Usa o ID_ALUNO_PADRAO
    
    if (!aluno) {
        return res.status(404).send("Aluno não encontrado para adicionar proficiência.");
    }
    
    const novaProficienciaNome = req.body.nova_proficiencia;

    if (novaProficienciaNome && !aluno.proficiencias.some(p => p.nome === novaProficienciaNome)) {
        aluno.proficiencias.push({
            id: Date.now(), // ID único
            nome: novaProficienciaNome,
            icone: 'fa-graduation-cap', // Ícone padrão
            status: 'Pendente'
        });
    }
    res.redirect('/perfil');
});

app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}/perfil`);
});