// ==========================================================================
// motor-simulador.js — MOTOR UNIVERSAL DE AULAS POR MATÉRIA (MÉTODO MISSÃO)
// - 100% compatível com aulas antigas (dados-*.js chamando renderizarSimulador)
// - Suporte nativo ao novo padrão de arquivo único via iniciarAula({ ... })
// - Proteção integral anti-print / anti-cópia (blur, PrintScreen, toque longo)
// - Trava Premium opcional integrada (consulta profiles.plano no Supabase)
// ==========================================================================

(function () {
    if (window.__MM_MOTOR_ESTILOS__) return;
    window.__MM_MOTOR_ESTILOS__ = true;

    const estiloGlobal = document.createElement('style');
    estiloGlobal.id = 'mm-motor-simulador-css';
    estiloGlobal.textContent = `
        @media print {
            body { display: none !important; }
        }

        html, body, .container, .questao-bloco, .mini-aula-bloco, .opcao, .questao-texto-bloco, .feedback-box {
            -webkit-touch-callout: none !important;
            -webkit-user-select: none !important;
            -moz-user-select: none !important;
            -ms-user-select: none !important;
            user-select: none !important;
            -webkit-user-drag: none !important;
        }

        .container {
            transition: filter 0.18s ease;
        }

        .container[data-aula-premium="true"] {
            display: none;
        }

        /* Portão Premium (usado somente quando iniciarAula({ premium: true }) é acionado) */
        #mm-aula-premium-gate {
            position: relative;
            z-index: 10;
            width: 100%;
            min-height: 82vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px 10px;
        }

        .mm-aula-gate-card {
            width: 100%;
            max-width: 520px;
            padding: 32px 24px 28px;
            border-radius: 14px;
            background: linear-gradient(160deg, #062158 0%, #031336 100%);
            border: 1.5px solid rgba(255, 202, 40, 0.52);
            box-shadow: 0 20px 44px rgba(0, 0, 0, 0.58);
            text-align: center;
        }

        .mm-aula-gate-marca {
            font-size: 12px;
            font-weight: 900;
            letter-spacing: 1.8px;
            text-transform: uppercase;
            color: #ffffff;
            margin-bottom: 14px;
        }

        .mm-aula-gate-marca span { color: #ffca28; }

        .mm-aula-gate-badge {
            display: inline-block;
            padding: 5px 12px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 0.9px;
            text-transform: uppercase;
            color: #ffca28;
            background: rgba(255, 202, 40, 0.12);
            border: 1px solid rgba(255, 202, 40, 0.42);
            margin-bottom: 12px;
        }

        .mm-aula-gate-titulo {
            font-size: 19px;
            font-weight: 900;
            color: #ffffff;
            line-height: 1.3;
            margin: 0 0 10px;
        }

        .mm-aula-gate-texto {
            font-size: 13.8px;
            line-height: 1.55;
            color: #cbd5e1;
            margin: 0 0 18px;
        }

        .mm-aula-gate-email {
            font-size: 12px;
            color: #94a3b8;
            margin: -6px 0 18px;
            padding: 8px 12px;
            border-radius: 8px;
            background: rgba(2, 12, 34, 0.7);
            border: 1px solid rgba(148, 163, 184, 0.22);
            word-break: break-word;
        }

        .mm-aula-gate-acoes {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .mm-aula-btn-ouro {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            padding: 13px 16px;
            border-radius: 10px;
            border: none;
            background: linear-gradient(135deg, #ffe082 0%, #ffca28 50%, #ffa000 100%);
            color: #02112e;
            font-size: 13.5px;
            font-weight: 900;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            text-decoration: none;
            cursor: pointer;
            box-sizing: border-box;
        }

        .mm-aula-btn-sec {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 100%;
            padding: 12px 16px;
            border-radius: 10px;
            border: 1.5px solid rgba(255, 255, 255, 0.24);
            background: rgba(255, 255, 255, 0.04);
            color: #f1f5f9;
            font-size: 13px;
            font-weight: 800;
            text-decoration: none;
            cursor: pointer;
            box-sizing: border-box;
        }

        .mm-aula-btn-sec:hover {
            border-color: #ffca28;
            color: #ffca28;
        }

        .mm-aula-voltar {
            display: inline-block;
            margin-top: 8px;
            font-size: 12.5px;
            font-weight: 700;
            color: #94a3b8;
            text-decoration: none;
        }

        .mm-aula-voltar:hover { color: #ffca28; }

        /* Ajuste visual somente para celular (telas até 600px) */
        @media (max-width: 600px) {
            body { padding: 12px 8px; }
            .questao-bloco, .mini-aula-bloco { padding: 16px 12px; }
            .questao-texto-bloco { font-size: 15px; margin-bottom: 18px; }
            .opcoes-container > div { gap: 6px !important; }
            .opcao { padding: 10px; font-size: 15px; line-height: 1.4; }
            .opcao input { margin-right: 10px; width: 18px; height: 18px; flex-shrink: 0; }
            .btn-tesoura { padding: 6px 8px; font-size: 13px; flex-shrink: 0; }
        }
    `;
    document.head.appendChild(estiloGlobal);
})();

