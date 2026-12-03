// =========================================
// DAMA DA NOITE ECLIPSE - efeitos.js
// Efeitos visuais: canteiro de flores, vagalumes e pétalas caindo.
// =========================================

const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Gerador de números "aleatórios" que sempre dá o mesmo canteiro
function criarAleatorio(semente) {
    let a = semente;
    return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// =========================================
// 1. CANTEIRO: flores dama-da-noite em SVG
// =========================================
function desenharFlor(r, idPet) {
    const n = 9;
    let petalas = '';
    for (let k = 0; k < n; k++) {
        petalas += `<path d="M0 0C${-r * 0.28} ${-r * 0.35} ${-r * 0.22} ${-r * 0.8} 0 ${-r}C${r * 0.22} ${-r * 0.8} ${r * 0.28} ${-r * 0.35} 0 0Z" fill="url(#${idPet})" stroke="#e8d3a6" stroke-opacity=".55" stroke-width=".5" transform="rotate(${(k * 360) / n})"/>`;
    }
    const r2 = r * 0.62;
    for (let k = 0; k < n; k++) {
        petalas += `<path d="M0 0C${-r2 * 0.3} ${-r2 * 0.35} ${-r2 * 0.24} ${-r2 * 0.8} 0 ${-r2}C${r2 * 0.24} ${-r2 * 0.8} ${r2 * 0.3} ${-r2 * 0.35} 0 0Z" fill="#fffaf0" stroke="#f0e2c6" stroke-opacity=".6" stroke-width=".4" transform="rotate(${(k * 360) / n + 20})"/>`;
    }
    let estames = '';
    for (let k = 0; k < 8; k++) {
        const ang = (k * Math.PI * 2) / 8;
        const x = Math.cos(ang) * r * 0.3, y = Math.sin(ang) * r * 0.3;
        estames += `<line x1="0" y1="0" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e0a82e" stroke-width=".7"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r * 0.05).toFixed(1)}" fill="#f7c948"/>`;
    }
    return `<g class="bloom">${petalas}${estames}<circle r="${(r * 0.1).toFixed(1)}" fill="#e0a82e"/></g>`;
}

function montarJardim(svg, opcoes) {
    const o = Object.assign({ w: 1200, h: 240, qtd: 16, hMin: 60, hMax: 170, rMin: 14, rMax: 26, semente: 7 }, opcoes);
    const rnd = criarAleatorio(o.semente);
    const chaoY = o.h - 26;
    const idPet = `pet-${o.semente}`;
    const defs = `<defs>
        <linearGradient id="${idPet}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f0d9a8"/><stop offset="1" stop-color="#fffaf0"/></linearGradient>
        <linearGradient id="chao-${o.semente}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#13231b"/><stop offset="1" stop-color="#050807"/></linearGradient>
    </defs>`;

    let flores = '';
    for (let i = 0; i < o.qtd; i++) {
        const x = ((i + 0.5) * o.w) / o.qtd + (rnd() - 0.5) * (o.w / o.qtd) * 0.8;
        const altura = o.hMin + rnd() * (o.hMax - o.hMin);
        const curva = (rnd() - 0.5) * 36;
        const r = o.rMin + rnd() * (o.rMax - o.rMin);
        const atraso = (-rnd() * 6).toFixed(2);
        const duracao = (4 + rnd() * 3).toFixed(2);
        const amp = (1.2 + rnd() * 2).toFixed(1);
        const folhaY = -altura * (0.28 + rnd() * 0.2);
        const botao = rnd() > 0.82;

        const cabeca = botao
            ? `<g class="bloom"><ellipse cx="0" cy="${-r * 0.5}" rx="${r * 0.28}" ry="${r * 0.62}" fill="#f4e6c6"/><ellipse cx="0" cy="${-r * 0.5}" rx="${r * 0.12}" ry="${r * 0.55}" fill="#fff8e8" opacity=".8"/></g>`
            : desenharFlor(r, idPet);

        flores += `
        <g transform="translate(${x.toFixed(1)} ${chaoY})">
          <g class="empurra"><g class="balanco" style="animation-duration:${duracao}s;animation-delay:${atraso}s;--amp:${amp}deg">
            <path d="M0 0Q${curva * 0.2} ${-altura * 0.5} ${curva} ${-altura}" fill="none" stroke="#18291f" stroke-width="3" stroke-linecap="round"/>
            <path d="M${curva * 0.3} ${folhaY}c12 -12 34 -10 44 2c-14 9 -34 9 -44 -2z" fill="#16281e"/>
            <path d="M${curva * 0.4} ${folhaY * 0.7}c-12 -12 -34 -10 -44 2c14 9 34 9 44 -2z" fill="#14241b"/>
            <g transform="translate(${curva} ${-altura}) rotate(${((rnd() - 0.5) * 40).toFixed(0)})">${cabeca}</g>
          </g></g>
          <circle class="base" r="1" fill="none"/>
        </g>`;
    }

    let capim = '';
    for (let i = 0; i < 70; i++) {
        const x = rnd() * o.w, hh = 8 + rnd() * 22, inc = (rnd() - 0.5) * 12;
        capim += `<path d="M${x.toFixed(0)} ${o.h - 18}q${(inc / 2).toFixed(1)} ${-hh / 2} ${inc.toFixed(1)} ${-hh}" stroke="#102017" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    }
    const chao = `<path d="M0 ${o.h}V${o.h - 30}C200 ${o.h - 44} 420 ${o.h - 22} 640 ${o.h - 34}S1000 ${o.h - 46} ${o.w} ${o.h - 28}V${o.h}Z" fill="url(#chao-${o.semente})"/>`;
    svg.setAttribute('viewBox', `0 0 ${o.w} ${o.h}`);
    svg.innerHTML = defs + flores + chao + capim;
    return [...svg.querySelectorAll('.empurra')].map((el) => ({
        el,
        base: el.parentNode.querySelector('.base'),
        bloom: el.querySelector('.bloom'),
    }));
}

function ligarJardim(area, flores, aoMover) {
    if (reduzirMovimento || !flores.length) return;
    let ultimo = null, agendado = false;

    function atualizar() {
        agendado = false;
        if (!ultimo) return;
        const { x, y } = ultimo;
        flores.forEach((f) => {
            const b = f.base.getBoundingClientRect();
            const cx = b.left, topo = b.top;
            const dx = cx - x;
            const alcance = 150;
            const distV = Math.max(0, topo - y);
            const forca = Math.max(0, 1 - Math.abs(dx) / alcance) * Math.max(0, 1 - Math.max(0, y - (topo + 20)) / 300 - distV / 400);
            f.el.style.transform = `rotate(${(Math.sign(dx) * forca * 16).toFixed(1)}deg)`;
            f.bloom.classList.toggle('acesa', forca > 0.35);
        });
    }

    function mover(e) {
        const p = e.touches ? e.touches[0] : e;
        ultimo = { x: p.clientX, y: p.clientY };
        if (aoMover) aoMover(ultimo);
        if (!agendado) { agendado = true; requestAnimationFrame(atualizar); }
    }
    function sair() {
        ultimo = null;
        flores.forEach((f) => { f.el.style.transform = ''; f.bloom.classList.remove('acesa'); });
    }
    area.addEventListener('pointermove', mover);
    area.addEventListener('touchmove', mover, { passive: true });
    area.addEventListener('pointerleave', sair);
    area.addEventListener('touchend', sair);
}

function criarEstrelas(el, qtd) {
    if (!el) return;
    const rnd = criarAleatorio(21);
    let html = '';
    for (let i = 0; i < qtd; i++) {
        const t = rnd() < 0.15 ? 2 : 1;
        html += `<i style="left:${(rnd() * 100).toFixed(1)}%;top:${(rnd() * 70).toFixed(1)}%;width:${t}px;height:${t}px;animation-delay:${(-rnd() * 5).toFixed(1)}s;animation-duration:${(3 + rnd() * 4).toFixed(1)}s"></i>`;
    }
    el.innerHTML = html;
}

// =========================================
// 2. VAGALUMES
// =========================================
function iniciarVagalumes(hero, canvas) {
    if (!hero || !canvas || reduzirMovimento) return null;
    const ctx = canvas.getContext('2d');
    let L = 0, A = 0;
    const lista = [];

    function ajustar() {
        const r = hero.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        L = r.width; A = r.height;
        canvas.width = L * dpr; canvas.height = A * dpr;
        canvas.style.width = L + 'px'; canvas.style.height = A + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    ajustar();
    window.addEventListener('resize', ajustar);

    function novo(x, y, ambiente) {
        return {
            x, y,
            vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.4 - 0.05,
            fase: Math.random() * Math.PI * 2,
            ritmo: 0.02 + Math.random() * 0.03,
            raio: 1.6 + Math.random() * 1.6,
            vida: ambiente ? Infinity : 220 + Math.random() * 200,
            idade: 0,
            ambiente,
        };
    }

    const qtdAmbiente = window.innerWidth < 700 ? 4 : 8;
    function sortearAmbiente() { return novo(Math.random() * L, A * (0.5 + Math.random() * 0.4), true); }
    for (let i = 0; i < qtdAmbiente; i++) lista.push(sortearAmbiente());

    let ultimoSpawn = 0;
    function surgir(p) {
        const agora = performance.now();
        if (agora - ultimoSpawn < 70 || lista.length > 70) return;
        ultimoSpawn = agora;
        const r = hero.getBoundingClientRect();
        const x = p.x - r.left, y = p.y - r.top;
        for (let i = 0; i < 2; i++) lista.push(novo(x + (Math.random() - 0.5) * 50, y + (Math.random() - 0.5) * 40, false));
    }

    function quadro() {
        ctx.clearRect(0, 0, L, A);
        ctx.globalCompositeOperation = 'lighter';
        for (let i = lista.length - 1; i >= 0; i--) {
            const v = lista[i];
            v.idade++;
            v.fase += v.ritmo;
            v.vx += Math.cos(v.fase * 1.3) * 0.015;
            v.vy += Math.sin(v.fase) * 0.012;
            v.vx = Math.max(-0.7, Math.min(0.7, v.vx));
            v.vy = Math.max(-0.5, Math.min(0.5, v.vy));
            v.x += v.vx; v.y += v.vy;

            if (v.ambiente) {
                if (v.x < -20) v.x = L + 20; if (v.x > L + 20) v.x = -20;
                if (v.y < A * 0.3) v.vy += 0.02; if (v.y > A * 0.95) v.vy -= 0.02;
            } else if (v.idade > v.vida) {
                lista.splice(i, 1);
                continue;
            }
            const entrada = Math.min(v.idade / 40, 1);
            const saida = v.ambiente ? 1 : Math.min((v.vida - v.idade) / 60, 1);
            const brilho = (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(v.fase * 2.2))) * entrada * saida;
            const raioLuz = v.raio * 9;
            const g = ctx.createRadialGradient(v.x, v.y, 0, v.x, v.y, raioLuz);
            g.addColorStop(0, `rgba(255, 236, 160, ${0.95 * brilho})`);
            g.addColorStop(0.25, `rgba(255, 190, 90, ${0.45 * brilho})`);
            g.addColorStop(1, 'rgba(255, 150, 40, 0)');
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.arc(v.x, v.y, raioLuz, 0, Math.PI * 2); ctx.fill();
        }
        requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
    return surgir;
}

// =========================================
// 3. PÉTALAS CAINDO (Contínuas)
// =========================================
function iniciarPetalas() {
    if (reduzirMovimento) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'petalas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    let L = 0, A = 0;

    function ajustar() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        L = window.innerWidth; A = window.innerHeight;
        canvas.width = L * dpr; canvas.height = A * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    ajustar();
    window.addEventListener('resize', ajustar);

    const qtd = window.innerWidth < 700 ? 8 : 15;
    const petalas = [];
    function nova(inicio) {
        return {
            x: Math.random() * L,
            y: inicio ? Math.random() * A : -30,
            tam: 6 + Math.random() * 8,
            vy: 0.35 + Math.random() * 0.5,
            deriva: 0.4 + Math.random() * 0.8,
            fase: Math.random() * Math.PI * 2,
            giro: Math.random() * Math.PI * 2,
            vgiro: (Math.random() - 0.5) * 0.03,
            virar: Math.random() * Math.PI * 2,
            alfa: 0.4 + Math.random() * 0.35,
        };
    }
    for (let i = 0; i < qtd; i++) petalas.push(nova(true));

    function desenhar(p) {
        const s = p.tam;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.giro);
        ctx.scale(1, Math.cos(p.virar) * 0.8 + 0.2);
        ctx.globalAlpha = p.alfa;
        const g = ctx.createLinearGradient(0, -s, 0, s);
        g.addColorStop(0, '#fffaf0');
        g.addColorStop(1, '#f0d9a8');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.62, -s * 0.5, s * 0.5, s * 0.62, 0, s);
        ctx.bezierCurveTo(-s * 0.5, s * 0.62, -s * 0.62, -s * 0.5, 0, -s);
        ctx.fill();
        ctx.restore();
    }

    let t = 0;
    function quadro() {
        t += 0.012;
        ctx.clearRect(0, 0, L, A);
        petalas.forEach((p, i) => {
            p.y += p.vy;
            p.x += Math.sin(t * 2 + p.fase) * p.deriva * 0.6 + 0.15;
            p.giro += p.vgiro;
            p.virar += 0.035;
            if (p.y > A + 30 || p.x > L + 40) petalas[i] = nova(false);
            desenhar(p);
        });
        requestAnimationFrame(quadro);
    }
    requestAnimationFrame(quadro);
}

// =========================================
// 4. INICIALIZAÇÃO GERAL
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    const hero = document.getElementById('inicio');
    const svgHero = document.getElementById('jardim');
    if (hero && svgHero) {
        criarEstrelas(document.getElementById('ceu'), 70);
        const flores = montarJardim(svgHero, { w: 1200, h: 250, qtd: 17, hMin: 70, hMax: 175, semente: 7 });
        const surgir = iniciarVagalumes(hero, document.getElementById('vagalumes'));
        ligarJardim(hero, flores, surgir);
    }

    const svgMini = document.getElementById('jardim-mini');
    if (svgMini) {
        const flores2 = montarJardim(svgMini, { w: 1200, h: 170, qtd: 20, hMin: 40, hMax: 105, rMin: 11, rMax: 19, semente: 13 });
        ligarJardim(svgMini.parentElement, flores2);
    }

    iniciarPetalas();
});