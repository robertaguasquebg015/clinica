
import Prontuario from '../models/prontuario.js';
import Paciente from '../models/paciente.js';

export default class ProntuarioController {

    constructor() {

        this.openAdd = async (req, res) => {
            try {
                const pacientes = await Paciente.find({});

                res.render('prontuario/add', {
                    Pacientes: pacientes
                });

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao abrir cadastro de prontuário');
            }
        };

        this.add = async (req, res) => {
            try {
                await Prontuario.create({
                    paciente: req.body.paciente,
                    dataAtendimento: req.body.dataAtendimento,
                    historicoMedico: req.body.historicoMedico,
                    alergias: req.body.alergias,
                    medicamentosEmUso: req.body.medicamentosEmUso,
                    observacoes: req.body.observacoes
                });

                res.redirect('/prontuario/lst');

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao cadastrar prontuário');
            }
        };

        this.list = async (req, res) => {
            try {
                const prontuarios = await Prontuario.find({})
                    .populate('paciente');

                res.render('prontuario/lst', {
                    Prontuarios: prontuarios
                });

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao listar prontuários');
            }
        };

        this.find = async (req, res) => {
            try {
                const filtro = req.body.filtro || '';

                const prontuarios = await Prontuario.find({})
                    .populate('paciente');

                const filtrados = prontuarios.filter(p =>
                    p.paciente &&
                    p.paciente.nome.toLowerCase().includes(filtro.toLowerCase())
                );

                res.render('prontuario/lst', {
                    Prontuarios: filtrados
                });

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao pesquisar prontuários');
            }
        };

        this.openEdt = async (req, res) => {
            try {
                const prontuario = await Prontuario.findById(req.params.id)
                    .populate('paciente');

                const pacientes = await Paciente.find({});

                res.render('prontuario/edt', {
                    Prontuario: prontuario,
                    Pacientes: pacientes
                });

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao abrir edição');
            }
        };

        this.edt = async (req, res) => {
            try {
                await Prontuario.findByIdAndUpdate(req.params.id, {
                    paciente: req.body.paciente,
                    dataAtendimento: req.body.dataAtendimento,
                    historicoMedico: req.body.historicoMedico,
                    alergias: req.body.alergias,
                    medicamentosEmUso: req.body.medicamentosEmUso,
                    observacoes: req.body.observacoes
                });

                res.redirect('/prontuario/lst');

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao editar prontuário');
            }
        };

        this.del = async (req, res) => {
            try {
                await Prontuario.findByIdAndDelete(req.params.id);

                res.redirect('/prontuario/lst');

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao excluir prontuário');
            }
        };

    }
}