// Remove automaticamente o botão antigo de 10 questões caso exista
const botaoAntigo = document.querySelector('.info-simulado');
if (botaoAntigo) {
    botaoAntigo.style.display = 'none';
}

// Variáveis de controle globais
const MM_LETRAS = ['A', 'B', 'C', 'D', 'E'];
let totalQuestoes = 0;
let respondidas = 0;
let acertos = 0;

// ==========================================
// TRAVA AUTOMÁTICA DE ACESSO DIRETO PARA AULAS PREMIUM
// Impede abertura direta via URL/favoritos por visitantes ou plano gratuito
// ==========================================
const MM_AULAS_PREMIUM_DIRETAS = {
    'questoes-imputabilidade-penal.html': 'Direito Penal • Da Imputabilidade Penal (Arts. 26 a 28)',
    'questoes-concurso-de-pessoas.html': 'Direito Penal • Do Concurso de Pessoas (Arts. 29 a 31)',
    'questoes-das-penas.html': 'Direito Penal • Das Penas (Arts. 32 a 95)',
    'questoes-medidas-seguranca.html': 'Direito Penal • Das Medidas de Segurança (Arts. 96 a 99)',
    'questoes-acao-penal.html': 'Direito Penal • Da Ação Penal (Arts. 100 a 106)'
};

const MM_PAGINA_ATUAL = (window.location.pathname.split('/').pop() || '').toLowerCase();
const MM_EXIGE_TRAVA_DIRETA = Object.prototype.hasOwnProperty.call(MM_AULAS_PREMIUM_DIRETAS, MM_PAGINA_ATUAL);
let mmAcessoPremiumLiberado = !MM_EXIGE_TRAVA_DIRETA;
let mmQuestoesPendentes = null;
let mmUsouIniciarAula = false;

// ==========================================
// REGISTRO DE DESEMPENHO NO SUPABASE (ISOLADO)
// Ignora páginas de simulados (simulado-*.html)
// ==========================================
async function registrarDesempenho(questaoNumero, acertou) {
    try {
        const caminho = window.location.pathname.split('/').pop() || 'aula.html';
        if (/^simulado-/i.test(caminho)) return;

        if (typeof supabaseClient === 'undefined' || !supabaseClient || !supabaseClient.auth) return;
        const { data } = await supabaseClient.auth.getSession();
        const sessao = data && data.session;
        if (!sessao || !sessao.user) return;

        const tituloLimpo = (document.title || caminho)
            .replace(/^Método Missão\s*[-—•|]\s*/i, '')
            .replace(/\s*\(Premium\)\s*$/i, '')
            .trim() || caminho;

        await supabaseClient
            .from('desempenho_respostas')
            .insert({
                user_id: sessao.user.id,
                pagina: caminho,
                titulo_aula: tituloLimpo,
                questao_numero: questaoNumero,
                acertou: Boolean(acertou)
            });
    } catch (err) {
        console.error('MM-DESEMPENHO | erro ao salvar resposta (simulador segue normal):', err);
    }
}

