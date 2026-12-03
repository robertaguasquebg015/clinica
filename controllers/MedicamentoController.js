
import Medicamento from '../models/medicamento.js';

class MedicamentoController {
    constructor() {

        this.openAdd = async (req, res) => {
            res.render('medicamento/add');
        };

        this.add = async (req, res) => {
            try {
                await Medicamento.create(req.body);
                res.redirect('/medicamento/lst');
            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao cadastrar medicamento');
            }
        };

        this.list = async (req, res) => {
            const medicamentos = await Medicamento.find({});
            res.render('medicamento/lst', { medicamentos });
        };

        this.find = async (req, res) => {
            const filtro = req.body.filtro || '';
            const medicamentos = await Medicamento.find({
                nome: { $regex: filtro, $options: 'i' }
            });
            res.render('medicamento/lst', { medicamentos });
        };

        this.openEdt = async (req, res) => {
            const medicamento = await Medicamento.findById(req.params.id);
            res.render('medicamento/edt', { Medicamento: medicamento });
        };

        this.edt = async (req, res) => {
            await Medicamento.findByIdAndUpdate(req.params.id, req.body);
            res.redirect('/medicamento/lst');
        };

        this.del = async (req, res) => {
            await Medicamento.findByIdAndDelete(req.params.id);
            res.redirect('/medicamento/lst');
        };
    }
}

export default MedicamentoController;
