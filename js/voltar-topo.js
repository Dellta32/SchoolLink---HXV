
/* ==========================================
   SCHOOLLINK-HXV
   BOTÃO VOLTAR AO TOPO
   Compatível com celular e computador
========================================== */

(() => {
    "use strict";

    function iniciarVoltarTopo() {

        // Evita duplicação
        if (document.getElementById("btnVoltarTopo")) return;

        // Criar botão
        const botao = document.createElement("button");

        botao.id = "btnVoltarTopo";
        botao.type = "button";
        botao.setAttribute("aria-label", "Voltar ao topo");
        botao.title = "Voltar ao topo";

        botao.innerHTML = `
            <svg viewBox="0 0 24 24"
                 width="25"
                 height="25"
                 fill="none"
                 stroke="white"
                 stroke-width="2.5"
                 stroke-linecap="round"
                 stroke-linejoin="round">
                <path d="M12 19V5"></path>
                <path d="M5 12l7-7 7 7"></path>
            </svg>
        `;

        document.body.appendChild(botao);

        // ==================================
        // CSS DO BOTÃO
        // ==================================

        const css = document.createElement("style");

        css.id = "voltarTopoEstilo";

        css.textContent = `
            #btnVoltarTopo {
                position: fixed !important;

                right: 20px !important;
                bottom: 90px !important;

                width: 48px !important;
                height: 48px !important;
                min-width: 48px !important;

                display: flex !important;
                align-items: center !important;
                justify-content: center !important;

                padding: 0 !important;
                margin: 0 !important;

                background: #2563eb !important;
                border: none !important;
                border-radius: 50% !important;

                color: white !important;
                cursor: pointer !important;

                z-index: 99999 !important;

                opacity: 0 !important;
                visibility: hidden !important;
                pointer-events: none !important;

                transform: translateY(12px);

                box-shadow: 0 3px 12px rgba(0,0,0,.25);

                transition:
                    opacity .25s ease,
                    transform .25s ease,
                    visibility .25s ease;

                -webkit-tap-highlight-color: transparent;
            }

            #btnVoltarTopo svg {
                display: block !important;
                stroke: white !important;
                pointer-events: none;
            }

            #btnVoltarTopo.visivel {
                opacity: 1 !important;
                visibility: visible !important;
                pointer-events: auto !important;
                transform: translateY(0);
            }

            #btnVoltarTopo:active {
                transform: scale(.90);
            }

            @media (max-width: 768px) {
                #btnVoltarTopo {
                    display: flex !important;
                }
            }

            @media (min-width: 769px) {
                #btnVoltarTopo {
                    display: none !important;
                }
            }
        `;

        document.head.appendChild(css);

        // ==================================
        // VERIFICAR ROLAGEM
        // ==================================

        let quadroPendente = false;

        function verificarRolagem() {

            if (quadroPendente) return;

            quadroPendente = true;

            requestAnimationFrame(() => {

                const posicao =
                    window.scrollY ||
                    document.documentElement.scrollTop ||
                    document.body.scrollTop ||
                    0;

                if (posicao > 300) {
                    botao.classList.add("visivel");
                } else {
                    botao.classList.remove("visivel");
                }

                quadroPendente = false;
            });
        }

        window.addEventListener(
            "scroll",
            verificarRolagem,
            { passive: true }
        );

        window.addEventListener(
            "resize",
            verificarRolagem,
            { passive: true }
        );

        // ==================================
        // VOLTAR AO TOPO
        // ==================================

        botao.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "smooth"
            });

        });

        // Estado inicial
        verificarRolagem();
    }

    // Funciona mesmo se o DOM já estiver carregado
    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            iniciarVoltarTopo,
            { once: true }
        );
    } else {
        iniciarVoltarTopo();
    }

})();
