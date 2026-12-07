
/* ==========================================
   SCHOOLLINK HXV — BOTÃO VOLTAR AO TOPO
   Exclusivo para dispositivos móveis
   Rolagem suave com animação personalizada
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Evita criar o botão mais de uma vez
    if (document.getElementById("btnVoltarTopo")) return;

    // ======================================
    // CRIAÇÃO DO BOTÃO
    // ======================================

    const botao = document.createElement("button");

    botao.id = "btnVoltarTopo";
    botao.type = "button";
    botao.setAttribute("aria-label", "Voltar ao topo");

    botao.innerHTML = `
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#ffffff"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
        >
            <path d="M12 19V5"></path>
            <path d="M5 12l7-7 7 7"></path>
        </svg>
    `;

    document.body.appendChild(botao);

    // ======================================
    // ESTILIZAÇÃO
    // ======================================

    const estilo = document.createElement("style");

    estilo.textContent = `
        #btnVoltarTopo {
            display: none;
            position: fixed;
            right: 20px;
            bottom: 85px;

            width: 48px;
            height: 48px;

            align-items: center;
            justify-content: center;

            border: none;
            border-radius: 50%;

            background: #2563eb;
            color: #ffffff;

            cursor: pointer;
            z-index: 999;

            opacity: 0;
            visibility: hidden;

            transform: translateY(15px);

            transition:
                opacity 0.25s ease,
                transform 0.25s ease,
                visibility 0.25s ease,
                background 0.2s ease;

            box-shadow: 0 3px 12px rgba(0, 0, 0, 0.22);

            -webkit-tap-highlight-color: transparent;
        }

        #btnVoltarTopo svg {
            width: 24px;
            height: 24px;
            stroke: #ffffff !important;
            color: #ffffff !important;
            flex-shrink: 0;
        }

        #btnVoltarTopo svg path {
            stroke: #ffffff !important;
        }

        #btnVoltarTopo.visivel {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }

        #btnVoltarTopo:active {
            transform: scale(0.92);
        }

        @media (hover: hover) {
            #btnVoltarTopo:hover {
                background: #1d4ed8;
            }
        }

        /* Exclusivo para dispositivos móveis */
        @media (max-width: 768px) {
            #btnVoltarTopo {
                display: flex;
            }
        }

        /* Oculta em computadores */
        @media (min-width: 769px) {
            #btnVoltarTopo {
                display: none !important;
            }
        }
    `;

    document.head.appendChild(estilo);

    // ======================================
    // CONTROLE DE VISIBILIDADE
    // ======================================

    function atualizarBotao() {

        if (window.innerWidth > 768) {
            botao.classList.remove("visivel");
            return;
        }

        if (window.scrollY > 300) {
            botao.classList.add("visivel");
        } else {
            botao.classList.remove("visivel");
        }
    }

    window.addEventListener("scroll", atualizarBotao, {
        passive: true
    });

    window.addEventListener("resize", atualizarBotao);

    atualizarBotao();

    // ======================================
    // ROLAGEM SUAVE PERSONALIZADA
    // ======================================

    let animando = false;

    function voltarAoTopo() {

        if (animando) return;

        const inicio = window.scrollY;

        if (inicio <= 0) return;

        animando = true;

        const duracao = Math.min(
            700,
            Math.max(250, inicio * 0.4)
        );

        let inicioAnimacao = null;

        function animar(timestamp) {

            if (inicioAnimacao === null) {
                inicioAnimacao = timestamp;
            }

            const progresso = Math.min(
                (timestamp - inicioAnimacao) / duracao,
                1
            );

            // Easing cúbico suave
            const suavizacao = 1 - Math.pow(1 - progresso, 3);

            window.scrollTo(
                0,
                inicio * (1 - suavizacao)
            );

            if (progresso < 1) {
                requestAnimationFrame(animar);
            } else {
                window.scrollTo(0, 0);
                animando = false;
                atualizarBotao();
            }
        }

        requestAnimationFrame(animar);
    }

    // ======================================
    // EVENTO DE CLIQUE
    // ======================================

    botao.addEventListener("click", voltarAoTopo);

});
