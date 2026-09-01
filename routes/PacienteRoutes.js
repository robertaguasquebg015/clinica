import express from 'express';
const router = express.Router();
//Busca o AlunoController
import PacienteController from '../controllers/PacienteController.js'
const controle = new PacienteController();

const caminhobase = 'paciente/'

router.get('/' + caminhobase + 'add', controle.openAdd)
router.post('/' + caminhobase + 'add', controle.add)
router.get('/' + caminhobase + 'lst', controle.list)
export default router