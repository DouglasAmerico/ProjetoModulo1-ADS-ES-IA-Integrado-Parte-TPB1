// --- ITEM 1: 5 VARIÁVEIS EXCLUSIVAS ---
        const nomeJogo = "Cyber Forge: Origins";
        const devJogo = "Like Sistemas";
        const genJogo = "Ação / RPG";
        const platJogo = "PC e Consoles";
        const precoJogo = "R$ 149,90";
        const classJogo = "18 Anos";

        document.getElementById("titulo-site").innerText = nomeJogo;
        document.getElementById("info-dev").innerText = devJogo;
        document.getElementById("info-gen").innerText = genJogo;
        document.getElementById("info-plat").innerText = platJogo;
        document.getElementById("info-preco").innerText = precoJogo;
        document.getElementById("info-etaria").innerText = classJogo;

        // --- ITEM 7: VERIFICAÇÃO DE LANÇAMENTO ---
        const ANO_LANCAMENTO = 2026;
        let anoAtual = new Date().getFullYear();

        if (anoAtual == ANO_LANCAMENTO) {
            alert("📢 NOTÍCIA: Este jogo é um GRANDE LANÇAMENTO deste ano!");
        }

        // --- ITEM 2 E 3: SEQUÊNCIA DE PROMPTS E LÓGICA DE ALERTA ---
        let nomeVisitante = prompt("Bem-vindo ao site! Qual é o seu nome?");
        let idadeVisitante = prompt("Olá, " + nomeVisitante + "! Qual é a sua idade para acessar o conteúdo sensível?");

        if (idadeVisitante >= 18) {
            // ITEM 3: FEEDBACK POSITIVO
            alert("Parabéns, " + nomeVisitante + "! Seu acesso foi liberado com sucesso.");
            // ITEM 4: MANIPULAÇÃO DE VISIBILIDADE
            document.getElementById("conteudo-sensivel").style.filter = "none";
        } else {
            // ITEM 3: FEEDBACK NEGATIVO
            alert("Lamentamos, " + nomeVisitante + ". Por segurança, as imagens do jogo permanecerão borradas.");
            // ITEM 4: MANIPULAÇÃO DE VISIBILIDADE
            document.getElementById("conteudo-sensivel").style.filter = "blur(20px)";
        }