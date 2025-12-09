/* ---------- Dados demo ---------- */
const demoAdvogado = {
    nome: "Dr. Marcos Fictício",
    oab: "000000-PE",
    email: "marcosficticio@jurcontrol.com",
    telefone: "(81) 99999-9999",
    especialidade: "Direito Civil",
    casosAtivos: 12
};

const demoProcesso = {
    numero: "2025.0001.9988-PE",
    resumo: "Ação de indenização por danos morais.",
    parteContraria: "Empresa XPTO S/A",
    statusCliente: "Em andamento",
    statusAdv: "Aguardando manifestação",
    prioridade: "Alta",
    fase: "Fase de instrução",
    ultimaAtualizacao: "12/02/2025",
    cliente: "João da Silva"
};

/* ---------- Login ---------- */
document.getElementById("roleSelect").addEventListener("change", () => {
    document.getElementById("clienteLogin").classList.toggle("hidden");
    document.getElementById("advLogin").classList.toggle("hidden");
});

document.getElementById("loginBtn").addEventListener("click", () => {
    const role = document.getElementById("roleSelect").value;

    if (role === "cliente") {
        const cpf = document.getElementById("cpf").value.replace(/\D/g,'');
        const senha = document.getElementById("senhaCliente").value;

        if (cpf === "12345678900" && senha === "cliente123") {
            abrirAreaCliente();
        } else {
            alert("CPF ou senha incorretos.");
        }
    } else {
        const oab = document.getElementById("oab").value.replace(/\s/g,'').toUpperCase();
        const senha = document.getElementById("senhaAdv").value;

        if (oab === "OAB000000" && senha === "adv123") {
            abrirAreaAdvogado();
        } else {
            alert("OAB ou senha incorretos.");
        }
    }
});

/* ---------- Área do Cliente ---------- */
function abrirAreaCliente() {
    document.getElementById("advNomeCliente").innerText = demoAdvogado.nome;
    document.getElementById("advOABCliente").innerText = demoAdvogado.oab;
    document.getElementById("advEmailCliente").innerText = demoAdvogado.email;
    document.getElementById("advTelCliente").innerText = demoAdvogado.telefone;

    document.getElementById("procNumeroCliente").innerText = demoProcesso.numero;
    document.getElementById("procResumoCliente").innerText = demoProcesso.resumo;
    document.getElementById("procParteCliente").innerText = demoProcesso.parteContraria;
    document.getElementById("procStatusCliente").innerText = demoProcesso.statusCliente;
    document.getElementById("procFaseCliente").innerText = demoProcesso.fase;
    document.getElementById("procAtualCliente").innerText = demoProcesso.ultimaAtualizacao;

    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("advArea").classList.add("hidden");
    document.getElementById("clienteArea").classList.remove("hidden");
}

/* ---------- Área do Advogado ---------- */
function abrirAreaAdvogado() {
    document.getElementById("advNomePainel").innerText = demoAdvogado.nome;
    document.getElementById("advOABPainel").innerText = demoAdvogado.oab;
    document.getElementById("advCasosPainel").innerText = demoAdvogado.casosAtivos;

    document.getElementById("procClienteAdv").innerText = demoProcesso.cliente;
    document.getElementById("procNumeroAdv").innerText = demoProcesso.numero;
    document.getElementById("procResumoAdv").innerText = demoProcesso.resumo;
    document.getElementById("procStatusAdv").innerText = demoProcesso.statusAdv;
    document.getElementById("procPrioridadeAdv").innerText = demoProcesso.prioridade;
    document.getElementById("procAtualAdv").innerText = demoProcesso.ultimaAtualizacao;

    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("clienteArea").classList.add("hidden");
    document.getElementById("advArea").classList.remove("hidden");
}

/* ---------- Voltar ---------- */
function voltar() {
    document.getElementById("clienteArea").classList.add("hidden");
    document.getElementById("advArea").classList.add("hidden");
    document.getElementById("loginBox").classList.remove("hidden");
}

document.getElementById("voltarClienteBtn").addEventListener("click", voltar);
document.getElementById("voltarAdvBtn").addEventListener("click", voltar);

/* ---------- Extras ---------- */
document.getElementById("contatarAdvBtn").addEventListener("click", () => {
    alert("Mensagem enviada ao advogado (simulação).");
});

document.getElementById("novoEventoBtn").addEventListener("click", () => {
    const titulo = prompt("Título do evento:");
    if (!titulo) return;
    const data = prompt("Data:");
    alert(`Evento '${titulo}' adicionado em ${data} (simulado).`);
});

document.getElementById("exportarPDFBtn").addEventListener("click", () => {
    window.print();
});
