import conexao from '../config/conexao.js'

const Medico = conexao.Schema({

    nome: {

        type: String,

        required: true

    },

    crm: {

        type: String,

        required: true

    },

    fotoMedico: {

        type: Buffer

    }

});

export default conexao.model('Medico',Medico)