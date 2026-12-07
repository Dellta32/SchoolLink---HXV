document.addEventListener("DOMContentLoaded", () => {
    const btnVoltarTopo = document.getElementById("btnVoltarTopo");

    if (!btnVoltarTopo) return;

    // Configuração inicial do botão
    btnVoltarTopo.style.opacity = "0";
    btnVoltarTopo.style.visibility = "hidden";
    btnVoltarTopo.style.pointerEvents = "none";
    btnVoltarTopo.style.transform = "translateY(15px)";
    btnVoltarTopo.style.transition =
        "opacity 0.3s ease, transform 0.3s ease, visibility 0.3s ease";

    // Mostra ou esconde o botão conforme a rolagem
    function atualizarBotao() {
        if (window.scrollY > 300) {
            btnVoltarTopo.style.opacity = "1";
            btnVoltarTopo.style.visibility = "visible";
            btnVoltarTopo.style.pointerEvents = "auto";
            btnVoltarTopo.style.transform = "translateY(0)";
        } else {
            btnVoltarTopo.style.opacity = "0";
            btnVoltarTopo.style.visibility = "hidden";
            btnVoltarTopo.style.pointerEvents = "none";
            btnVoltarTopo.style.transform = "translateY(15px)";
        }
    }

    window.addEventListener("scroll", atualizarBotao, {
        passive: true
    });

    // Retorna ao topo com animação
    btnVoltarTopo.addEventListener("click", (event) => {
        event.preventDefault();

        const inicio = window.scrollY;

        if (inicio <= 0) return;

        // Duração reduzida para evitar demora ao clicar
        const duracao = Math.min(
            700,
            Math.max(250, inicio * 0.4)
        );

        let inicioAnimacao = null;

        function animarVolta(timestamp) {
            if (inicioAnimacao === null) {
                inicioAnimacao = timestamp;
            }

            const progresso = Math.min(
                (timestamp - inicioAnimacao) / duracao,
                1
            );

            // Efeito de desaceleração suave
            const suavizacao = 1 - Math.pow(1 - progresso, 3);

            window.scrollTo(
                0,
                inicio * (1 - suavizacao)
            );

            if (progresso < 1) {
                requestAnimationFrame(animarVolta);
            } else {
                window.scrollTo(0, 0);
            }
        }

        requestAnimationFrame(animarVolta);
    });

    // Verifica a posição inicial da página
    atualizarBotao();
});