// ==========================================
// NORMALIZADOR DE QUESTÕES (ACEITA FORMATO ANTIGO OU COMPACTO)
// ==========================================
function normalizarQuestoesAula(listaBruta, prefixoTitulo) {
    return (listaBruta || []).map((q, idx) => {
        const numFmt = String(q.numero || (idx + 1)).padStart(2, '0');
        let idxCorreta = q.correta;
        let letraGab = q.letraGabarito || q.gabarito;

        if (typeof idxCorreta === 'string') {
            letraGab = idxCorreta.trim().toUpperCase();
            idxCorreta = MM_LETRAS.indexOf(letraGab);
        } else if (typeof idxCorreta === 'number' && !letraGab) {
            letraGab = MM_LETRAS[idxCorreta] || 'A';
        } else if (typeof idxCorreta !== 'number' && letraGab) {
            letraGab = String(letraGab).trim().toUpperCase();
            idxCorreta = MM_LETRAS.indexOf(letraGab);
        }

        const titulo = q.titulo || (
            prefixoTitulo
                ? `Questão ${numFmt} • ${prefixoTitulo}`
                : `Questão ${numFmt} • Método Missão`
        );

        return {
            titulo: titulo,
            enunciado: q.enunciado,
            alternativas: q.alternativas || [],
            correta: idxCorreta,
            letraGabarito: String(letraGab || 'A').trim().toUpperCase(),
            explicacao: q.explicacao || q.comentario || ''
        };
    });
}

// Renderiza as questões na tela (compatível com todas as aulas antigas e novas)
function renderizarSimulador(listaQuestoes) {
    if (MM_EXIGE_TRAVA_DIRETA && !mmAcessoPremiumLiberado) {
        mmQuestoesPendentes = listaQuestoes;
        return;
    }
    const questoes = normalizarQuestoesAula(listaQuestoes);
    totalQuestoes = questoes.length;
    respondidas = 0;
    acertos = 0;

    const container = document.getElementById('simulador-container');
    if (!container) return;
    container.innerHTML = '';

    const avisoInicio = document.createElement('div');
    avisoInicio.style = "display: flex; align-items: flex-start; gap: 8px; text-align: left; margin-bottom: 30px; padding: 15px; background-color: #02112e; border: 1px dashed #ffca28; border-radius: 8px; color: #ffffff; line-height: 1.5; text-transform: uppercase;";
    avisoInicio.innerHTML = `
        <strong style="color: #ffca28; white-space: nowrap;">🎯 FOCO NA MISSÃO:</strong>
        <span>Este bloco contém <strong style="color: #ffffff;">${totalQuestoes} questões inéditas</strong> com correção imediata e comentário detalhado.</span>
    `;
    container.appendChild(avisoInicio);

    questoes.forEach((q, qIndex) => {
        const bloco = document.createElement('div');
        bloco.className = 'questao-bloco';
        bloco.id = `bloco-q${qIndex}`;

        const alternativas = q.alternativas;
        const indexCorreto = q.correta;
        const letraGab = q.letraGabarito;

        let alternativasHTML = '';
        alternativas.forEach((alt, altIndex) => {
            const textoLimpo = String(alt || '').trim();
            const jaTemLetra = /^[A-Ea-e]\)\s/.test(textoLimpo);
            const letraPrefixo = jaTemLetra
                ? ''
                : `<strong style="color: #ffca28; margin-right: 6px;">${MM_LETRAS[altIndex] || ''})</strong>`;

            alternativasHTML += `
                <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
                    <label class="opcao" id="q${qIndex}-opt${altIndex}" style="flex: 1; margin-bottom: 0;">
                        <input type="radio" name="radar-q${qIndex}" value="${altIndex}">
                        <span>${letraPrefixo}${textoLimpo}</span>
                    </label>
                    <button type="button" class="btn-tesoura" onclick="cortarAlternativa(${qIndex}, ${altIndex})" title="Eliminar alternativa">✂️</button>
                </div>`;
        });

        bloco.innerHTML = `
            <div class="questao-texto-bloco">
                <span class="questao-titulo-inline">${q.titulo}</span><br>${q.enunciado}
            </div>
            <div class="assinatura-suave">MÉTODO MISSÃO • METODOMISSAO.COM</div>
            <div class="opcoes-container" id="grupo-q${qIndex}">${alternativasHTML}</div>
            <button type="button" class="btn-verificar" id="btn-q${qIndex}" onclick="validarResposta(${qIndex}, ${indexCorreto})">CONFIRMAR</button>
            <div class="feedback-box" id="feed-q${qIndex}">
                <div class="status-alerta" id="status-q${qIndex}"></div>
                <div class="gabarito-letra">Gabarito: ${letraGab}</div>
                <div style="line-height: 1.65; color: #cbd5e1;">${q.explicacao}</div>
            </div>
        `;
        container.appendChild(bloco);
    });
}

