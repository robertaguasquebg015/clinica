import express from 'express';

const router = express.Router();

//Busca o PacienteController

import PacienteController from '../controllers/PacienteController.js'

const controle = new PacienteController();

import multer from 'multer';

const storage = multer.memoryStorage();

const upload = multer({ storage });

const caminhobase = 'paciente/'

router.get('/' + caminhobase + 'add', controle.openAdd)

router.post('/' + caminhobase + 'add', upload.single('fotoPaciente'), controle.add)

router.get('/' + caminhobase + 'lst', controle.list)

router.post('/' + caminhobase + 'lst', controle.find)

router.get('/' + caminhobase + 'del/:id', controle.del)

router.get('/' + caminhobase + 'edt/:id', controle.openEdt)

router.post('/' + caminhobase + 'edt/:id', upload.single('fotoPaciente'), controle.edt)

export default router