
/*
 * SchoolLink HXV — horários 2026
 * Tabela completa, identificação automática da turma,
 * lista de professores, popup de imagens e navegação.
 * Proteção de acesso com Supabase Auth.
 * Sem funções de tema, menu ou pesquisa.
 */

// ==========================================
// PROTEÇÃO DE ACESSO — SUPABASE AUTH
// HORÁRIOS, CARDÁPIO E GESTÃO
// ==========================================

function paginaPrecisaDeLogin() {
    const pagina = (
        window.location.pathname.split("/").pop() || "index.html"
    ).toLowerCase();

    return [
        "horarios.html",
        "cardapio.html",
        "gestao.html"
    ].includes(pagina);
}

// Aguarda o cliente Supabase ficar disponível.
async function aguardarSupabase(tempoMaximo = 8000) {
    const inicio = Date.now();

    while (
        !window.schoollinkSupabase &&
        Date.now() - inicio < tempoMaximo
    ) {
        await new Promise(resolve => setTimeout(resolve, 100));
    }

    return window.schoollinkSupabase || null;
}

// Quadrinho exibido para visitantes não autenticados.
function exibirAvisoLogin() {
    document.documentElement.style.visibility = "visible";

    document.body.innerHTML = `
        <main class="acesso-bloqueado">
            <section class="acesso-bloqueado-card">
                <div class="acesso-bloqueado-icone">🔒</div>

                <h2>Você precisa estar logado!</h2>

                <p>
                    Para acessar esta página, entre na sua conta
                    do SchoolLink.
                </p>

                <a href="alunos.html" class="acesso-bloqueado-botao">
                    Faça login aqui!
                </a>
            </section>
        </main>

        <style>
            .acesso-bloqueado {
                min-height: 100vh;
                width: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
                box-sizing: border-box;
                background: #f4f6fb;
                font-family: Arial, sans-serif;
            }

            .acesso-bloqueado-card {
                width: 100%;
                max-width: 390px;
                padding: 35px 25px;
                box-sizing: border-box;
                text-align: center;
                background: #ffffff;
                border-radius: 18px;
                box-shadow: 0 8px 30px rgba(0, 0, 0, 0.10);
            }

            .acesso-bloqueado-icone {
                font-size: 44px;
                margin-bottom: 15px;
            }

            .acesso-bloqueado-card h2 {
                color: #202b45;
                font-size: 23px;
                margin: 0 0 12px;
            }

            .acesso-bloqueado-card p {
                color: #667085;
                font-size: 15px;
                line-height: 1.6;
                margin: 0 0 25px;
            }

            .acesso-bloqueado-botao {
                display: inline-block;
                padding: 13px 24px;
                border-radius: 9px;
                background: #3157d5;
                color: #ffffff;
                text-decoration: none;
                font-weight: bold;
                transition: background 0.2s ease;
            }

            .acesso-bloqueado-botao:hover {
                background: #2444b5;
            }
        </style>
    `;
}

// Verifica se existe uma sessão autenticada.
async function verificarAcessoHorarios() {
    const supabase = await aguardarSupabase();

    if (!supabase) {
        console.error("Cliente Supabase não encontrado.");
        exibirAvisoLogin();
        return null;
    }

    try {
        const {
            data: { session },
            error
        } = await supabase.auth.getSession();

        if (error || !session) {
            exibirAvisoLogin();
            return null;
        }

        return {
            supabase,
            user: session.user
        };

    } catch (error) {
        console.error("Erro ao verificar autenticação:", error);
        exibirAvisoLogin();
        return null;
    }
}

// ==========================================
// HORÁRIOS 2026
// ==========================================

