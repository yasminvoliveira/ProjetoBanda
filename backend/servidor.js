//Imports
import express from "express";
import { fileURLToPath } from "node:url";
import { manipuladorLeads} from "./MANIPULADOR/manipulador.js";
//Configurações do servidor
export const app = express();
app.use(express.json());


//NEW - fazer o back vr o front
const pastaFront = fileURLToPath(new URL("../frontend/", import.meta.url));

//Serve arquivos estáticos da pasta frontend, como HTML, CSS, e JS 
app.use(express.static(pastaFront));

//urlencoded
app.use(express.urlencoded({ extended: true }));
//Rotas

//1-Bem vindo -LP
app.get("/", (req, res) => {
    res.redirect("/index.html");
});

//2 - Post do leads
app.post("/evento", async (req, res) => {
    try {
        const lead = await manipuladorLeads(req.body);
        res.status(201).json({ mensagem: "Convite realizado com sucesso ;)" })
    }
    catch (error) {
        //para o cliente
        res.status(400).json({ erro: error.message });
        //para o desenvolvedor
        console.log("Erro", error)
    }
});

//Funções auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})