// ==========================================
// INICIALIZADOR MODULAR PARA AULAS EM ARQUIVO ÚNICO (GRÁTIS OU PREMIUM)
// Uso: iniciarAula({ premium: false, prefixoTitulo: 'Direito Penal...', questoes: QUESTOES });
// ==========================================
function renderizarPortaoPremiumAula(estado, tituloAula, emailUsuario) {
    let gate = document.getElementById('mm-aula-premium-gate');
    if (!gate) {
        gate = document.createElement('div');
        gate.id = 'mm-aula-premium-gate';
        gate.setAttribute('role', 'region');
        gate.setAttribute('aria-live', 'polite');
        document.body.insertBefore(gate, document.body.firstChild);
    }

    const nomeAula = tituloAula || 'esta aula Premium';

    if (estado === 'carregando') {
        gate.innerHTML = `
            <div class="mm-aula-gate-card">
                <div class="mm-aula-gate-marca">MÉTODO <span>MISSÃO</span></div>
                <div class="mm-aula-gate-badge">Acesso Exclusivo Premium</div>
                <h1 class="mm-aula-gate-titulo">Verificando seu acesso...</h1>
                <p class="mm-aula-gate-texto">Aguarde um instante enquanto validamos sua assinatura na plataforma.</p>
            </div>`;
        return;
    }

    if (estado === 'gratuito') {
        gate.innerHTML = `
            <div class="mm-aula-gate-card">
                <div class="mm-aula-gate-marca">MÉTODO <span>MISSÃO</span></div>
                <div class="mm-aula-gate-badge">Conteúdo Exclusivo Premium</div>
                <h1 class="mm-aula-gate-titulo">Acesso restrito aos alunos Premium</h1>
                <p class="mm-aula-gate-texto">O conteúdo <strong>${nomeAula}</strong> faz parte do Plano Premium do Método Missão.</p>
                <div class="mm-aula-gate-email">Conectado como: <strong>${emailUsuario || ''}</strong> • Plano atual: Gratuito</div>
                <div class="mm-aula-gate-acoes">
                    <a href="acesso-premium.html" class="mm-aula-btn-ouro">Desbloquear Acesso Premium</a>
                    <a href="index.html" class="mm-aula-btn-sec">Voltar para as Aulas Gratuitas</a>
                </div>
            </div>`;
        return;
    }

    if (estado === 'erro') {
        gate.innerHTML = `
            <div class="mm-aula-gate-card">
                <div class="mm-aula-gate-marca">MÉTODO <span>MISSÃO</span></div>
                <div class="mm-aula-gate-badge">Verificação Indisponível</div>
                <h1 class="mm-aula-gate-titulo">Não foi possível validar sua assinatura</h1>
                <p class="mm-aula-gate-texto">Verifique sua conexão com a internet e tente novamente.</p>
                <div class="mm-aula-gate-acoes">
                    <button type="button" onclick="window.location.reload()" class="mm-aula-btn-ouro">Tentar Novamente</button>
                    <a href="index.html" class="mm-aula-btn-sec">Voltar ao Início</a>
                </div>
            </div>`;
        return;
    }

    const paginaAtual = encodeURIComponent(window.location.pathname.split('/').pop() || 'index.html');
    gate.innerHTML = `
        <div class="mm-aula-gate-card">
            <div class="mm-aula-gate-marca">MÉTODO <span>MISSÃO</span></div>
            <div class="mm-aula-gate-badge">Conteúdo Exclusivo Premium</div>
            <h1 class="mm-aula-gate-titulo">Acesso restrito aos alunos Premium</h1>
            <p class="mm-aula-gate-texto">O conteúdo <strong>${nomeAula}</strong> é exclusivo para assinantes do Plano Premium. Faça login se já é assinante ou libere seu acesso agora.</p>
            <div class="mm-aula-gate-acoes">
                <a href="acesso-premium.html" class="mm-aula-btn-ouro">Assinar Plano Premium</a>
                <a href="login.html?redirect=${paginaAtual}" class="mm-aula-btn-sec">Já sou Premium • Fazer Login</a>
                <a href="index.html" class="mm-aula-voltar">Voltar para as Aulas Gratuitas</a>
            </div>
        </div>`;
}