const horarios = {
    "1AA": {
        "SEG": [["Biol.", "Manuela"], ["Inglês", "Lucas"], ["Quím.", "Marcela"], ["Ed. Fís.", "Daniel"], ["Geog.", "Paulo"], ["Hist.", "Iara"], ["Ed. Tecnológica", "Marcelo"], ["Recomp. Mat.", "Sem professor"], ["", ""]],
        "TER": [["Gestão Pública", "Alexandre"], ["Gestão Pública", "Alexandre"], ["Teoria Adm.", "Jorge"], ["Teoria Adm.", "Jorge"], ["Orient. Acadêmica", "Francisco"], ["Mat.", "Joelson"], ["Mat.", "Joelson"], ["Recomp. Mat.", "Leonardo"], ["", ""]],
        "QUA": [["Física", "Ricardo"], ["Física", "Ricardo"], ["Port.", "Ana"], ["Direito Empres.", "Jorge"], ["Direito Empres.", "Jorge"], ["Hist.", "Iara"], ["Biol.", "Manuela"], ["Esp.", "David"], ["", ""]],
        "QUI": [["Metod. Trab. Cient.", "Lula"], ["Port.", "Ana"], ["Port.", "Ana"], ["Sociol.", "Aline"], ["Inglês", "Lucas"], ["Projeto Vida", "Iara"], ["Filos.", "Joacir"], ["Recomp. Port.", "Sem professor"], ["", ""]],
        "SEX": [["Recomp. Port.", "Sem professor"], ["Ed. Tecnológica", "Marcelo"], ["Geog.", "Paulo"], ["Filos.", "Joacir"], ["Arte", "Lula"], ["Empreendedorismo", "Rosallynny"], ["Quím.", "Marcela"], ["Mat.", "Joelson"], ["", ""]]
    },

    "1AI": {
        "SEG": [["Geog.", "Paulo"], ["Biol.", "Manuela"], ["Arquit. Comp.", "Pedro"], ["Arquit. Comp.", "Pedro"], ["Hist.", "Francisco"], ["Recomp. Mat.", "Joelson"], ["Projeto Vida", "Iara"], ["Ed. Fís.", "Daniel"], ["", ""]],
        "TER": [["Fund. Redes", "Pedro"], ["Fund. Redes", "Pedro"], ["Geog.", "Paulo"], ["Inglês", "Lucas"], ["Biol.", "Manuela"], ["Física", "Ricardo"], ["Física", "Ricardo"], ["Recomp. Port.", "Sem professor"], ["", ""]],
        "QUA": [["Quím.", "Marcela"], ["Port.", "Ana"], ["Sociol.", "Aline"], ["Lógica Prog.", "Wendell"], ["Lógica Prog.", "Wendell"], ["Recomp. Mat.", "Sem professor"], ["Esp.", "David"], ["Mat.", "Joelson"], ["", ""]],
        "QUI": [["Hist.", "Francisco"], ["Filos.", "Joacir"], ["Inglês", "Lucas"], ["Ed. Tecnológica", "Jeanne"], ["Ed. Tecnológica", "Jeanne"], ["Mat.", "Joelson"], ["Mat.", "Joelson"], ["Metod. Trab. Cient.", "Lula"], ["", ""]],
        "SEX": [["Arte", "Lula"], ["Port.", "Ana"], ["Port.", "Ana"], ["Quím.", "Marcela"], ["Orient. Acadêmica", "Iara"], ["Filos.", "Joacir"], ["Empreendedorismo", "Rosallynny"], ["Recomp. Port.", "Sem professor"], ["", ""]]
    },

    "1BA": {
        "SEG": [["Inglês", "Lucas"], ["Hist.", "Iara"], ["Hist.", "Iara"], ["Ed. Tecnológica", "Marcelo"], ["Recomp. Port.", "Sem professor"], ["Quím.", "Marcela"], ["Esp.", "David"], ["Mat.", "Joelson"], ["", ""]],
        "TER": [["Direito Empres.", "Jorge"], ["Direito Empres.", "Jorge"], ["Projeto Vida", "Iara"], ["Ed. Fís.", "Daniel"], ["Inglês", "Lucas"], ["Biol.", "Manuela"], ["Geog.", "Paulo"], ["Recomp. Mat.", "Sem professor"], ["", ""]],
        "QUA": [["Port.", "Ana"], ["Biol.", "Manuela"], ["Gestão Pública", "Alexandre"], ["Gestão Pública", "Alexandre"], ["Ed. Tecnológica", "Marcelo"], ["Mat.", "Joelson"], ["Mat.", "Joelson"], ["Recomp. Port.", "Sem professor"], ["", ""]],
        "QUI": [["Filos.", "Joacir"], ["Orient. Acadêmica", "Francisco"], ["Sociol.", "Aline"], ["Teoria Adm.", "Jorge"], ["Teoria Adm.", "Jorge"], ["Metod. Trab. Cient.", "Lula"], ["Arte", "Lula"], ["Empreendedorismo", "Rosallynny"], ["", ""]],
        "SEX": [["Física", "Ricardo"], ["Física", "Ricardo"], ["Recomp. Mat.", "Leonardo"], ["Port.", "Ana"], ["Port.", "Ana"], ["Quím.", "Marcela"], ["Geog.", "Paulo"], ["Filos.", "Joacir"], ["", ""]]
    },

    "1BI": {
        "SEG": [["Ed. Fís.", "Daniel"], ["Hist.", "Francisco"], ["Biol.", "Manuela"], ["Orient. Acadêmica", "Paulo"], ["Quím.", "Marcela"], ["Inglês", "Lucas"], ["Recomp. Mat.", "Sem professor"], ["Esp.", "David"], ["", ""]],
        "TER": [["Geog.", "Paulo"], ["Lógica Prog.", "Wendell"], ["Lógica Prog.", "Wendell"], ["Sociol.", "Aline"], ["Fund. Redes", "Pedro"], ["Fund. Redes", "Pedro"], ["Biol.", "Manuela"], ["Mat.", "Joelson"], ["", ""]],
        "QUA": [["Arte", "Lula"], ["Metod. Trab. Cient.", "Lula"], ["Arquit. Comp.", "Pedro"], ["Arquit. Comp.", "Pedro"], ["Hist.", "Francisco"], ["Recomp. Port.", "Sem professor"], ["Filos.", "Joacir"], ["Inglês", "Lucas"], ["", ""]],
        "QUI": [["Projeto Vida", "Iara"], ["Geog.", "Paulo"], ["Filos.", "Joacir"], ["Port.", "Ana"], ["Port.", "Ana"], ["Física", "Ricardo"], ["Física", "Ricardo"], ["Recomp. Mat.", "Joelson"], ["", ""]],
        "SEX": [["Port.", "Ana"], ["Recomp. Port.", "Sem professor"], ["Quím.", "Marcela"], ["Ed. Tecnológica", "Jeanne"], ["Ed. Tecnológica", "Jeanne"], ["Mat.", "Joelson"], ["Mat.", "Joelson"], ["Empreendedorismo", "Rosallynny"], ["", ""]]
    },

    "2AA": {
        "SEG": [["Mat. Financeira", "Alexandre"], ["Mat. Financeira", "Alexandre"], ["Planej. Estrat.", "Daniel"], ["Empreendedorismo", "Daniel"], ["Empreendedorismo", "Daniel"], ["Comp. Curricular I", "Paulo"], ["Comp. Curricular I", "Paulo"], ["Mat.", "Leonardo"], ["Biol.", "Marcelo"]],
        "TER": [["Metod. Trab. Cient.", "Lucas"], ["Planej. Estrat.", "Daniel"], ["Planej. Estrat.", "Daniel"], ["Sistema Inf.", "Wendell"], ["Sistema Inf.", "Wendell"], ["Gestão Financ.", "Jorge"], ["Gestão Financ.", "Jorge"], ["Ed. Fís.", "Daniel"], ["Recomp. Mat.", "Joelson"]],
        "QUA": [["Práticas Exper.", "Manuela"], ["Sociol.", "Aline"], ["Hist.", "Francisco"], ["Port.", "Ana"], ["Port.", "Ana"], ["Física", "Ricardo"], ["Física", "Ricardo"], ["Filos.", "Joacir"], ["Esp.", "David"]],
        "QUI": [["Port.", "Ana"], ["Arte", "Lula"], ["Geog.", "Paulo"], ["Hist.", "Francisco"], ["Quím.", "Sem professor"], ["Mat.", "Leonardo"], ["Mat.", "Leonardo"], ["Recomp. Port.", "David"], ["Filos.", "Joacir"]],
        "SEX": [["Comp. Curricular II", "Manuela"], ["Comp. Curricular II", "Manuela"], ["Sociol.", "Aline"], ["Orient. Acadêmica", "Lula"], ["Inglês", "Lucas"], ["Geog.", "Paulo"], ["Biol.", "Marcelo"], ["Redação", "Sem professor"], ["Quím.", "Sem professor"]]
    },

    "2AI": {
        "SEG": [["Banco Dados", "Pedro"], ["Banco Dados", "Pedro"], ["Inglês", "Lucas"], ["Prog. WEB", "Wendell"], ["Prog. WEB", "Wendell"], ["Práticas Exper.", "Manuela"], ["Recomp. Mat.", "Joelson"], ["Biol.", "Marcelo"], ["Esp.", "David"]],
        "TER": [["Sociol.", "Aline"], ["Hist.", "Francisco"], ["Segurança Inf.", "Pedro"], ["Segurança Inf.", "Pedro"], ["Ed. Fís.", "Daniel"], ["Mat.", "Leonardo"], ["Mat.", "Leonardo"], ["Geog.", "Paulo"], ["Recomp. Port.", "David"]],
        "QUA": [["Sociol.", "Aline"], ["Port.", "Eber"], ["Port.", "Eber"], ["Biol.", "Marcelo"], ["Geog.", "Paulo"], ["Filos.", "Joacir"], ["Quím.", "Marcela"], ["Empreendedorismo", "Rosallynny"], ["Empreendedorismo", "Rosallynny"]],
        "QUI": [["Comp. Curricular I", "Lucas"], ["Comp. Curricular I", "Lucas"], ["Hist.", "Francisco"], ["Redação", "Sem professor"], ["Filos.", "Joacir"], ["Prog. Estr. e OO", "Jeanne"], ["Prog. Estr. e OO", "Jeanne"], ["Física", "Ricardo"], ["Física", "Ricardo"]],
        "SEX": [["Prog. Estr. e OO", "Jeanne"], ["Arte", "Lula"], ["Orient. Acadêmica", "Lula"], ["Comp. Curricular II", "Francisco"], ["Comp. Curricular II", "Francisco"], ["Mat.", "Leonardo"], ["Port.", "Eber"], ["Metod. Trab. Cient.", "Lucas"], ["Quím.", "Marcela"]]
    },

    "2BA": {
        "SEG": [["Empreendedorismo", "Daniel"], ["Empreendedorismo", "Daniel"], ["Metod. Trab. Cient.", "Alexandre"], ["Hist.", "Francisco"], ["Sociol.", "Aline"], ["Sistema Inf.", "Wendell"], ["Sistema Inf.", "Wendell"], ["Planej. Estrat.", "Daniel"], ["Planej. Estrat.", "Daniel"]],
        "TER": [["Planej. Estrat.", "Daniel"], ["Sociol.", "Aline"], ["Mat. Financeira", "Alexandre"], ["Mat. Financeira", "Alexandre"], ["Biol.", "Marcelo"], ["Ed. Fís.", "Daniel"], ["Recomp. Port.", "David"], ["Práticas Exper.", "Manuela"], ["Mat.", "Leonardo"]],
        "QUA": [["Comp. Curricular II", "Francisco"], ["Comp. Curricular II", "Francisco"], ["Quím.", "Sem professor"], ["Comp. Curricular I", "Lucas"], ["Comp. Curricular I", "Lucas"], ["Mat.", "Leonardo"], ["Mat.", "Leonardo"], ["Arte", "Lula"], ["Recomp. Mat.", "Joelson"]],
        "QUI": [["Gestão Financ.", "Jorge"], ["Gestão Financ.", "Jorge"], ["Biol.", "Marcelo"], ["Filos.", "Joacir"], ["Quím.", "Sem professor"], ["Geog.", "Paulo"], ["Esp.", "David"], ["Port.", "Ana"], ["Orient. Acadêmica", "Lula"]],
        "SEX": [["Inglês", "Lucas"], ["Redação", "Sem professor"], ["Hist.", "Francisco"], ["Física", "Ricardo"], ["Física", "Ricardo"], ["Port.", "Ana"], ["Port.", "Ana"], ["Geog.", "Paulo"], ["Filos.", "Joacir"]]
    },

    "2BI": {
        "SEG": [["Prog. WEB", "Wendell"], ["Prog. WEB", "Wendell"], ["Hist.", "Francisco"], ["Sociol.", "Aline"], ["Práticas Exper.", "Marcelo"], ["Ed. Fís.", "Daniel"], ["Segurança Inf.", "Pedro"], ["Segurança Inf.", "Pedro"], ["Metod. Trab. Cient.", "Iara"]],
        "TER": [["Comp. Curricular II", "Manuela"], ["Comp. Curricular II", "Manuela"], ["Hist.", "Francisco"], ["Comp. Curricular I", "Iara"], ["Comp. Curricular I", "Iara"], ["Geog.", "Paulo"], ["Biol.", "Marcelo"], ["Recomp. Port.", "David"], ["Inglês", "Lucas"]],
        "QUA": [["Banco Dados", "Pedro"], ["Banco Dados", "Pedro"], ["Orient. Acadêmica", "Lula"], ["Física", "Ricardo"], ["Física", "Ricardo"], ["Empreendedorismo", "Rosallynny"], ["Empreendedorismo", "Rosallynny"], ["Port.", "Eber"], ["Quím.", "Marcela"]],
        "QUI": [["Mat.", "Leonardo"], ["Mat.", "Leonardo"], ["Prog. Estr. e OO", "Jeanne"], ["Arte", "Lula"], ["Sociol.", "Aline"], ["Filos.", "Joacir"], ["Redação", "Ana"], ["Geog.", "Paulo"], ["Esp.", "David"]],
        "SEX": [["Mat.", "Leonardo"], ["Prog. Estr. e OO", "Jeanne"], ["Prog. Estr. e OO", "Jeanne"], ["Port.", "Eber"], ["Port.", "Eber"], ["Biol.", "Marcelo"], ["Filos.", "Joacir"], ["Quím.", "Marcela"], ["Recomp. Mat.", "Joelson"]]
    },

    "2CI": {
        "SEG": [["Hist.", "Francisco"], ["Sociol.", "Aline"], ["Ed. Fís.", "Daniel"], ["Comp. Curricular II", "Manuela"], ["Comp. Curricular II", "Manuela"], ["Port.", "Eber"], ["Port.", "Eber"], ["Física", "Ricardo"], ["Física", "Ricardo"]],
        "TER": [["Biol.", "Marcelo"], ["Inglês", "Lucas"], ["Práticas Exper.", "Manuela"], ["Mat.", "Leonardo"], ["Mat.", "Leonardo"], ["Esp.", "David"], ["Banco Dados", "Pedro"], ["Banco Dados", "Pedro"], ["Geog.", "Paulo"]],
        "QUA": [["Geog.", "Paulo"], ["Prog. WEB", "Wendell"], ["Prog. WEB", "Wendell"], ["Arte", "Lula"], ["Recomp. Port.", "David"], ["Quím.", "Marcela"], ["Metod. Trab. Cient.", "Iara"], ["Prog. Estr. e OO", "Jeanne"], ["Filos.", "Joacir"]],
        "QUI": [["Prog. Estr. e OO", "Jeanne"], ["Prog. Estr. e OO", "Jeanne"], ["Orient. Acadêmica", "Manuela"], ["Redação", "Sem professor"], ["Hist.", "Francisco"], ["Empreendedorismo", "Rosallynny"], ["Empreendedorismo", "Rosallynny"], ["Mat.", "Leonardo"], ["Recomp. Mat.", "Joelson"]],
        "SEX": [["Biol.", "Marcelo"], ["Quím.", "Marcela"], ["Port.", "Eber"], ["Sociol.", "Aline"], ["Filos.", "Joacir"], ["Comp. Curricular I", "Iara"], ["Comp. Curricular I", "Iara"], ["Segurança Inf.", "Jeanne"], ["Segurança Inf.", "Jeanne"]]
    },

    "3AA": {
        "SEG": [["Biol.", "Marcelo"], ["Port.", "Eber"], ["Port.", "Eber"], ["Quím.", "Marcela"], ["Mét. Téc. Adm.", "Alexandre"], ["Mét. Téc. Adm.", "Alexandre"], ["Proj. Integr.", "Alexandre"], ["Proj. Integr.", "Alexandre"], ["Proj. Integr.", "Joelson"]],
        "TER": [["Esp.", "David"], ["Esp.", "David"], ["Ed. Fís.", "Daniel"], ["Física", "Ricardo"], ["Física", "Ricardo"], ["Práticas Exper.", "Marcelo"], ["Proj. Integr.", "Daniel"], ["Proj. Integr.", "Alexandre"], ["Proj. Integr.", "Sem professor"]],
        "QUA": [["Port.", "Eber"], ["Mat.", "Leonardo"], ["Mat.", "Leonardo"], ["Geog.", "Paulo"], ["Arte", "Lula"], ["TCC", "Jorge"], ["Proj. Integr.", "Alexandre"], ["Proj. Integr.", "Jorge"], ["Proj. Integr.", "Jorge"]],
        "QUI": [["Sociol.", "Aline"], ["Hist.", "Iara"], ["Hist.", "Iara"], ["Inglês", "Lucas"], ["Geog.", "Paulo"], ["Proj. Integr.", "Sem professor"], ["TCC", "Jorge"], ["Proj. Integr.", "Daniel"], ["Proj. Integr.", "Rosallynny"]],
        "SEX": [["Quím.", "Marcela"], ["Mat.", "Leonardo"], ["Filos.", "Joacir"], ["Biol.", "Marcelo"], ["Sociol.", "Aline"], ["Redação", "Eber"], ["Proj. Integr.", "Daniel"], ["Proj. Integr.", "Ricardo"], ["Proj. Integr.", "Ricardo"]]
    },

    "3AI": {
        "SEG": [["Quím.", "Marcela"], ["Geog.", "Paulo"], ["Sociol.", "Aline"], ["Filos.", "Iara"], ["Desenv. Sistemas", "Pedro"], ["Desenv. Sistemas", "Pedro"], ["Proj. Integr.", "Manuela"], ["Proj. Integr.", "Wendell"], ["Proj. Integr.", "Wendell"]],
        "TER": [["Ed. Fís.", "Daniel"], ["Física", "Ricardo"], ["Física", "Ricardo"], ["Esp.", "David"], ["Esp.", "David"], ["Proj. Integr.", "Wendell"], ["Proj. Integr.", "Wendell"], ["Proj. Integr.", "Marcelo"], ["Práticas Exper.", "Marcelo"]],
        "QUA": [["Biol.", "Marcelo"], ["Geog.", "Paulo"], ["Quím.", "Marcela"], ["Port.", "Eber"], ["Port.", "Eber"], ["Proj. Integr.", "Manuela"], ["Proj. Integr.", "Wendell"], ["Proj. Integr.", "Wendell"], ["Proj. Integr.", "Jeanne"]],
        "QUI": [["Biol.", "Marcelo"], ["Sociol.", "Aline"], ["Mat.", "Leonardo"], ["Hist.", "Iara"], ["Arte", "Lula"], ["Redação", "Ana"], ["Proj. Integr.", "Marcelo"], ["Proj. Integr.", "Jeanne"], ["Proj. Integr.", "Jeanne"]],
        "SEX": [["Port.", "Eber"], ["Inglês", "Lucas"], ["Hist.", "Iara"], ["Mat.", "Leonardo"], ["Mat.", "Leonardo"], ["TCC", "Jeanne"], ["TCC", "Jeanne"], ["Proj. Integr.", "Marcelo"], ["Proj. Integr.", "Marcelo"]]
    },

    "3BA": {
        "SEG": [["Sociol.", "Aline"], ["Ed. Fís.", "Daniel"], ["Biol.", "Marcelo"], ["Port.", "Eber"], ["Port.", "Eber"], ["Proj. Integr.", "Daniel"], ["Proj. Integr.", "Lucas"], ["Proj. Integr.", "Lucas"], ["Proj. Integr.", "Alexandre"]],
        "TER": [["Mat.", "Leonardo"], ["Mat.", "Leonardo"], ["Esp.", "David"], ["Geog.", "Paulo"], ["Mét. Téc. Adm.", "Alexandre"], ["Mét. Téc. Adm.", "Alexandre"], ["Proj. Integr.", "Alexandre"], ["Proj. Integr.", "Jorge"], ["Proj. Integr.", "Jorge"]],
        "QUA": [["Mat.", "Leonardo"], ["Quím.", "Marcela"], ["Biol.", "Marcelo"], ["Esp.", "David"], ["Sociol.", "Aline"], ["Proj. Integr.", "Alexandre"], ["TCC", "Jorge"], ["Práticas Exper.", "Manuela"], ["Redação", "Eber"]],
        "QUI": [["Física", "Ricardo"], ["Física", "Ricardo"], ["Arte", "Lula"], ["Geog.", "Paulo"], ["Hist.", "Iara"], ["TCC", "Jorge"], ["Proj. Integr.", "Daniel"], ["Proj. Integr.", "Sem professor"], ["Proj. Integr.", "Sem professor"]],
        "SEX": [["Filos.", "Joacir"], ["Port.", "Eber"], ["Inglês", "Lucas"], ["Hist.", "Iara"], ["Quím.", "Marcela"], ["Proj. Integr.", "Lucas"], ["Proj. Integr.", "Lucas"], ["Proj. Integr.", "Daniel"], ["Proj. Integr.", "Rosallynny"]]
    }
};

