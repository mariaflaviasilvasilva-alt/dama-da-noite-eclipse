// =========================================
// DAMA DA NOITE ECLIPSE - script.js
// =========================================

const WHATSAPP_LOJA = '5511914876395';
const CHAVE_CARRINHO = 'dama_da_noite_sacola_v1';

// Evita que texto digitado (ou vindo da URL) vire HTML na página
function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

// Itens dos grupos "R$ 5" custam 5, o resto custa 10
function precoDaCategoria(cat) {
    return cat.includes('r-5') || cat === 'pinceis' || cat === 'unhas' ? 5 : 10;
}

// =========================================
// 0. SISTEMA DE SACOLA PERSISTENTE
// =========================================
function obterSacola() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
    } catch {
        return [];
    }
}

function salvarSacola(lista) {
    try {
        localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(lista));
    } catch { /* navegador bloqueou o armazenamento: segue sem salvar */ }
    atualizarContadorSacola();
}

function adicionarItemSacola(nome, preco = 10, qtd = 1) {
    const sacola = obterSacola();
    const existente = sacola.find((item) => item.nome.toLowerCase() === nome.toLowerCase());
    if (existente) {
        existente.qtd += qtd;
    } else {
        sacola.push({ nome, preco: Number(preco), qtd });
    }
    salvarSacola(sacola);
    exibirAvisoSacola(`"${nome}" adicionado à sacola`);
}

function alterarQuantidadeSacola(index, delta) {
    const sacola = obterSacola();
    if (!sacola[index]) return;
    sacola[index].qtd += delta;
    if (sacola[index].qtd <= 0) sacola.splice(index, 1);
    salvarSacola(sacola);
    renderizarSacolaCotacao();
}

function removerItemSacola(index) {
    const sacola = obterSacola();
    sacola.splice(index, 1);
    salvarSacola(sacola);
    renderizarSacolaCotacao();
}

function limparSacola() {
    try { localStorage.removeItem(CHAVE_CARRINHO); } catch { /* ignora */ }
    atualizarContadorSacola();
    renderizarSacolaCotacao();
}

function formatarReal(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function atualizarContadorSacola() {
    const badge = document.getElementById('sacola-badge');
    if (!badge) return;
    const totalQtd = obterSacola().reduce((soma, item) => soma + item.qtd, 0);
    badge.textContent = totalQtd;
    badge.style.display = totalQtd > 0 ? 'inline-flex' : 'none';
}

function exibirAvisoSacola(texto) {
    let toast = document.getElementById('toast-loja');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-loja';
        toast.className = 'toast-loja';
        toast.setAttribute('role', 'status');
        document.body.appendChild(toast);
    }
    toast.textContent = texto;
    toast.classList.add('visivel');
    clearTimeout(window._timerToast);
    window._timerToast = setTimeout(() => toast.classList.remove('visivel'), 2400);
}

