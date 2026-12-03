import conexao from '../config/conexao.js'

const Paciente = conexao.Schema({

    nome: {

        type: String,

        required: true

    },
 
    prontuario: {

        type: String,

        required: true

    },

    diagnostico: {

        type: String,

        required: true

    },

    datanascimento: {

        type: Date,

        required: true

    },

    fotoPaciente: {

        type: Buffer

    }

});

export default conexao.model('Paciente',Paciente)