// ==========================================
// NOMES DAS TURMAS
// ==========================================

const nomesTurmas = {
    "1AA": "1º A Administração",
    "1AI": "1º A Informática",
    "1BA": "1º B Administração",
    "1BI": "1º B Informática",
    "2AA": "2º A Administração",
    "2AI": "2º A Informática",
    "2BA": "2º B Administração",
    "2BI": "2º B Informática",
    "2CI": "2º C Informática",
    "3AA": "3º A Administração",
    "3AI": "3º A Informática",
    "3BA": "3º B Administração"
};

// ==========================================
// SELETOR DE TURMAS
// ==========================================

function preencherSeletorTurmas() {
    const turmaSelect = document.getElementById("Turma");

    if (!turmaSelect) return;

    Object.keys(horarios).forEach(codigo => {
        const existe = Array.from(turmaSelect.options)
            .some(option => option.value === codigo);

        if (!existe) {
            const option = document.createElement("option");

            option.value = codigo;
            option.textContent = nomesTurmas[codigo] || codigo;

            turmaSelect.appendChild(option);
        }
    });
}

// ==========================================
// EXIBIÇÃO DA TABELA DE HORÁRIOS
// ==========================================

function tabHorario() {
    const turmaSelect = document.getElementById("Turma");
    const diaSelect = document.getElementById("dia");
    const tableContainer = document.getElementById("table-conteiner");

    if (!turmaSelect || !diaSelect || !tableContainer) return;

    preencherSeletorTurmas();

    const turma = turmaSelect.value;
    const dia = diaSelect.value;
    const aulas = horarios[turma]?.[dia];

    tableContainer.innerHTML = "";
    tableContainer.classList.add("table-conteiner");

    if (!aulas) {
        tableContainer.textContent =
            "Selecione uma turma e um dia para visualizar o horário.";
        return;
    }

    const table = document.createElement("table");
    table.classList.add("tabela-horario");

    tableContainer.appendChild(table);

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    const horarioHeader = document.createElement("th");
    horarioHeader.textContent = "Horário";

    const aulaHeader = document.createElement("th");
    aulaHeader.textContent = "Disciplina — Professor";

    headerRow.append(horarioHeader, aulaHeader);

    thead.appendChild(headerRow);
    table.appendChild(thead);

    const periodos = [
        "07:30–08:20",
        "08:20–09:10",
        "09:10–10:00",
        "10:20–11:10",
        "11:10–12:00",
        "13:20–14:10",
        "14:10–15:00",
        "15:20–16:10",
        "16:10–17:00"
    ];

    const intervalos = {
        3: "INTERVALO — 10:00 às 10:20",
        5: "ALMOÇO — 12:00 às 13:20",
        7: "INTERVALO — 15:00 às 15:20"
    };

    aulas.forEach(([disciplina, professor], index) => {

        if (intervalos[index]) {
            const breakRow = document.createElement("tr");
            const breakCell = document.createElement("td");

            breakCell.colSpan = 2;
            breakCell.textContent = intervalos[index];
            breakCell.classList.add("intervalo-horario");

            breakRow.appendChild(breakCell);
            table.appendChild(breakRow);
        }

        const tr = document.createElement("tr");
        const periodoCell = document.createElement("td");
        const aulaCell = document.createElement("td");

        periodoCell.textContent =
            `${index + 1}º horário — ${periodos[index]}`;

        periodoCell.classList.add("periodo-horario");

        if (!disciplina) {
            aulaCell.textContent = "Sem aula";

        } else {
            aulaCell.textContent =
                professor && professor !== "Sem professor"
                    ? `${disciplina} — ${professor}`
                    : professor === "Sem professor"
                        ? `${disciplina} — Sem professor designado`
                        : disciplina;

            const nomeClasse = (professor || "")
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[^a-zA-Z0-9_-]/g, "");

            if (nomeClasse) {
                aulaCell.classList.add(nomeClasse);
            }

            if (disciplina.toLowerCase().includes("práticas")) {
                aulaCell.classList.add("Práticas");
            }

            if (disciplina.toLowerCase().includes("projet")) {
                aulaCell.classList.add("PROJETO-INTEGRADOR");
            }

            if (professor === "Sem professor") {
                aulaCell.classList.add("sem-professor");
            }
        }

        tr.append(periodoCell, aulaCell);
        table.appendChild(tr);
    });

    const selectorContainer = document.getElementById("select-cont");

    if (selectorContainer) {
        selectorContainer.style.animation =
            "deladin 0.5s ease-out forwards";
    }
}

