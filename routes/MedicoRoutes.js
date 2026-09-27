import express from 'express';

const router = express.Router();

//Busca o MedicoController

import MedicoController from '../controllers/MedicoController.js'

const controle = new MedicoController();

import multer from 'multer';

const storage = multer.memoryStorage();

const upload = multer({ storage });

const caminhobase = 'medico/'

router.get('/' + caminhobase + 'add', controle.openAdd)

router.post('/' + caminhobase + 'add', upload.single('fotoMedico'), controle.add)

router.get('/' + caminhobase + 'lst', controle.list)

router.post('/' + caminhobase + 'lst', controle.find)

router.get('/' + caminhobase + 'del/:id', controle.del)

router.get('/' + caminhobase + 'edt/:id', controle.openEdt)

router.post('/' + caminhobase + 'edt/:id', upload.single('fotoMedico'), controle.edt)

export default router