async function iniciarAula(config) {
    mmUsouIniciarAula = true;
    const cfg = config || {};
    const listaFormatada = normalizarQuestoesAula(cfg.questoes || [], cfg.prefixoTitulo || '');
    const containerPrincipal = document.querySelector('.container');

    if (!cfg.premium) {
        if (containerPrincipal) containerPrincipal.style.display = 'block';
        renderizarSimulador(listaFormatada);
        return;
    }

    // Aula Premium: mantém conteúdo oculto até validar plano no Supabase
    if (containerPrincipal) containerPrincipal.style.display = 'none';
    renderizarPortaoPremiumAula('carregando', cfg.tituloAula);

    try {
        if (typeof supabaseClient === 'undefined' || !supabaseClient || !supabaseClient.auth) {
            renderizarPortaoPremiumAula('erro', cfg.tituloAula);
            return;
        }

        const { data: sessaoData } = await supabaseClient.auth.getSession();
        const sessao = sessaoData && sessaoData.session;
        if (!sessao || !sessao.user) {
            renderizarPortaoPremiumAula('visitante', cfg.tituloAula);
            return;
        }

        const { data: perfil, error } = await supabaseClient
            .from('profiles')
            .select('plano')
            .eq('id', sessao.user.id)
            .single();

        if (error) {
            renderizarPortaoPremiumAula('erro', cfg.tituloAula);
            return;
        }

        const plano = (perfil && perfil.plano) ? String(perfil.plano).toLowerCase() : 'gratuito';
        if (plano === 'premium') {
            mmAcessoPremiumLiberado = true;
            const gate = document.getElementById('mm-aula-premium-gate');
            if (gate) gate.style.display = 'none';
            if (containerPrincipal) {
                containerPrincipal.removeAttribute('data-aula-premium');
                containerPrincipal.style.display = 'block';
            }
            renderizarSimulador(listaFormatada);
        } else {
            renderizarPortaoPremiumAula('gratuito', cfg.tituloAula, sessao.user.email || '');
        }
    } catch (err) {
        console.error('MM-AULA-GATE erro:', err);
        renderizarPortaoPremiumAula('erro', cfg.tituloAula);
    }
}

// Função da Tesourinha para riscar/desriscar alternativas
function cortarAlternativa(qIndex, altIndex) {
    const opcaoEl = document.getElementById(`q${qIndex}-opt${altIndex}`);
    const inputEl = opcaoEl.querySelector('input[type="radio"]');
    const grupo = document.getElementById(`grupo-q${qIndex}`);

    if (grupo.classList.contains('travado')) return;

    if (opcaoEl.classList.contains('riscada')) {
        opcaoEl.classList.remove('riscada');
        inputEl.disabled = false;
    } else {
        opcaoEl.classList.add('riscada');
        inputEl.checked = false;
        inputEl.disabled = true;
    }
}

// Validação da resposta marcada pelo aluno
function validarResposta(qIndex, indexCorreto) {
    const inputs = document.getElementsByName(`radar-q${qIndex}`);
    let selecionadoIndex = -1;

    for (let i = 0; i < inputs.length; i++) {
        if (inputs[i].checked) { selecionadoIndex = i; break; }
    }

    if (selecionadoIndex === -1) {
        alert("Por favor, selecione uma alternativa antes de confirmar!");
        return;
    }

    document.getElementById(`grupo-q${qIndex}`).classList.add('travado');
    document.getElementById(`btn-q${qIndex}`).style.display = 'none';

    const elementoCorreto = document.getElementById(`q${qIndex}-opt${indexCorreto}`);
    const elementoSelecionado = document.getElementById(`q${qIndex}-opt${selecionadoIndex}`);
    const statusBox = document.getElementById(`status-q${qIndex}`);
    const feedbackBox = document.getElementById(`feed-q${qIndex}`);

    respondidas++;
    const acertou = (selecionadoIndex === indexCorreto);

    if (acertou) {
        if (elementoCorreto) elementoCorreto.style.borderColor = '#2ecc71';
        statusBox.innerHTML = "✅ Certo!";
        statusBox.className = "status-alerta status-acertou";
        acertos++;
    } else {
        if (elementoSelecionado) elementoSelecionado.style.borderColor = '#ff4d4d';
        if (elementoCorreto) elementoCorreto.style.borderColor = '#2ecc71';
        feedbackBox.style.borderLeftColor = '#ff4d4d';
        statusBox.innerHTML = "❌ Errada!";
        statusBox.className = "status-alerta status-errou";
    }

    feedbackBox.style.display = 'block';
    registrarDesempenho(qIndex + 1, acertou);

    if (respondidas === totalQuestoes) {
        gerarPlacarFinal();
    }
}

