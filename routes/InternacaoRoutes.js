
import express from 'express';
import InternacaoController from '../controllers/InternacaoController.js';

const router = express.Router();
const controle = new InternacaoController();

router.get('/internacao/add', controle.openAdd);
router.post('/internacao/add', controle.add);

router.get('/internacao/lst', controle.list);
router.post('/internacao/lst', controle.find);

router.get('/internacao/del/:id', controle.del);

router.get('/internacao/edt/:id', controle.openEdt);
router.post('/internacao/edt/:id', controle.edt);

export default router;