function iniciarBotaoFlutuante() {
    if (document.getElementById('sacola-flutuante')) return;
    const btn = document.createElement('a');
    btn.id = 'sacola-flutuante';
    btn.href = 'cotacao.html';
    btn.className = 'sacola-flutuante';
    btn.setAttribute('aria-label', 'Abrir sacola de pedidos');
    btn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>
        </svg>
        <span>Sacola</span><span class="sacola-badge" id="sacola-badge">0</span>`;
    document.body.appendChild(btn);
    atualizarContadorSacola();
}

function iniciarBotoesLoja() {
    // Botão "+ Sacola" dos produtos (nome e preço vêm do próprio HTML)
    document.querySelectorAll('.btn-add-sacola').forEach((btn) => {
        btn.addEventListener('click', () => {
            adicionarItemSacola(btn.dataset.nome, Number(btn.dataset.preco) || 10, 1);
        });
    });

    // Itens das categorias: clique adiciona direto na sacola
    document.querySelectorAll('.pill').forEach((pill) => {
        pill.addEventListener('click', (e) => {
            e.preventDefault();
            const nome = pill.textContent.trim();
            const url = new URL(pill.href, window.location.href);
            const cat = url.searchParams.get('cat') || '';
            adicionarItemSacola(nome, precoDaCategoria(cat), 1);
        });
    });
}

function renderizarSacolaCotacao() {
    const listaEl = document.getElementById('sacola-cotacao-lista');
    const totalEl = document.getElementById('sacola-total-valor');
    if (!listaEl || !totalEl) return;

    const sacola = obterSacola();
    if (sacola.length === 0) {
        listaEl.innerHTML = `<p class="sacola-vazia">Sua sacola está vazia. Volte à loja para adicionar produtos ou preencha um item abaixo.</p>`;
        totalEl.textContent = formatarReal(0);
        return;
    }

    listaEl.innerHTML = sacola.map((item, i) => `
        <div class="sacola-item">
            <div class="sacola-item-info">
                <strong>${escapar(item.nome)}</strong>
                <span>${formatarReal(item.preco)} un.</span>
            </div>
            <div class="sacola-controles">
                <button type="button" onclick="alterarQuantidadeSacola(${i}, -1)" aria-label="Diminuir">−</button>
                <span>${item.qtd}</span>
                <button type="button" onclick="alterarQuantidadeSacola(${i}, 1)" aria-label="Aumentar">+</button>
                <button type="button" class="btn-rem" onclick="removerItemSacola(${i})" aria-label="Remover">×</button>
            </div>
        </div>
    `).join('');

    const total = sacola.reduce((acc, item) => acc + item.preco * item.qtd, 0);
    totalEl.textContent = formatarReal(total);
}

iniciarBotaoFlutuante();
iniciarBotoesLoja();

// =========================================
// 1. MENU DO CELULAR
// =========================================
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (burger && menu) {
    burger.addEventListener('click', () => {
        const aberto = menu.classList.toggle('aberto');
        burger.setAttribute('aria-expanded', aberto);
    });
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
        menu.classList.remove('aberto');
        burger.setAttribute('aria-expanded', 'false');
    }));
}

// =========================================
// 2. NOME GIGANTE NO RODAPÉ
// =========================================
const gigante = document.getElementById('gigante');
function ajustarGigante() {
    if (!gigante) return;
    gigante.style.fontSize = '100px';
    const larguraMax = Math.min(gigante.parentElement.clientWidth - 48, 1140);
    const atual = gigante.scrollWidth;
    if (atual > 0) gigante.style.fontSize = Math.floor((100 * larguraMax) / atual) + 'px';
}
window.addEventListener('load', ajustarGigante);
window.addEventListener('resize', ajustarGigante);
if (document.fonts) document.fonts.ready.then(ajustarGigante);

// =========================================
// 3. APARECER AO ROLAR + CABEÇALHO
// =========================================
const revelar = document.querySelectorAll('.rev');
if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add('vis');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });
    revelar.forEach((el) => obs.observe(el));
} else {
    revelar.forEach((el) => el.classList.add('vis'));
}

const header = document.getElementById('topo');
function marcarCabecalho() {
    if (header) header.classList.toggle('rolado', window.scrollY > 30);
}
window.addEventListener('scroll', marcarCabecalho, { passive: true });
marcarCabecalho();

// =========================================
// 4. ABAS DE CATEGORIAS (só na index)
// =========================================
const abas = document.querySelectorAll('.aba');
abas.forEach((aba) => {
    aba.addEventListener('click', () => {
        abas.forEach((a) => a.classList.remove('ativa'));
        document.querySelectorAll('.pills').forEach((p) => p.classList.remove('ativa'));
        aba.classList.add('ativa');
        document.getElementById('grupo-' + aba.dataset.grupo)?.classList.add('ativa');
    });
});


// =========================================
// 4b. FILTRO DE PRODUTOS (abas "Todos / Rosto / Olhos...")
// =========================================
const filtros = document.querySelectorAll('.filtro');
filtros.forEach((btn) => {
    btn.addEventListener('click', () => {
        filtros.forEach((f) => f.classList.remove('ativa'));
        btn.classList.add('ativa');
        const grupo = btn.dataset.filtro;
        document.querySelectorAll('#grade .prod').forEach((card) => {
            const mostra = grupo === 'todos' || card.dataset.grupo === grupo;
            card.classList.toggle('escondido', !mostra);
            if (mostra) {
                card.classList.add('vis');           // já aparece (sem esperar a rolagem)
                card.classList.remove('entra');
                void card.offsetWidth;               // reinicia a animação
                card.classList.add('entra');
            }
        });
    });
});

// =========================================
// 4c. CONTAGEM REGRESSIVA (Especial de Natal)
// =========================================
const contagem = document.getElementById('contagem');
if (contagem) {
    const fim = new Date(contagem.dataset.fim).getTime();
    const dois = (n) => String(n).padStart(2, '0');
    function atualizarContagem() {
        let resto = Math.max(0, fim - Date.now());
        const d = Math.floor(resto / 86400000); resto -= d * 86400000;
        const h = Math.floor(resto / 3600000); resto -= h * 3600000;
        const m = Math.floor(resto / 60000); resto -= m * 60000;
        const sg = Math.floor(resto / 1000);
        document.getElementById('ct-d').textContent = dois(d);
        document.getElementById('ct-h').textContent = dois(h);
        document.getElementById('ct-m').textContent = dois(m);
        document.getElementById('ct-s').textContent = dois(sg);
    }
    atualizarContagem();
    setInterval(atualizarContagem, 1000);
}

// =========================================
// 4d. VOLTAR AO TOPO + TELA DE ABERTURA
// =========================================
const botaoTopo = document.getElementById('topo-btn');
if (botaoTopo) {
    window.addEventListener('scroll', () => {
        botaoTopo.classList.toggle('visivel', window.scrollY > 700);
    }, { passive: true });
}

const abertura = document.getElementById('carregando');
if (abertura) {
    const fechar = () => { abertura.classList.add('pronto'); };
    if (document.readyState === 'complete') setTimeout(fechar, 500);
    else window.addEventListener('load', () => setTimeout(fechar, 500));
}

// =========================================
// 5. CONTADORES (só na index)
// =========================================
document.querySelectorAll('[data-alvo]').forEach((el) => {
    const alvo = Number(el.dataset.alvo);
    const obsNum = new IntersectionObserver((entradas, o) => {
        entradas.forEach((e) => {
            if (!e.isIntersecting) return;
            o.unobserve(el);
            if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                el.textContent = alvo.toLocaleString('pt-BR');
                return;
            }
            const ini = performance.now();
            (function passo(agora) {
                const p = Math.min((agora - ini) / 1600, 1);
                el.textContent = Math.floor(p * alvo).toLocaleString('pt-BR');
                if (p < 1) requestAnimationFrame(passo);
            })(ini);
        });
    }, { threshold: 0.6 });
    obsNum.observe(el);
});

// =========================================
// 6. PÁGINA DE COTAÇÃO + WHATSAPP
// =========================================
const form = document.getElementById('form-cotacao');
if (form) {
    const campoProduto = document.getElementById('produto');
    const campoCategoria = document.getElementById('categoria');
    const campoTelefone = document.getElementById('telefone');
    const sucesso = document.getElementById('sucesso');

    renderizarSacolaCotacao();

    const params = new URLSearchParams(window.location.search);
    if (params.get('produto')) campoProduto.value = params.get('produto');
    if (params.get('cat')) campoCategoria.value = params.get('cat');

    const btnAddAvulso = document.getElementById('btn-add-avulso');
    if (btnAddAvulso) {
        btnAddAvulso.addEventListener('click', () => {
            const catTexto = campoCategoria.selectedOptions[0]?.text || '';
            const nomeItem = campoProduto.value.trim() || (campoCategoria.value ? catTexto : '');
            const qtd = Math.max(1, Number(document.getElementById('quantidade').value) || 1);
            if (!nomeItem) {
                exibirAvisoSacola('Escolha uma categoria ou digite o produto.');
                return;
            }
            adicionarItemSacola(nomeItem, precoDaCategoria(campoCategoria.value), qtd);
            renderizarSacolaCotacao();
            campoProduto.value = '';
            document.getElementById('quantidade').value = '1';
        });
    }

    campoTelefone.addEventListener('input', () => {
        let n = campoTelefone.value.replace(/\D/g, '').slice(0, 11);
        if (n.length > 6) {
            const corte = n.length === 11 ? 7 : 6;
            n = `(${n.slice(0, 2)}) ${n.slice(2, corte)}-${n.slice(corte)}`;
        } else if (n.length > 2) {
            n = `(${n.slice(0, 2)}) ${n.slice(2)}`;
        } else if (n.length > 0) {
            n = `(${n}`;
        }
        campoTelefone.value = n;
    });

    function erro(idCampo, idErro, texto) {
        document.getElementById(idErro).textContent = texto;
        document.getElementById(idCampo).classList.toggle('invalido', texto !== '');
        return texto === '';
    }

    function validar() {
        let ok = true;
        const sacola = obterSacola();
        const nome = document.getElementById('nome').value.trim();
        ok = erro('nome', 'erro-nome', nome.length < 3 ? 'Digite seu nome completo.' : '') && ok;

        const email = document.getElementById('email').value.trim();
        ok = erro('email', 'erro-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Digite um e-mail válido.') && ok;

        ok = erro('telefone', 'erro-telefone', campoTelefone.value.replace(/\D/g, '').length < 10 ? 'Digite um telefone com DDD.' : '') && ok;

        const precisaCat = sacola.length === 0 && campoCategoria.value === '' && campoProduto.value.trim() === '';
        ok = erro('categoria', 'erro-categoria', precisaCat ? 'Adicione itens à sacola ou escolha uma categoria.' : '') && ok;

        const qtd = Number(document.getElementById('quantidade').value);
        ok = erro('quantidade', 'erro-quantidade', qtd < 1 ? 'A quantidade mínima é 1.' : '') && ok;

        const aceite = document.getElementById('aceite').checked;
        document.getElementById('erro-aceite').textContent = aceite ? '' : 'É preciso concordar para enviar.';
        return ok && aceite;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        sucesso.hidden = true;
        if (!validar()) return;

        const sacola = obterSacola();
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefone = campoTelefone.value;
        const produto = campoProduto.value.trim();
        const categoriaTxt = campoCategoria.value ? campoCategoria.selectedOptions[0].text : '';
        const quantidade = Number(document.getElementById('quantidade').value);
        const mensagem = document.getElementById('mensagem').value.trim();

        // Mensagem do WhatsApp em texto simples (*negrito* é formatação do próprio WhatsApp)
        const linhas = [
            `*PEDIDO DE COTAÇÃO — DAMA DA NOITE ECLIPSE*`,
            ``,
            `*Cliente:* ${nome}`,
            `*WhatsApp:* ${telefone}`,
            `*E-mail:* ${email}`,
            ``
        ];

        if (sacola.length > 0) {
            linhas.push(`*ITENS NA SACOLA:*`);
            sacola.forEach((item) => {
                linhas.push(`- ${item.qtd}x ${item.nome} — ${formatarReal(item.preco * item.qtd)}`);
            });
            const total = sacola.reduce((acc, item) => acc + item.preco * item.qtd, 0);
            linhas.push(``);
            linhas.push(`*Total estimado:* ${formatarReal(total)}`);
        }

        if (produto || categoriaTxt) {
            linhas.push(`*Item extra:* ${quantidade}x ${produto || categoriaTxt}`);
        }

        if (mensagem) {
            linhas.push(``);
            linhas.push(`*Observações:* ${mensagem}`);
        }

        const linkWhats = `https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(linhas.join('\n'))}`;

        sucesso.innerHTML = `Obrigada, ${escapar(nome.split(' ')[0])}! Abrindo seu pedido no WhatsApp...<br><a href="${linkWhats}" target="_blank" rel="noopener" style="text-decoration:underline;display:inline-block;margin-top:8px">Clique aqui caso o WhatsApp não abra automaticamente</a>`;
        sucesso.hidden = false;
        window.open(linkWhats, '_blank', 'noopener');
    });
}