// ==========================================
// NORMALIZAÇÃO DOS IDENTIFICADORES DE TURMA
// ==========================================

function normalizarTurmaHorario(valor) {
    if (!valor) return "";

    const turma = String(valor)
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^A-Z0-9]/g, "");

    const match = turma.match(
        /^(1|2|3)([ABC])(ADMINISTRACAO|ADM|INFORMATICA|INFO|A|I)$/
    );

    if (!match) return "";

    const serie = match[1];
    const letra = match[2];
    const curso = match[3];

    const tipo = ["INFO", "INFORMATICA", "I"].includes(curso)
        ? "I"
        : "A";

    return `${serie}${letra}${tipo}`;
}

// ==========================================
// CARREGAMENTO AUTOMÁTICO DA TURMA DO ALUNO
// ==========================================

async function carregarHorarioDaTurmaDoAluno(
    supabase,
    user
) {
    const turmaSelect = document.getElementById("Turma");
    const diaSelect = document.getElementById("dia");

    if (!turmaSelect || !diaSelect) return;

    try {
        const { data: perfil, error } = await supabase
            .from("perfis")
            .select("papel, turma")
            .eq("id", user.id)
            .single();

        if (error || !perfil) {
            console.error("Erro ao consultar perfil:", error);
            return;
        }

        // Professores e gestores mantêm a seleção manual.
        if (perfil.papel !== "aluno") return;

        const turma = normalizarTurmaHorario(perfil.turma);

        if (
            !turma ||
            !horarios[turma] ||
            !Array.from(turmaSelect.options)
                .some(option => option.value === turma)
        ) {
            console.error(
                "Turma não encontrada nos horários:",
                perfil.turma
            );
            return;
        }

        turmaSelect.value = turma;

        // Seleciona o dia atual.
        // Nos finais de semana, abre segunda-feira.
        const dias = [
            "DOM", "SEG", "TER", "QUA",
            "QUI", "SEX", "SAB"
        ];

        const diaAtual = dias[new Date().getDay()];

        diaSelect.value = [
            "SEG", "TER", "QUA", "QUI", "SEX"
        ].includes(diaAtual)
            ? diaAtual
            : "SEG";

        tabHorario();

    } catch (error) {
        console.error(
            "Não foi possível carregar a turma do estudante:",
            error
        );
    }
}

