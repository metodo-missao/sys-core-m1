/* ==========================================================================
   MÉTODO MISSÃO — GAVETA MODULAR (modulos-novos.js)
   - Roda de forma 100% isolada sem mexer nos scripts blindados do index.html
   ========================================================================== */

window.MM_MODULOS = {

    /* ----------------------------------------------------------------------
       1. CARDS DE APOIO (MEU DESEMPENHO + ASSINAR PREMIUM LADO A LADO)
       ---------------------------------------------------------------------- */
    botoesVitrine: [
        {
            id: 'meu-desempenho',
            titulo: 'Meu Desempenho',
            href: 'meu-desempenho.html',
            posicao: 'base',
            cor: '#00e5ff',
            corTexto: '#ffffff',
            brilho: '0 10px 26px rgba(0, 229, 255, 0.12)',
            ocultarParaPremium: false
        },
        {
            id: 'assinar-premium',
            titulo: 'Assinar Acesso Premium',
            href: 'acesso-premium.html',
            posicao: 'base',
            cor: '#ffca28',
            corTexto: '#ffca28',
            brilho: '0 10px 28px rgba(255, 202, 40, 0.16)',
            ocultarParaPremium: true
        }
    ],

    /* ----------------------------------------------------------------------
       2. NOVAS MATÉRIAS COMPLETAS (entram dentro de "Escolha a Matéria")
       ---------------------------------------------------------------------- */
    novasMaterias: [
        {
            id: 'processo-penal',
            titulo: 'PROCESSO PENAL',
            tituloMenu: 'Aulas de Processo Penal (12 Tópicos)',
            cor: '#ffca28',
            badge: 'VER AULAS',
            aulas: [
                {
                    titulo: 'Aplicação da Lei Processual, Princípios e Juiz das Garantias (Arts. 1º ao 3º-F)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Inquérito Policial: Natureza, Características e Arquivamento (Arts. 4º ao 23 e 28)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Ação Penal e Acordo de Não Persecução Penal (Arts. 24 ao 62 e 28-A)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Competência Penal e Sujeitos do Processo (Arts. 69 ao 91 e 251 ao 281)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Provas I: Teoria Geral, Ônus, Provas Ilícitas e Cadeia de Custódia (Arts. 155 ao 158-F)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Provas II: Perícias, Interrogatório, Testemunhas, Reconhecimento e Acareação (Arts. 159 ao 239)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Busca e Apreensão Domiciliar e Pessoal (Arts. 240 ao 250)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Prisão em Flagrante e Audiência de Custódia (Arts. 282 ao 310-A)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Prisão Preventiva, Temporária e Domiciliar (Arts. 311 ao 318-B e Lei 7.960/89)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Liberdade Provisória, Fiança e Medidas Cautelares Diversas (Arts. 319 ao 350)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Citações, Intimações, Procedimentos e Tribunal do Júri (Arts. 351 ao 497)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Nulidades, Recursos e Habeas Corpus (Arts. 563 ao 667)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                }
            ]
        },
        {
            id: 'portugues',
            titulo: 'PORTUGUÊS',
            tituloMenu: 'Aulas de Língua Portuguesa (12 Tópicos)',
            cor: '#ffca28',
            badge: 'VER AULAS',
            aulas: [
                {
                    titulo: 'Morfologia I: Substantivo, Adjetivo, Artigo, Numeral e Pronome',
                    arquivo: 'portugues-morfologia-1.html',
                    premium: false,
                    icone: '\uD83D\uDCDD',
                    acao: 'INICIAR \u25B6'
                },
                {
                    titulo: 'Morfologia II: Verbos, Advérbios, Preposições e Conjunções',
                    arquivo: 'portugues-morfologia-2.html',
                    premium: false,
                    icone: '\uD83D\uDCDD',
                    acao: 'INICIAR \u25B6'
                },
                {
                    titulo: 'Sintaxe I: Termos da Oração (Sujeito, Predicado e Complementos)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Sintaxe II: Período Composto (Coordenação e Subordinação)',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Pontuação e Mudança de Sentido',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Concordância Verbal e Nominal',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Regência Verbal e Nominal, Crase e Colocação Pronominal',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Ortografia Oficial, Acentuação e Fonologia',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Semântica, Vocabulário e Figuras de Linguagem',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Coesão, Coerência, Intertextualidade e Discurso',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Interpretação, Compreensão e Tipologia Textual',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                },
                {
                    titulo: 'Redação Oficial e Gêneros Administrativos',
                    arquivo: 'javascript:void(0);',
                    premium: false,
                    icone: '\u23F3',
                    acao: 'EM BREVE'
                }
            ]
        }
    ],

    /* ----------------------------------------------------------------------
       3. NOVAS AULAS EM MATÉRIAS QUE JÁ EXISTEM NO INDEX
       ---------------------------------------------------------------------- */
    novasAulas: [],

    /* ----------------------------------------------------------------------
       4. LIBERAR AULAS QUE HOJE ESTÃO COMO "EM BREVE" NO INDEX
       ---------------------------------------------------------------------- */
    liberarEmBreve: {}

};

/* ==========================================================================
   5. ORGANIZAÇÃO MODULAR DA INTERFACE + ÍCONES SVG + SINCRONIZAÇÃO DE LOGIN
   ========================================================================== */
(function () {
    var SVG_GRAFICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>';
    var SVG_ESTRELA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>';
    var SVG_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>';
    var SVG_SETA = '<svg class="cam-seta" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

    function estaVisivel(el) {
        if (!el) return false;
        var atual = el;
        while (atual && atual !== document.body && atual.nodeType === 1) {
            var estilo = window.getComputedStyle(atual);
            if (estilo.display === 'none' || estilo.visibility === 'hidden' || estilo.opacity === '0') {
                return false;
            }
            atual = atual.parentElement;
        }
        var rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
    }

    function transformarCardModerno(linkEl, titulo, subtitulo, cor, iconeSvg) {
        if (!linkEl || linkEl.dataset.mmCard === '1') return;
        linkEl.classList.remove('link-item');
        linkEl.classList.add('card-acao-moderno');
        linkEl.style.borderColor = cor;

        linkEl.innerHTML =
            '<span class="cam-icone" style="color:' + cor + ';border-color:' + cor + ';">' + iconeSvg + '</span>' +
            '<span class="cam-texto">' +
                '<span class="cam-titulo" style="color:' + (linkEl.style.color || '#ffffff') + ';">' + titulo + '</span>' +
                '<span class="cam-subtitulo">' + subtitulo + '</span>' +
            '</span>' +
            SVG_SETA;

        linkEl.dataset.mmCard = '1';
    }

    function organizarBlocos() {
        var vitrine = document.querySelector('.secao-vitrine');
        var menuGmj = document.getElementById('menu-simulado-gmj');
        var slotBase = document.getElementById('slot-vitrine-base');

        // 1. Move os 4 blocos de Joinville para abrir logo abaixo da vitrine de Guardas Municipais
        if (vitrine && menuGmj && menuGmj.parentElement !== vitrine) {
            vitrine.appendChild(menuGmj);
        }

        // 2. Move o slot de cards (Meu Desempenho + Assinar Premium) para baixo da vitrine
        if (vitrine && slotBase) {
            slotBase.classList.add('mm-cards-base');
            if (slotBase.previousElementSibling !== vitrine) {
                vitrine.insertAdjacentElement('afterend', slotBase);
            }

            var cardDesempenho = slotBase.querySelector('a[href="meu-desempenho.html"]');
            transformarCardModerno(
                cardDesempenho,
                'Meu Desempenho',
                'Acompanhe seus acertos, erros e evolução por aula',
                '#00e5ff',
                SVG_GRAFICO
            );

            var cardPremium = slotBase.querySelector('a[href="acesso-premium.html"]');
            transformarCardModerno(
                cardPremium,
                'Assinar Acesso Premium',
                'R$ 49,90 · 1 mês + 1 mês de bônus (liberação automática)',
                '#ffca28',
                SVG_ESTRELA
            );
        }

        // 3. Troca o emoji do botão do Simulador (exibido quando o aluno faz login) por ícone SVG
        var btnSimulador = document.getElementById('btn-gabarita');
        if (btnSimulador && btnSimulador.dataset.mmSvg !== '1') {
            btnSimulador.innerHTML = SVG_CHECK + '<span>Iniciar Simulador por Matérias</span>';
            btnSimulador.dataset.mmSvg = '1';
        }
    }

    function sincronizarInterface() {
        try {
            organizarBlocos();

            var area = document.getElementById('area-aluno');
            var btnSimulador = document.getElementById('btn-gabarita');
            var btnComecarGratis = area ? area.querySelector('#btn-comecar-gratis') : null;
            var temVisitanteVisivel = !!(btnComecarGratis && estaVisivel(btnComecarGratis));

            // Visitante vê "RESOLUÇÃO DE QUESTÕES"; logado vê "Iniciar Simulador por Matérias"
            if (btnSimulador) {
                btnSimulador.style.display = temVisitanteVisivel ? 'none' : '';
            }

            // Detecta quando o MM-LOGIN blindado trocou a Área do Aluno para o estado logado
            var estaLogado = !!(area && area.querySelector('.aa-topo'));
            if (estaLogado) {
                area.classList.add('area-aluno-logado');

                // Atualiza o botão "Entrar" da barra superior para "Sair"
                var tbLogin = document.getElementById('topbar-login');
                if (tbLogin && tbLogin.dataset.mmLogado !== '1') {
                    tbLogin.href = 'sair.html';
                    var spLogin = tbLogin.querySelector('span');
                    if (spLogin) spLogin.textContent = 'Sair';
                    tbLogin.dataset.mmLogado = '1';
                }

                // Remove emojis caseiros do estado logado gerado pelo script blindado
                var badge = area.querySelector('.aa-badge');
                if (badge && badge.textContent.indexOf('\uD83D\uDC51') !== -1) {
                    badge.textContent = badge.textContent.replace('\uD83D\uDC51', '').trim();
                }
                var sub = area.querySelector('.aa-sub');
                if (sub && sub.textContent.indexOf('\uD83D\uDC47') !== -1) {
                    sub.textContent = sub.textContent.replace('\uD83D\uDC47', '').trim();
                }
                var btnDesb = area.querySelector('a[href="acesso-premium.html"]');
                if (btnDesb && btnDesb.textContent.indexOf('\uD83D\uDC51') !== -1) {
                    btnDesb.textContent = btnDesb.textContent.replace('\uD83D\uDC51', '').trim();
                }
            }

            // Oculta card repetido "Assinar Acesso Premium" quando o aluno logado no plano gratuito já vê o botão na Área do Aluno
            var slotBase = document.getElementById('slot-vitrine-base');
            var cardPremium = slotBase ? slotBase.querySelector('a[href="acesso-premium.html"]') : null;
            if (cardPremium && String(window.MM_PLANO || '').toLowerCase() !== 'premium') {
                var temDesbloquear = !!(area && /desbloquear\s+vers[aã]o\s+premium/i.test(area.textContent || ''));
                if (temDesbloquear) {
                    cardPremium.style.display = 'none';
                    cardPremium.dataset.mmOcultoGratuito = '1';
                } else if (cardPremium.dataset.mmOcultoGratuito === '1') {
                    cardPremium.style.display = '';
                    delete cardPremium.dataset.mmOcultoGratuito;
                }
            }
        } catch (err) {
            console.warn('MM-MODULOS | aviso na sincronização:', err);
        }
    }

    function iniciarObservador() {
        sincronizarInterface();
        setTimeout(sincronizarInterface, 300);
        setTimeout(sincronizarInterface, 1200);

        var areaAluno = document.getElementById('area-aluno');
        if (areaAluno && typeof MutationObserver !== 'undefined') {
            var observer = new MutationObserver(sincronizarInterface);
            observer.observe(areaAluno, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ['style', 'class']
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciarObservador);
    } else {
        iniciarObservador();
    }
})();

/* ==========================================================================
   6. CONTROLE MODULAR DE AULAS PREMIUM NO MENU (SEM ALTERAR O index.html)
   - Fecha imediatamente as aulas listadas para visitantes e plano gratuito.
   - Define data-destino-premium para o script MM-LOGIN blindado do index.html
     desbloquear automaticamente para assinantes do Plano Premium.
   ========================================================================== */
(function () {
    try {
        var AULAS_FECHAR_NO_MENU = [
            'questoes-imputabilidade-penal.html',
            'questoes-concurso-de-pessoas.html',
            'questoes-das-penas.html',
            'questoes-medidas-seguranca.html',
            'questoes-acao-penal.html'
        ];

        function aplicarCadeadoMenuPenal() {
            // Se o MM-LOGIN já confirmou plano premium, não fecha os links
            if (String(window.MM_PLANO || '').toLowerCase() === 'premium') return;

            var menuPenal = document.getElementById('menu-aulas-penal');
            if (!menuPenal) return;

            AULAS_FECHAR_NO_MENU.forEach(function (arquivo) {
                var link = menuPenal.querySelector('a.aula-item[href="' + arquivo + '"]');
                if (!link || link.dataset.mmPremiumLock === '1') return;

                var spans = link.querySelectorAll('span');
                if (spans.length >= 2) {
                    var tituloLimpo = spans[0].textContent
                        .replace(/^\s*[\uD83D\uDCDD\uD83D\uDD12]+\s*/, '')
                        .trim();
                    spans[0].textContent = '\uD83D\uDD12 ' + tituloLimpo;
                    spans[1].textContent = 'VER PLANO PREMIUM \uD83D\uDC51';
                    spans[1].style.color = '#ffcc00';
                }

                link.setAttribute('data-destino-premium', arquivo);
                link.setAttribute('href', 'acesso-premium.html');
                link.style.borderLeft = '4px solid #ffcc00';
                link.style.backgroundColor = '#041d4d';
                link.style.opacity = '0.85';
                link.dataset.mmPremiumLock = '1';
            });
        }

        // Executa de forma síncrona agora (antes do script assíncrono MM-LOGIN)
        aplicarCadeadoMenuPenal();
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', aplicarCadeadoMenuPenal);
        }
    } catch (errLock) {
        console.error('MM-MODULOS | erro ao aplicar trava de menu:', errLock);
    }
})();

/* ==========================================================================
   7. PADRONIZAÇÃO VISUAL DOS BOTÕES DE MATÉRIAS (VER AULAS SEM CADEADO)
   - Remove o cadeado dos botões principais de matérias em #menu-materias,
     deixando todos no mesmo padrão de "DIREITO PENAL" (VER AULAS + seta).
   - Os cadeados permanecem apenas nas aulas Premium dentro de cada submenu.
   - Roda 100% via modulos-novos.js sem alterar uma única linha do index.html.
   ========================================================================== */
(function () {
    try {
        var BOTOES_MATERIAS = [
            'btn-constitucional',
            'btn-dudh',
            'btn-maria-penha',
            'btn-convencao',
            'btn-estatuto-pcd',
            'btn-estatuto-racial'
        ];

        function padronizarBotoesMaterias() {
            BOTOES_MATERIAS.forEach(function (id) {
                var btn = document.getElementById(id);
                if (!btn || btn.dataset.mmBotaoAberto === '1') return;

                btn.style.borderColor = 'var(--cor-ouro)';
                btn.style.backgroundColor = '';

                var spans = btn.querySelectorAll('span');
                if (spans.length >= 2) {
                    spans[0].style.color = '';
                    spans[0].style.fontWeight = '';

                    var icone = spans[0].querySelector('i');
                    if (icone) {
                        icone.style.color = 'var(--cor-ouro)';
                    }

                    spans[1].style.color = '';
                    spans[1].innerHTML = 'VER AULAS <i class="fa-solid fa-chevron-down" style="margin-left: 4px;"></i>';
                }

                btn.dataset.mmBotaoAberto = '1';
            });
        }

        padronizarBotoesMaterias();
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', padronizarBotoesMaterias);
        }
    } catch (errMat) {
        console.error('MM-MODULOS | erro ao padronizar botões de matérias:', errMat);
    }
})();

/* ==========================================================================
   8. LIBERAÇÃO MODULAR DA 1ª AULA DA CONVENÇÃO AMERICANA (SEM MEXER NO index.html)
   - Converte o primeiro item de #menu-aulas-convencao em aula aberta gratuita,
     apontando para convencao-americana-direitos-protegidos.html (INICIAR).
   - Mantém as Aulas 2 e 3 fechadas para o Plano Premium.
   - Roda de forma síncrona antes do MM-LOGIN, garantindo acesso para
     visitantes, plano gratuito e assinantes Premium.
   ========================================================================== */
(function () {
    try {
        function liberarPrimeiraAulaConvencao() {
            var menuConv = document.getElementById('menu-aulas-convencao');
            if (!menuConv) return;

            var primeiroLink = menuConv.querySelector('a.aula-item');
            if (!primeiroLink || primeiroLink.dataset.mmAulaGratis === '1') return;

            primeiroLink.setAttribute('href', 'convencao-americana-direitos-protegidos.html');
            primeiroLink.style.borderLeft = '';
            primeiroLink.style.backgroundColor = '';
            primeiroLink.style.opacity = '';
            primeiroLink.style.cursor = '';

            var spans = primeiroLink.querySelectorAll('span');
            if (spans.length >= 2) {
                var tituloLimpo = spans[0].textContent
                    .replace(/^\s*[\uD83D\uDD12\uD83D\uDCDD]+\s*/, '')
                    .trim();
                spans[0].textContent = '\uD83D\uDCDD ' + tituloLimpo;
                spans[1].textContent = 'INICIAR \u25B6';
                spans[1].style.color = '';
            }

            primeiroLink.dataset.mmAulaGratis = '1';
        }

        liberarPrimeiraAulaConvencao();
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', liberarPrimeiraAulaConvencao);
        }
    } catch (errConv) {
        console.error('MM-MODULOS | erro ao liberar 1ª aula da Convenção Americana:', errConv);
    }
})();