// Placar Final ao concluir todas as questões
function gerarPlacarFinal() {
    const container = document.getElementById('simulador-container');
    const aproveitamento = Math.round((acertos / totalQuestoes) * 100);
    const painelResultado = document.createElement('div');

    painelResultado.className = 'questao-bloco';
    painelResultado.style.border = '2px solid #ffca28';
    painelResultado.style.textAlign = 'center';

    painelResultado.innerHTML = `
        <div style="position: relative; z-index: 1;">
            <h2 style="color: #ffca28; font-size: 1.5rem; margin-top: 0; margin-bottom: 12px; font-weight: 800; text-transform: uppercase;">
                🏆 Bloco Concluído
            </h2>
            <p style="font-size: 1.15rem; color: #ffffff; margin-bottom: 10px;">
                Você acertou <span style="color: #2ecc71; font-weight: 800;">${acertos}</span> de um total de <strong>${totalQuestoes}</strong> questões.
            </p>
            <div style="font-size: 1.75rem; font-weight: 900; color: ${aproveitamento >= 70 ? '#2ecc71' : '#ffca28'}; margin-bottom: 14px;">
                Aproveitamento: ${aproveitamento}%
            </div>
            <p style="color: #cbd5e1; font-size: 0.95rem; margin-bottom: 20px; line-height: 1.5;">
                ${aproveitamento >= 70
                    ? "Excelente índice! Você dominou bem os pontos centrais deste tópico."
                    : "Vale revisar o resumo acima e os comentários das questões em que houve erro antes de refazer o bloco."}
            </p>
            <div style="display: flex; justify-content: center; gap: 10px; flex-wrap: wrap;">
                <button type="button" onclick="window.location.reload()" style="background:#ffca28;color:#02112e;border:none;padding:11px 20px;border-radius:8px;font-weight:800;cursor:pointer;text-transform:uppercase;font-size:13px;">Refazer Questões</button>
                <a href="index.html" style="display:inline-block;background:#02112e;color:#ffffff;border:1px solid #ffca28;padding:11px 20px;border-radius:8px;font-weight:800;text-decoration:none;text-transform:uppercase;font-size:13px;">Voltar ao Início</a>
            </div>
        </div>
    `;

    container.appendChild(painelResultado);
}

// ==========================================================================
// PROTOCOLO RED TEAM COMPLETO — PROTEÇÃO ANTI-PRINT, ANTI-CÓPIA E BLUR
// ==========================================================================
function mostrarAlerta(evento) {
    if (evento) evento.preventDefault();
    const alerta = document.getElementById('alerta-protecao');
    if (alerta) alerta.style.display = 'flex';
}

function fecharAlerta() {
    const alerta = document.getElementById('alerta-protecao');
    if (alerta) alerta.style.display = 'none';
}

function alterarDesfoqueAula(ativar) {
    const alvo = document.querySelector('.container') || document.getElementById('simulador-container');
    if (alvo) alvo.style.filter = ativar ? 'blur(15px)' : 'none';
}

document.addEventListener('contextmenu', mostrarAlerta);

document.addEventListener('copy', function (evento) {
    evento.preventDefault();
    if (evento.clipboardData) {
        evento.clipboardData.setData('text/plain', 'Conteúdo Protegido por Direitos Autorais - Método Missão (metodomissao.com)');
    }
    mostrarAlerta(evento);
});

document.addEventListener('cut', function (evento) {
    evento.preventDefault();
});