// ==========================================
// INICIALIZAÇÃO DAS PÁGINAS
// ==========================================

document.addEventListener("DOMContentLoaded", async () => {

    const paginaProtegida = paginaPrecisaDeLogin();

    // Verifica autenticação em horários, cardápio e gestão.
    if (paginaProtegida) {
        const acesso = await verificarAcessoHorarios();

        // O aviso já foi exibido. Interrompe a inicialização.
        if (!acesso) return;

        const pagina = (
            window.location.pathname.split("/").pop() || ""
        ).toLowerCase();

        // Cardápio e gestão não precisam executar funções
        // específicas da página de horários.
        if (
            pagina === "cardapio.html" ||
            pagina === "gestao.html"
        ) {
            document.documentElement.style.visibility = "visible";
            return;
        }

        // Inicialização da página de horários.
        const { supabase, user } = acesso;

        const turmaSelect = document.getElementById("Turma");
        const diaSelect = document.getElementById("dia");

        preencherSeletorTurmas();

        if (turmaSelect) {
            turmaSelect.addEventListener("change", tabHorario);
        }

        if (diaSelect) {
            diaSelect.addEventListener("change", tabHorario);
        }

        await carregarHorarioDaTurmaDoAluno(supabase, user);

        document.documentElement.style.visibility = "visible";

        // Exibe a tabela caso não seja aluno ou não tenha
        // sido possível carregar uma turma automaticamente.
        if (
            turmaSelect &&
            diaSelect &&
            !turmaSelect.value
        ) {
            tabHorario();
        }

    } else {
        // Páginas não protegidas não dependem do Supabase.
        document.documentElement.style.visibility = "visible";
    }
});

