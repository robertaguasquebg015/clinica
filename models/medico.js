import conexao from '../config/conexao.js'

const Medico = conexao.Schema({
    nome: {type:String, required:true},
    matricula:{type:String, required:true},
    foto:{type:Buffer}
})


export default conexao.model('Medico',Medico)