/* ==========================================================================
   9. ACABAMENTO VISUAL DAS NOVAS MATÉRIAS (PROCESSO PENAL E PORTUGUÊS)
   - Roda após o adaptador modular do index.html criar os botões de
     MM_MODULOS.novasMaterias, aplicando ícones Font Awesome e o mesmo
     padrão visual dos demais botões de matérias sem alterar o index.html.
   ========================================================================== */
(function () {
    try {
        var ICONES_EXTRAS = {
            'PROCESSO PENAL': 'fa-solid fa-gavel fa-fw',
            'PORTUGUÊS': 'fa-solid fa-book-open fa-fw'
        };

        function estilizarNovasMaterias() {
            var botoes = document.querySelectorAll('#menu-materias .lista-aulas > a.aula-item');
            botoes.forEach(function (btn) {
                if (btn.id || btn.dataset.mmExtPolido === '1') return;

                var spans = btn.querySelectorAll('span');
                if (spans.length < 2) return;

                var nome = spans[0].textContent.trim().toUpperCase();
                var classeIcone = ICONES_EXTRAS[nome];
                if (!classeIcone) return;

                btn.style.borderColor = 'var(--cor-ouro)';
                btn.style.backgroundColor = '';

                spans[0].style.color = '';
                spans[0].style.fontWeight = '';
                spans[0].innerHTML = '<i class="' + classeIcone + '" style="margin-right: 8px; color: var(--cor-ouro);"></i>' + nome;

                var textoBadge = spans[1].textContent.trim().toUpperCase();
                spans[1].style.color = '';
                if (textoBadge.indexOf('EM BREVE') !== -1) {
                    spans[1].innerHTML = 'EM BREVE <i class="fa-regular fa-clock" style="margin-left: 4px;"></i>';
                } else {
                    spans[1].innerHTML = 'VER AULAS <i class="fa-solid fa-chevron-down" style="margin-left: 4px;"></i>';
                }

                if (nome === 'PORTUGUÊS') {
                    var lista = btn.parentElement;
                    if (lista && lista.firstElementChild !== btn) {
                        lista.insertBefore(btn, lista.firstElementChild);
                    }
                }

                btn.dataset.mmExtPolido = '1';
            });

            ['menu-ext-materia-processo-penal', 'menu-ext-materia-portugues'].forEach(function (secId) {
                var sec = document.getElementById(secId);
                if (!sec) return;
                sec.querySelectorAll('a.aula-item[href="javascript:void(0);"]').forEach(function (item) {
                    item.style.opacity = '0.72';
                    item.style.cursor = 'default';
                });
            });
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', estilizarNovasMaterias);
        } else {
            estilizarNovasMaterias();
        }
        setTimeout(estilizarNovasMaterias, 0);
        setTimeout(estilizarNovasMaterias, 250);
    } catch (errExt) {
        console.error('MM-MODULOS | erro ao estilizar novas matérias:', errExt);
    }
})();