// ==========================================
// LISTA DE PROFESSORES
// ==========================================

const professores = [
    { nome: "Alexandre", disciplina: "Gestão Pública, Matemática Financeira, Planejamento Estratégico, Metodologia do Trabalho Científico, Métodos e Técnicas Administrativas, Gestão Financeira", url: "gestao.html#alexandre" },
    { nome: "Aline", disciplina: "Sociologia", url: "gestao.html#aline" },
    { nome: "Ana", disciplina: "Português, Redação", url: "gestao.html#ana" },
    { nome: "Daniel", disciplina: "Educação Física, Planejamento Estratégico, Empreendedorismo, Projeto Integrador", url: "gestao.html#daniel" },
    { nome: "David", disciplina: "Espanhol", url: "gestao.html#david" },
    { nome: "Eber", disciplina: "Português, Redação", url: "gestao.html#eber" },
    { nome: "Francisco", disciplina: "História, Segurança da Informação, Competência Curricular II", url: "gestao.html#francisco" },
    { nome: "Iara", disciplina: "História, Projeto de Vida, Orientação Acadêmica, Competência Curricular I", url: "gestao.html#iara" },
    { nome: "Jeanne", disciplina: "Programação Estruturada e Orientada a Objetos, Segurança da Informação", url: "gestao.html#jeanne" },
    { nome: "Joelson", disciplina: "Matemática, Recomposição de Matemática", url: "gestao.html#joelson" },
    { nome: "Joacir", disciplina: "Filosofia", url: "gestao.html#joacir" },
    { nome: "Jorge", disciplina: "Direito Empresarial, Teoria Administrativa, Gestão Financeira, TCC, Projeto Integrador", url: "gestao.html#jorge" },
    { nome: "Leonardo", disciplina: "Matemática", url: "gestao.html#leonardo" },
    { nome: "Lula", disciplina: "Arte, Metodologia do Trabalho Científico, Orientação Acadêmica", url: "gestao.html#lula" },
    { nome: "Lucas", disciplina: "Inglês, Metodologia do Trabalho Científico", url: "gestao.html#lucas" },
    { nome: "Manuela", disciplina: "Biologia, Práticas Experimentais, Competência Curricular II", url: "gestao.html#manuela" },
    { nome: "Marcela", disciplina: "Química", url: "gestao.html#marcela" },
    { nome: "Marcelo", disciplina: "Biologia, Educação Tecnológica, Geografia, Práticas Experimentais", url: "gestao.html#marcelo" },
    { nome: "Paulo", disciplina: "Geografia, Orientação Acadêmica", url: "gestao.html#paulo" },
    { nome: "Pedro", disciplina: "Arquitetura de Computadores, Fundamentos de Redes, Banco de Dados", url: "gestao.html#pedro" },
    { nome: "Ricardo", disciplina: "Física", url: "gestao.html#ricardo" },
    { nome: "Rosallynny", disciplina: "Empreendedorismo", url: "gestao.html#rosallynny" },
    { nome: "Wendell", disciplina: "Programação Web, Lógica de Programação, Sistemas de Informação", url: "gestao.html#wendell" }
];

