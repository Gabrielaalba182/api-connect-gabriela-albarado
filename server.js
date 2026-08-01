const express=require('express');
const app=express();
app.use(express.json());
app.use('/',require('./routes/usuarios'));
app.listen(3000,()=>console.log('Servidor executando em http://localhost:3000'));
