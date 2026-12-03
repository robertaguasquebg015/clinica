
import express from 'express';

const router = express.Router();

import ProntuarioController from '../controllers/ProntuarioController.js';

const controle = new ProntuarioController();

router.get('/prontuario/add', controle.openAdd);
router.post('/prontuario/add', controle.add);

router.get('/prontuario/lst', controle.list);
router.post('/prontuario/lst', controle.find);

router.get('/prontuario/del/:id', controle.del);

router.get('/prontuario/edt/:id', controle.openEdt);
router.post('/prontuario/edt/:id', controle.edt);

export default router;
