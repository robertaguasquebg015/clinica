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

        type: Buffer,

        get: (valor) => {

            if (!valor) return null;

            return `data:image/png;base64,${valor.toString('base64')}`;

        }

    }

});

export default conexao.model('Paciente',Paciente)