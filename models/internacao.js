
import conexao from '../config/conexao.js'

const Internacao = conexao.model('Internacao', {

    paciente: {
        type: conexao.Schema.Types.ObjectId,
        ref: 'Paciente',
        required: true
    },

    medico: {
        type: conexao.Schema.Types.ObjectId,
        ref: 'Medico',
        required: true
    },

    prontuario: {
        type: conexao.Schema.Types.ObjectId,
        ref: 'Prontuario',
        required: true
    },

    quarto: {
        type: String,
        required: true
    },

    leito: {
        type: String,
        required: true
    },

    dataInternacao: {
        type: Date,
        required: true
    },

    previsaoAlta: {
        type: Date
    },

    status: {
        type: String,
        required: true
    }

});

export default Internacao;
