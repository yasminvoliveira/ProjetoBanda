//Import 

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

//Configurações
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const caminhoDados = path.join(__dirname, "..", "BD", "tabela_leads.json");


//Lógica
//Listar Todos
export async function listarTodos() {
    const conteudo = await fs.readFile(caminhoDados, 'utf-8');
    return JSON.parse(conteudo);
}

//Salvar Todos
export async function salvarTodos(convites) {
    await fs.writeFile(caminhoDados, JSON.stringify(convites, null, 2),
        'utf-8');
};

//Manipular o Leads
export async function manipuladorLeads(dados) {
    const leads = await listarTodos();
    const lead = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone,
        nomeEvento: dados.nomeEvento,
        data: dados.data_evento,
        horario: dados.horario_evento,
        endereco: dados.endereco_evento,
        duracao: dados.duracao_evento
    };
    leads.push(lead);
    await salvarTodos(leads);
    return lead;
};


//funções auxiliares
