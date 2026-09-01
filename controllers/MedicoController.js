//importar o Model
import Medico from '../models/medico.js'

export default class MedicoController{

    constructor(caminhoBase='medico/'){
        this.caminhoBase = caminhoBase
    
        this.openAdd = async(req, res)=>{
            res.render(caminhoBase + "add")
        }
        this.add = async(req, res)=>{
            //cria o Medico
           
            await Medico.create({
                nome: req.body.nome,
                matricula:req.body.matricula
            });
            res.redirect('/'+caminhoBase + 'add');
        }
        this.list = async(req, res)=>{
            const resultado = await Medico.find({})
            res.render(caminhoBase + 'lst', {Medico:resultado})
        }
        this.find = async(req, res)=>{
            const filtro = req.body.filtro;
            const resultado = await 
            Medico.find({ nome: { $regex: filtro,
                $options: "i" }})
            res.render(caminhoBase + 'lst', {Medico:resultado})
        }

     

         this.openEdt = async(req, res)=>{
            //passar quem eu quero editar
            const id = req.params.id
            console.log(id)
            const medico = await Medico.findById(id) 
            console.log(medico)
            res.render(caminhoBase + "edt", 
                {Medico:medico})
        }


        this.edt = async(req, res)=>{
        await Medico.findByIdAndUpdate(req.params.id, req.body)
        res.redirect('/'+caminhoBase + 'lst');
        
        }

         this.del = async(req, res)=>{
        await Medico.findByIdAndDelete(req.params.id)
        res.redirect('/'+caminhoBase + 'lst');
        
        }

    }
}