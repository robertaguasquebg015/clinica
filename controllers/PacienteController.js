// importar o Model

import Paciente from '../models/paciente.js';

export default class PacienteController {

    constructor(caminhoBase = 'paciente/') {

        this.caminhoBase = caminhoBase;

        this.openAdd = async(req, res) => {

            res.render(this.caminhoBase + "add");

        }

        this.add = async(req, res) => {

            await Paciente.create({

                nome: req.body.nome,

                prontuario: req.body.prontuario,

                diagnostico: req.body.diagnostico,

                datanascimento: req.body.datanascimento,

                fotoPaciente: req.file ? req.file.buffer : null

            });

            res.redirect('/' + this.caminhoBase + 'add');

        }

        this.list = async(req, res) => {

            const resultado = await Paciente.find({});

            const Pacientes = resultado.map((paciente) => ({

                ...paciente.toObject(),

                fotoPaciente: paciente.fotoPaciente

                    ? `data:image/png;base64,${paciente.fotoPaciente.toString('base64')}`

                    : null

            }));

            res.render(this.caminhoBase + 'lst', { Pacientes });

        }

        this.find = async(req, res) => {

            const filtro = req.body.filtro;

            const resultado = await Paciente.find({

                nome: { $regex: filtro, $options: "i" }

            });

            const Pacientes = resultado.map((paciente) => ({

                ...paciente.toObject(),

                fotoPaciente: paciente.fotoPaciente

                    ? `data:image/png;base64,${paciente.fotoPaciente.toString('base64')}`

                    : null

            }));

            res.render(this.caminhoBase + 'lst', { Pacientes });

        }

        this.openEdt = async(req, res) => {

            const id = req.params.id;

            const paciente = await Paciente.findById(id);

            if (paciente && paciente.fotoPaciente) {

                paciente.fotoPaciente =
                    `data:image/png;base64,${paciente.fotoPaciente.toString('base64')}`;

            }

            res.render(this.caminhoBase + "edt", { Paciente: paciente });

        }

        this.edt = async(req, res) => {

            const dados = {

                nome: req.body.nome,

                prontuario: req.body.prontuario,

                diagnostico: req.body.diagnostico,

                datanascimento: req.body.datanascimento,

                ...(req.file ? { fotoPaciente: req.file.buffer } : {})

            };

            await Paciente.findByIdAndUpdate(req.params.id, dados);

            res.redirect('/' + this.caminhoBase + 'lst');

        }

        this.del = async(req, res) => {

            await Paciente.findByIdAndDelete(req.params.id);

            res.redirect('/' + this.caminhoBase + 'lst');

        }

    }

}