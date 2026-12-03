
import conexao from '../config/conexao.js'

const Medicamento = conexao.model('Medicamento', {
    nome: {
        type: String,
        required: true
    },
    descricao: {
        type: String
    },
    fabricante: {
        type: String
    },
    quantidadeEstoque: {
        type: Number,
        required: true,
        default: 0
    },
    quantidadeMinima: {
        type: Number,
        required: true,
        default: 10
    },
    validade: {
        type: Date,
        required: true
    },
    lote: {
        type: String,
        required: true
    },
    localArmazenamento: {
        type: String
    }
})

export default Medicamento
