
import express from 'express';

import MedicamentoController from '../controllers/MedicamentoController.js';

const router = express.Router();

const controle = new MedicamentoController();

router.get('/medicamento/add', controle.openAdd);
router.post('/medicamento/add', controle.add);

router.get('/medicamento/lst', controle.list);
router.post('/medicamento/lst', controle.find);

router.get('/medicamento/del/:id', controle.del);

router.get('/medicamento/edt/:id', controle.openEdt);
router.post('/medicamento/edt/:id', controle.edt);

export default router;