document.addEventListener('selectstart', function (evento) {
    const tag = evento.target && evento.target.tagName;
    if (tag !== 'INPUT' && tag !== 'TEXTAREA') {
        evento.preventDefault();
    }
});

document.addEventListener('dragstart', function (evento) {
    evento.preventDefault();
});

document.addEventListener('keydown', function (evento) {
    const tecla = (evento.key || '').toLowerCase();
    if (evento.ctrlKey || evento.metaKey) {
        if (tecla === 'c' || tecla === 'p' || tecla === 's' || tecla === 'u') {
            mostrarAlerta(evento);
            return false;
        }
        if (evento.shiftKey && (tecla === 'i' || tecla === 'j' || tecla === 'c')) {
            mostrarAlerta(evento);
            return false;
        }
    }
    if (evento.key === 'F12') {
        mostrarAlerta(evento);
        return false;
    }
});

document.addEventListener('keyup', function (evento) {
    if (evento.key === 'PrintScreen' || evento.keyCode === 44) {
        alterarDesfoqueAula(true);
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText('Conteúdo Protegido por Direitos Autorais - Método Missão 2026').catch(function () {});
        }
        mostrarAlerta(evento);
        setTimeout(function () { alterarDesfoqueAula(false); }, 1200);
    }
});

window.addEventListener('blur', function () {
    alterarDesfoqueAula(true);
});

window.addEventListener('focus', function () {
    alterarDesfoqueAula(false);
});

document.addEventListener('visibilitychange', function () {
    alterarDesfoqueAula(document.hidden);
});

window.addEventListener('pageshow', function () {
    alterarDesfoqueAula(false);
});

// ==========================================
// ATIVAÇÃO IMEDIATA DA TRAVA DIRETA (PARA AULAS PREMIUM ANTIGAS)
// ==========================================
(function () {
    if (!MM_EXIGE_TRAVA_DIRETA) return;

    const tituloAulaDireta = MM_AULAS_PREMIUM_DIRETAS[MM_PAGINA_ATUAL] || 'esta aula Premium';

    function esconderConteudoImediato() {
        const cont = document.querySelector('.container');
        if (cont && !mmAcessoPremiumLiberado) {
            cont.style.display = 'none';
        }
    }

    // Esconde o conteúdo imediatamente antes da pintura da tela
    esconderConteudoImediato();
    renderizarPortaoPremiumAula('carregando', tituloAulaDireta);

    async function verificarTravaDireta() {
        if (mmUsouIniciarAula) return;
        try {
            if (typeof supabaseClient === 'undefined' || !supabaseClient || !supabaseClient.auth) {
                renderizarPortaoPremiumAula('erro', tituloAulaDireta);
                return;
            }

            const { data: sessaoData } = await supabaseClient.auth.getSession();
            const sessao = sessaoData && sessaoData.session;
            if (!sessao || !sessao.user) {
                renderizarPortaoPremiumAula('visitante', tituloAulaDireta);
                return;
            }

            const { data: perfil, error } = await supabaseClient
                .from('profiles')
                .select('plano')
                .eq('id', sessao.user.id)
                .single();

            if (error) {
                renderizarPortaoPremiumAula('erro', tituloAulaDireta);
                return;
            }

            const plano = (perfil && perfil.plano) ? String(perfil.plano).toLowerCase() : 'gratuito';
            if (plano === 'premium') {
                mmAcessoPremiumLiberado = true;
                const gate = document.getElementById('mm-aula-premium-gate');
                if (gate) gate.style.display = 'none';
                const cont = document.querySelector('.container');
                if (cont) {
                    cont.removeAttribute('data-aula-premium');
                    cont.style.display = 'block';
                }
                if (mmQuestoesPendentes) {
                    const pendentes = mmQuestoesPendentes;
                    mmQuestoesPendentes = null;
                    renderizarSimulador(pendentes);
                }
            } else {
                renderizarPortaoPremiumAula('gratuito', tituloAulaDireta, sessao.user.email || '');
            }
        } catch (err) {
            console.error('MM-AULA-TRAVA-DIRETA erro:', err);
            renderizarPortaoPremiumAula('erro', tituloAulaDireta);
        }
    }

    // Aguarda um micro-tick para respeitar eventual chamada síncrona de iniciarAula() em páginas novas
    setTimeout(verificarTravaDireta, 0);
})();
