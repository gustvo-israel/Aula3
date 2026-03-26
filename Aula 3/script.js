// Array inicial com dados aleatórios de candidatos
let candidatos = [
    { nome: "Ana Silva", idade: 32, horasVoo: 1500, notaPsico: 8.5 },
    { nome: "Bruno Costa", idade: 28, horasVoo: 800, notaPsico: 9.0 },
    { nome: "Carlos Souza", idade: 35, horasVoo: 2000, notaPsico: 7.5 },
    { nome: "Diana Santos", idade: 29, horasVoo: 1200, notaPsico: 8.2 },
    { nome: "Eduardo Oliveira", idade: 41, horasVoo: 2500, notaPsico: 8.8 },
    { nome: "Fernanda Lima", idade: 26, horasVoo: 950, notaPsico: 7.8 },
    { nome: "Gabriel Martins", idade: 38, horasVoo: 1800, notaPsico: 8.6 },
    { nome: "Helena Rocha", idade: 31, horasVoo: 1400, notaPsico: 9.1 },
    { nome: "Igor Ferreira", idade: 27, horasVoo: 1100, notaPsico: 8.3 },
    { nome: "Julia Alves", idade: 34, horasVoo: 2200, notaPsico: 8.9 },
    { nome: "Kevin Gomes", idade: 25, horasVoo: 700, notaPsico: 7.9 },
    { nome: "Larissa Pereira", idade: 33, horasVoo: 1600, notaPsico: 8.4 },
    { nome: "Marcelo Ribeiro", idade: 42, horasVoo: 2800, notaPsico: 8.7 },
    { nome: "Natalia Cardoso", idade: 30, horasVoo: 1350, notaPsico: 8.1 },
    { nome: "Otavio Mendes", idade: 36, horasVoo: 1950, notaPsico: 8.5 }
];

// Critérios da Missão Marte 2030
const CRITERIOS = {
    idadeMinima: 25,
    idadeMaxima: 45,
    horasVooMinima: 1000,
    notaPsicoMinima: 8
};

// Função para avaliar um candidato
function avaliarCandidato(candidato) {
    return candidato.idade >= CRITERIOS.idadeMinima &&
           candidato.idade <= CRITERIOS.idadeMaxima &&
           candidato.horasVoo >= CRITERIOS.horasVooMinima &&
           candidato.notaPsico >= CRITERIOS.notaPsicoMinima;
}

// Função para adicionar um novo candidato
function adicionarCandidato() {
    const nome = document.getElementById("nome").value.trim();
    const idade = Number(document.getElementById("idade").value);
    const horasVoo = Number(document.getElementById("horasVoo").value);
    const notaPsico = Number(document.getElementById("notaPsico").value);

    if (!nome || !idade || !horasVoo || !notaPsico) {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    if (idade < 18 || idade > 65) {
        alert("Idade deve estar entre 18 e 65 anos!");
        return;
    }

    if (horasVoo < 0) {
        alert("Horas de voo não pode ser negativa!");
        return;
    }

    if (notaPsico < 0 || notaPsico > 10) {
        alert("Nota psicológica deve estar entre 0 e 10!");
        return;
    }

    const novoCandidato = {
        nome: nome,
        idade: idade,
        horasVoo: horasVoo,
        notaPsico: notaPsico
    };

    candidatos.push(novoCandidato);

    const isApto = avaliarCandidato(novoCandidato);
    const resultado = document.getElementById("resultado");
    
    if (isApto) {
        resultado.innerHTML = `${nome} foi <strong>APROVADO</strong> para a Missão Marte 2030!`;
        resultado.className = "apto";
    } else {
        resultado.innerHTML = `${nome} foi <strong>REPROVADO</strong>. Não atende aos critérios da missão.`;
        resultado.className = "inapto";
    }

    resultado.style.display = "block";

    // Limpar formulário
    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("horasVoo").value = "";
    document.getElementById("notaPsico").value = "";

    console.log(`Candidato adicionado: ${nome}. Total de candidatos: ${candidatos.length}`);
}

// Função para exibir os resultados
function exibirResultados() {
    const resultsContainer = document.getElementById("resultsContainer");
    resultsContainer.style.display = "block";

    const aptos = candidatos.filter(c => avaliarCandidato(c));
    const inaptos = candidatos.filter(c => !avaliarCandidato(c));

    const maiorIdade = candidatos.filter(c => c.idade > 30);
    const maiorVoo = candidatos.filter(c => c.horasVoo > 2000);
    const maiorPsico = candidatos.filter(c => c.notaPsico > 8);

    // Aptos
    const aptosColumn = document.getElementById("aptosColumn");
    aptosColumn.innerHTML = aptos.length > 0
        ? aptos.map(c => `
            <div class="candidate-item">
                <strong>${c.nome}</strong>
                <small>Idade: ${c.idade} | Voo: ${c.horasVoo}h | Psico: ${c.notaPsico}</small>
            </div>
        `).join("")
        : '<div class="empty-message">Nenhum candidato apto</div>';

    // Inaptos
    const inaptosColumn = document.getElementById("inaptosColumn");
    inaptosColumn.innerHTML = inaptos.length > 0
        ? inaptos.map(c => `
            <div class="candidate-item">
                <strong>${c.nome}</strong>
                <small>Idade: ${c.idade} | Voo: ${c.horasVoo}h | Psico: ${c.notaPsico}</small>
            </div>
        `).join("")
        : '<div class="empty-message">Nenhum candidato inapto</div>';

    // Idade > 30
    document.getElementById("maiorIdadeColumn").innerHTML =
        maiorIdade.map(c => `
            <div class="candidate-item">
                <strong>${c.nome}</strong>
                <small>Idade: ${c.idade}</small>
            </div>
        `).join("");

    // Voo > 2000
    document.getElementById("maiorVooColumn").innerHTML =
        maiorVoo.map(c => `
            <div class="candidate-item">
                <strong>${c.nome}</strong>
                <small>Voo: ${c.horasVoo}h</small>
            </div>
        `).join("");

    // Psico > 8
    document.getElementById("maiorPsicoColumn").innerHTML =
        maiorPsico.map(c => `
            <div class="candidate-item">
                <strong>${c.nome}</strong>
                <small>Psico: ${c.notaPsico}</small>
            </div>
        `).join("");

    // Estatísticas
    const total = candidatos.length;
    const taxaAprovacao = ((aptos.length / total) * 100).toFixed(1);
    const idadeMedia = (candidatos.reduce((s, c) => s + c.idade, 0) / total).toFixed(1);
    const vooMedia = (candidatos.reduce((s, c) => s + c.horasVoo, 0) / total).toFixed(0);

    document.getElementById("totalCandidatos").innerHTML = total;
    document.getElementById("taxaAprovacao").innerHTML = taxaAprovacao + "%";
    document.getElementById("idadeMedia").innerHTML = idadeMedia;
    document.getElementById("vooMedia").innerHTML = vooMedia;

    console.log(`Resultados exibidos: ${aptos.length} aptos, ${inaptos.length} inaptos`);

    
}