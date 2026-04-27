document.addEventListener("DOMContentLoaded", () => {
    const cabecalho = document.querySelector(".cabecalho");
    const navegacao = document.querySelector(".navegacao");
    const listaNavegacao = document.querySelector(".lista-navegacao");
    const linksNavegacao = document.querySelectorAll(".link-navegacao");
    const secoes = document.querySelectorAll("main section[id]");
    const elementosAnimados = document.querySelectorAll(
        ".cartao-informacoes, .cartao-experiencia, .cartao-tecnologia, .cartao-projeto, .cartao-diferencial, .cartao-contato, .bloco-sobre"
    );

    let menuAberto = false;

    // Cria o botão do menu mobile diretamente via JavaScript para evitar mexer no HTML nesta etapa.
    const botaoMenu = document.createElement("button");
    botaoMenu.className = "botao-menu";
    botaoMenu.type = "button";
    botaoMenu.setAttribute("aria-label", "Abrir menu de navegação");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.innerHTML = "<span></span><span></span><span></span>";

    if (cabecalho && navegacao && listaNavegacao) {
        cabecalho.querySelector(".cabecalho-conteudo")?.appendChild(botaoMenu);
        configurarMenuResponsivo();
        atualizarEstiloCabecalho();
    }

    // Faz a rolagem suave com fechamento automático do menu no mobile.
    linksNavegacao.forEach((link) => {
        link.addEventListener("click", (evento) => {
            const destino = link.getAttribute("href");

            if (!destino || !destino.startsWith("#")) {
                return;
            }

            const secao = document.querySelector(destino);

            if (!secao) {
                return;
            }

            evento.preventDefault();
            secao.scrollIntoView({ behavior: "smooth", block: "start" });

            if (window.innerWidth <= 720) {
                fecharMenu();
            }
        });
    });

    // Destaca visualmente o cabeçalho e o link ativo conforme o scroll avança.
    window.addEventListener("scroll", () => {
        atualizarEstiloCabecalho();
        atualizarLinkAtivo();
        controlarBotaoTopo();
    });

    window.addEventListener("resize", () => {
        configurarMenuResponsivo();

        if (window.innerWidth > 720) {
            abrirMenuDesktop();
        } else if (!menuAberto) {
            fecharMenu();
        }
    });

    // Anima a entrada dos cards somente quando entram na área visível.
    configurarAnimacaoDeEntrada();

    // Cria um botão de voltar ao topo porque a página tem várias seções e isso ajuda na navegação.
    const botaoTopo = criarBotaoTopo();
    document.body.appendChild(botaoTopo);
    controlarBotaoTopo();

    function configurarMenuResponsivo() {
        aplicarEstiloBotaoMenu();

        if (window.innerWidth <= 720) {
            botaoMenu.style.display = "inline-flex";
            navegacao.style.width = "100%";
            listaNavegacao.style.width = "100%";
            listaNavegacao.style.flexDirection = "column";
            listaNavegacao.style.alignItems = "stretch";
            listaNavegacao.style.gap = "0.75rem";
            listaNavegacao.style.maxHeight = menuAberto ? `${listaNavegacao.scrollHeight}px` : "0";
            listaNavegacao.style.overflow = "hidden";
            listaNavegacao.style.opacity = menuAberto ? "1" : "0";
            listaNavegacao.style.pointerEvents = menuAberto ? "auto" : "none";
            listaNavegacao.style.transition = "max-height 220ms ease, opacity 220ms ease";
        } else {
            abrirMenuDesktop();
        }
    }

    function aplicarEstiloBotaoMenu() {
        Object.assign(botaoMenu.style, {
            display: "none",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: "4px",
            width: "46px",
            height: "46px",
            border: "1px solid rgba(129, 168, 255, 0.18)",
            borderRadius: "12px",
            background: "rgba(255, 255, 255, 0.04)",
            cursor: "pointer",
            padding: "0"
        });

        botaoMenu.querySelectorAll("span").forEach((linha) => {
            Object.assign(linha.style, {
                width: "18px",
                height: "2px",
                borderRadius: "999px",
                background: "#f4f8ff",
                transition: "transform 220ms ease, opacity 220ms ease"
            });
        });
    }

    function abrirMenu() {
        menuAberto = true;
        botaoMenu.setAttribute("aria-expanded", "true");
        botaoMenu.setAttribute("aria-label", "Fechar menu de navegação");
        listaNavegacao.style.maxHeight = `${listaNavegacao.scrollHeight}px`;
        listaNavegacao.style.opacity = "1";
        listaNavegacao.style.pointerEvents = "auto";
        animarIconeMenu(true);
    }

    function fecharMenu() {
        menuAberto = false;
        botaoMenu.setAttribute("aria-expanded", "false");
        botaoMenu.setAttribute("aria-label", "Abrir menu de navegação");

        if (window.innerWidth <= 720) {
            listaNavegacao.style.maxHeight = "0";
            listaNavegacao.style.opacity = "0";
            listaNavegacao.style.pointerEvents = "none";
        }

        animarIconeMenu(false);
    }

    function abrirMenuDesktop() {
        menuAberto = false;
        botaoMenu.style.display = "none";
        listaNavegacao.style.maxHeight = "none";
        listaNavegacao.style.opacity = "1";
        listaNavegacao.style.pointerEvents = "auto";
        listaNavegacao.style.overflow = "visible";
        listaNavegacao.style.flexDirection = "row";
        listaNavegacao.style.alignItems = "center";
        listaNavegacao.style.width = "auto";
        navegacao.style.width = "auto";
        animarIconeMenu(false);
    }

    function animarIconeMenu(ativo) {
        const [linhaUm, linhaDois, linhaTres] = botaoMenu.querySelectorAll("span");

        if (!linhaUm || !linhaDois || !linhaTres) {
            return;
        }

        linhaUm.style.transform = ativo ? "translateY(6px) rotate(45deg)" : "none";
        linhaDois.style.opacity = ativo ? "0" : "1";
        linhaTres.style.transform = ativo ? "translateY(-6px) rotate(-45deg)" : "none";
    }

    function atualizarEstiloCabecalho() {
        if (!cabecalho) {
            return;
        }

        const paginaRolada = window.scrollY > 24;

        cabecalho.style.background = paginaRolada
            ? "rgba(6, 12, 21, 0.92)"
            : "rgba(7, 13, 23, 0.72)";
        cabecalho.style.borderBottomColor = paginaRolada
            ? "rgba(49, 194, 255, 0.18)"
            : "rgba(129, 168, 255, 0.10)";
        cabecalho.style.boxShadow = paginaRolada
            ? "0 12px 32px rgba(0, 0, 0, 0.22)"
            : "none";
    }

    function atualizarLinkAtivo() {
        let secaoAtiva = "";

        secoes.forEach((secao) => {
            const topo = secao.offsetTop - 140;
            const altura = secao.offsetHeight;

            if (window.scrollY >= topo && window.scrollY < topo + altura) {
                secaoAtiva = secao.id;
            }
        });

        linksNavegacao.forEach((link) => {
            const href = link.getAttribute("href");
            const estaAtivo = href === `#${secaoAtiva}`;

            link.style.color = estaAtivo ? "#ffffff" : "";
            link.style.textShadow = estaAtivo ? "0 0 12px rgba(49, 194, 255, 0.28)" : "none";
        });
    }

    function configurarAnimacaoDeEntrada() {
        if (!("IntersectionObserver" in window)) {
            elementosAnimados.forEach((elemento) => {
                elemento.style.opacity = "1";
                elemento.style.transform = "none";
            });
            return;
        }

        elementosAnimados.forEach((elemento) => {
            elemento.style.opacity = "0";
            elemento.style.transform = "translateY(28px)";
            elemento.style.transition = "opacity 600ms ease, transform 600ms ease";
        });

        const observador = new IntersectionObserver(
            (entradas, observer) => {
                entradas.forEach((entrada) => {
                    if (!entrada.isIntersecting) {
                        return;
                    }

                    entrada.target.style.opacity = "1";
                    entrada.target.style.transform = "translateY(0)";
                    observer.unobserve(entrada.target);
                });
            },
            {
                threshold: 0.16,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        elementosAnimados.forEach((elemento) => observador.observe(elemento));
    }

    function criarBotaoTopo() {
        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "botao-topo";
        botao.setAttribute("aria-label", "Voltar ao topo");
        botao.textContent = "↑";

        Object.assign(botao.style, {
            position: "fixed",
            right: "20px",
            bottom: "20px",
            width: "50px",
            height: "50px",
            border: "1px solid rgba(49, 194, 255, 0.24)",
            borderRadius: "16px",
            background: "linear-gradient(135deg, #31c2ff 0%, #1894ff 60%, #3ef0b6 100%)",
            color: "#04111f",
            fontSize: "1.4rem",
            fontWeight: "700",
            cursor: "pointer",
            boxShadow: "0 16px 30px rgba(0, 0, 0, 0.24)",
            opacity: "0",
            visibility: "hidden",
            transform: "translateY(12px)",
            transition: "opacity 220ms ease, transform 220ms ease, visibility 220ms ease",
            zIndex: "30"
        });

        botao.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

        botao.addEventListener("mouseenter", () => {
            botao.style.transform = "translateY(-2px)";
        });

        botao.addEventListener("mouseleave", () => {
            botao.style.transform = botao.style.opacity === "1" ? "translateY(0)" : "translateY(12px)";
        });

        return botao;
    }

    function controlarBotaoTopo() {
        const botao = document.querySelector(".botao-topo");

        if (!botao) {
            return;
        }

        const mostrar = window.scrollY > 420;

        botao.style.opacity = mostrar ? "1" : "0";
        botao.style.visibility = mostrar ? "visible" : "hidden";
        botao.style.transform = mostrar ? "translateY(0)" : "translateY(12px)";
    }

    botaoMenu.addEventListener("click", () => {
        if (menuAberto) {
            fecharMenu();
            return;
        }

        abrirMenu();
    });

    atualizarLinkAtivo();
});
