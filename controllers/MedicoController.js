// importar o Model

import Medico from '../models/medico.js'

export default class MedicoController{

    constructor(caminhoBase = 'medico/'){

        this.caminhoBase = caminhoBase

        this.openAdd = async(req, res)=>{

            res.render(this.caminhoBase + "add")

        }

        this.add = async(req, res)=>{

            await Medico.create({

                nome: req.body.nome,

                crm: req.body.crm,

                fotoMedico: req.file ? req.file.buffer : null

            });

            res.redirect('/' + this.caminhoBase + 'add');

        }

        this.list = async(req, res)=>{

            const resultado = await Medico.find({});

            const Medicos = resultado.map((medico) => ({

                ...medico.toObject(),

                fotoMedico: medico.fotoMedico

                    ? `data:image/png;base64,${medico.fotoMedico.toString('base64')}`

                    : null

            }));

            res.render(this.caminhoBase + 'lst', { Medicos });

        }

        this.find = async(req, res)=>{

            const filtro = req.body.filtro;

            const resultado = await Medico.find({

                nome: { $regex: filtro, $options: "i" }

            });

            const Medicos = resultado.map((medico) => ({

                ...medico.toObject(),

                fotoMedico: medico.fotoMedico

                    ? `data:image/png;base64,${medico.fotoMedico.toString('base64')}`

                    : null

            }));

            res.render(this.caminhoBase + 'lst', { Medicos });

        }

        this.openEdt = async(req, res)=>{

            const id = req.params.id;

            const medico = await Medico.findById(id);

            if (medico && medico.fotoMedico) {

                medico.fotoMedico =
                    `data:image/png;base64,${medico.fotoMedico.toString('base64')}`;

            }

            res.render(this.caminhoBase + "edt", { Medico: medico });

        }

        this.edt = async(req, res)=>{

            const dados = {

                nome: req.body.nome,

                crm: req.body.crm,

                ...(req.file ? { fotoMedico: req.file.buffer } : {})

            };

            await Medico.findByIdAndUpdate(req.params.id, dados);

            res.redirect('/' + this.caminhoBase + 'lst');

        }

        this.del = async(req, res)=>{

            await Medico.findByIdAndDelete(req.params.id);

            res.redirect('/' + this.caminhoBase + 'lst');

        }

    }

}