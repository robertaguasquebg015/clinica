import mongoose from "mongoose";
//const url = "mongodb+srv://marcelosiedler:ifsul@ifsul.fify4.mongodb.net/"
const url = "mongodb://aluno123:123@ac-qebwpor-shard-00-00.sznrfaf.mongodb.net:27017,ac-qebwpor-shard-00-01.sznrfaf.mongodb.net:27017,ac-qebwpor-shard-00-02.sznrfaf.mongodb.net:27017/?ssl=true&replicaSet=atlas-zyn95h-shard-0&authSource=admin&appName=Cluster0"
const conexao = await mongoose.connect(url)

export default conexao