// ==========================================
// POPUP DAS IMAGENS DOS PROFESSORES
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    const popup = document.getElementById("popup");
    const popupImg = document.getElementById("popup-img");
    const caption = document.getElementById("popup-caption");

    if (!popup || !popupImg || !caption) return;

    document.querySelectorAll(".professor-image").forEach(img => {

        img.addEventListener("click", () => {
            popup.style.display = "flex";
            popupImg.src = img.src;
            caption.innerHTML = img.alt || "";
        });

    });

    popup.addEventListener("click", (e) => {
        if (e.target !== popupImg) {
            popup.style.display = "none";
        }
    });
});

// ==========================================
// NAVEGAÇÃO DESKTOP E MOBILE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const current =
        (location.pathname.split("/").pop() || "index.html")
            .toLowerCase();

    document.querySelectorAll("[data-page]").forEach(link => {

        if (
            (link.getAttribute("data-page") || "").toLowerCase()
            === current
        ) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }

    });
});

// ==========================================
// FECHAR QUADRO DE DIVULGAÇÃO DO ENEM
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const projectCard = document.getElementById("enemProjectCard");
    const closeButton = document.getElementById("closeEnemProject");

    if (!projectCard || !closeButton) return;

    closeButton.addEventListener("click", () => {
        projectCard.style.display = "none";
    });

});
