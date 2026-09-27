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

        type: Buffer,

        get: (valor) => {

            if (!valor) return null;

            return `data:image/png;base64,${valor.toString('base64')}`;

        }

    }

});

export default conexao.model('Medico',Medico)