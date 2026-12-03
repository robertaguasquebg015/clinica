
import express from 'express';

import { fileURLToPath } from 'url';

import { dirname, join } from 'path';

import routes from './routes/route.js';

import medicoRoutes from './routes/MedicoRoutes.js';

import pacienteRoutes from './routes/PacienteRoutes.js';

import prontuarioRoutes from './routes/ProntuarioRoutes.js';

import medicamentoRoutes from './routes/MedicamentoRoutes.js';

import siteRoutes from './routes/SiteRoutes.js';

import internacaoRoutes from './routes/InternacaoRoutes.js';

import multer from 'multer';

const storage = multer.memoryStorage();

const upload = multer({ storage });

const PORT = 3000;

const app = express();

app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.set('view engine', 'ejs');

// Caminho correto das views e public

const __filename = fileURLToPath(import.meta.url);

const __dirname = dirname(__filename);

// Servir arquivos estáticos

app.use(express.static(join(__dirname, '/public')));

app.set('views', join(__dirname, '/views'));

// Rotas

app.use(medicoRoutes);

app.use(pacienteRoutes);

app.use(prontuarioRoutes);

app.use(medicamentoRoutes);

app.use(internacaoRoutes);

app.use(siteRoutes);

app.use(routes);

app.listen(PORT, () => {

    console.log(
        `Servidor rodando em http://localhost:${PORT}`
    );

});

// Exporta o handler compatível com Vercel

export default app;
