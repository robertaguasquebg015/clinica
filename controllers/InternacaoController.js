
import Internacao from '../models/internacao.js';
import Paciente from '../models/paciente.js';
import Medico from '../models/medico.js';
import Prontuario from '../models/prontuario.js';

export default class InternacaoController {

    constructor() {

        this.openAdd = async (req, res) => {
            try {
                const pacientes = await Paciente.find({});
                const medicos = await Medico.find({});
                const prontuarios = await Prontuario.find({}).populate('paciente');

                res.render('internacao/add', {
                    Pacientes: pacientes,
                    Medicos: medicos,
                    Prontuarios: prontuarios
                });

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao abrir cadastro de internação');
            }
        };

        this.add = async (req, res) => {
            try {
                await Internacao.create({
                    paciente: req.body.paciente,
                    medico: req.body.medico,
                    prontuario: req.body.prontuario,
                    quarto: req.body.quarto,
                    leito: req.body.leito,
                    dataInternacao: req.body.dataInternacao,
                    previsaoAlta: req.body.previsaoAlta,
                    status: req.body.status
                });

                res.redirect('/internacao/lst');

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao cadastrar internação');
            }
        };

        this.list = async (req, res) => {
            try {
                const internacoes = await Internacao.find({})
                    .populate('paciente')
                    .populate('medico')
                    .populate('prontuario');

                res.render('internacao/lst', {
                    Internacoes: internacoes
                });

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao listar internações');
            }
        };

        this.find = async (req, res) => {
            try {
                const filtro = req.body.filtro || '';

                const internacoes = await Internacao.find({})
                    .populate('paciente')
                    .populate('medico')
                    .populate('prontuario');

                const filtradas = internacoes.filter(i =>
                    (i.paciente && i.paciente.nome.toLowerCase().includes(filtro.toLowerCase())) ||
                    (i.medico && i.medico.nome.toLowerCase().includes(filtro.toLowerCase())) ||
                    (i.prontuario && i.prontuario.historicoMedico.toLowerCase().includes(filtro.toLowerCase()))
                );

                res.render('internacao/lst', {
                    Internacoes: filtradas
                });

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao pesquisar internações');
            }
        };

        this.openEdt = async (req, res) => {
            try {
                const internacao = await Internacao.findById(req.params.id)
                    .populate('paciente')
                    .populate('medico')
                    .populate('prontuario');

                const pacientes = await Paciente.find({});
                const medicos = await Medico.find({});
                const prontuarios = await Prontuario.find({}).populate('paciente');

                res.render('internacao/edt', {
                    Internacao: internacao,
                    Pacientes: pacientes,
                    Medicos: medicos,
                    Prontuarios: prontuarios
                });

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao abrir edição de internação');
            }
        };

        this.edt = async (req, res) => {
            try {
                await Internacao.findByIdAndUpdate(req.params.id, {
                    paciente: req.body.paciente,
                    medico: req.body.medico,
                    prontuario: req.body.prontuario,
                    quarto: req.body.quarto,
                    leito: req.body.leito,
                    dataInternacao: req.body.dataInternacao,
                    previsaoAlta: req.body.previsaoAlta,
                    status: req.body.status
                });

                res.redirect('/internacao/lst');

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao editar internação');
            }
        };

        this.del = async (req, res) => {
            try {
                await Internacao.findByIdAndDelete(req.params.id);
                res.redirect('/internacao/lst');

            } catch (erro) {
                console.log(erro);
                res.status(500).send('Erro ao excluir internação');
            }
        };

    }
}
