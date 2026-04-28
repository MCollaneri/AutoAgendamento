const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const agenda = {
    "09:00": "Disponível",
    "10:00": "Ocupado",
    "11:00": "Disponível",
    "14:00": "Disponível"
};

// Lista atualizada conforme sua correção
const servicosDisponiveis = [
    "Consulta Clínica", "Consulta Odontológica", "Vacinação", 
    "Exames de Sangue", "Ultrassom", "Raio-X", 
    "Ecocardiograma", "Eletrocardiograma", "Tratamento Odontológico"
];

function iniciarSistema() {
    console.log("\n==================================");
    console.log("   SISTEMA DE AGENDAMENTO VET");
    console.log("==================================");

    rl.question("Nome do Responsável: ", (responsavel) => {
        rl.question("Nome do Pet: ", (pet) => {
            console.log("\nOpções: " + servicosDisponiveis.join(" | "));
            rl.question("\nQual agendamento quer fazer? ", (escolha) => {
                
                const servico = servicosDisponiveis.find(
                    s => s.toLowerCase() === escolha.toLowerCase()
                );

                if (!servico) {
                    console.log("❌ Erro: Serviço não encontrado na lista.");
                    rl.close();
                    return;
                }

                rl.question("Horário desejado (ex: 09:00): ", (horario) => {
                    verificarEAgendar(responsavel, pet, servico, horario);
                });
            });
        });
    });
}

function verificarEAgendar(responsavel, pet, servico, horario) {
    if (agenda[horario] === "Ocupado") {
        console.log(`\n❌ O horário das ${horario} já está ocupado.`);
        const disponiveis = Object.keys(agenda).filter(h => agenda[h] === "Disponível");
        const proximo = disponiveis[0];

        if (proximo) {
            rl.question(`💡 Sugestão: Temos vaga às ${proximo}. Aceita? (S/N): `, (resp) => {
                if (resp.toUpperCase() === 'S') {
                    confirmar(responsavel, pet, servico, proximo);
                } else {
                    console.log("\nAgendamento não realizado.");
                    rl.close();
                }
            });
        } else {
            console.log("😔 Sem outros horários para hoje.");
            rl.close();
        }
    } else if (!agenda[horario]) {
        console.log(`\n❓ Horário ${horario} inválido.`);
        rl.close();
    } else {
        confirmar(responsavel, pet, servico, horario);
    }
}

function confirmar(responsavel, pet, servico, horarioFinal) {
    agenda[horarioFinal] = "Ocupado";
    console.log(`\n✅ AGENDAMENTO CONFIRMADO!`);
    console.log(`----------------------------------`);
    console.log(`Paciente: ${pet}`);
    console.log(`Serviço: ${servico}`);
    console.log(`Horário: ${horarioFinal}h`);
    console.log(`Responsável: ${responsavel}`);

    // Regras de Orientações Específicas
    if (servico === "Exames de Sangue" || servico === "Ultrassom") {
        console.log(`\n⚠️ ORIENTAÇÃO: Jejum alimentar de 8h.`);
    } else if (servico === "Tratamento Odontológico") {
        console.log(`\n⚠️ ORIENTAÇÃO: Favor trazer um cobertor para o pós-procedimento.`);
    }

    console.log(`----------------------------------`);
    rl.close();
}

iniciarSistema();