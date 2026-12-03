
import express from 'express';

const router = express.Router();

import SiteController from '../controllers/SiteController.js';

const controle = new SiteController();

const caminhobase = '/site';

router.get(caminhobase, controle.home);

export default router;
