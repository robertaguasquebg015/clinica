//importar o Model
import Paciente from '../models/paciente.js'

export default class PacienteController{

    constructor(caminhoBase='paciente/'){
        this.caminhoBase = caminhoBase
    
        this.openAdd = async(req, res)=>{
            res.render(caminhoBase + "add")
        }
        this.add = async(req, res)=>{
            //cria o paciente
           
            await Paciente.create({
                nome: req.body.nome,
                nivel:req.body.nivel,
                area:req.body.area,
                anofundacao:req.body.ano
            });
            res.redirect('/'+caminhoBase + 'add');
        }
        this.list = async(req, res)=>{
            const resultado = await Paciente.find({})
            res.render(caminhoBase + 'lst', {Cursos:resultado})
        }

         this.openEdt = async(req, res)=>{
            //passar quem eu quero editar
            const id = req.params.id
            const medico = 
            res.render(caminhoBase + "edt")
        }

        

    }
}