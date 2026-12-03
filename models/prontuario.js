
import conexao from '../config/conexao.js'

const Prontuario = conexao.model('Prontuario', {

    paciente: {
        type: conexao.Schema.Types.ObjectId,
        ref: 'Paciente',
        required: true
    },

    dataAtendimento: {
        type: Date,
        required: true
    },

    historicoMedico: {
        type: String,
        required: true
    },

    alergias: {
        type: String
    },

    medicamentosEmUso: {
        type: String
    },

    observacoes: {
        type: String
    }

});

export default Prontuario;
