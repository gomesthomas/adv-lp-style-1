// JavaScript enviado ao navegador. O conteúdo das páginas já vem pronto no HTML;
// este arquivo cuida só de animações, menu, widget de avaliações e medição.
import './index.css';
import { inject, track } from '@vercel/analytics';

declare global {
  interface Window {
    __lsPronto?: boolean;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

window.__lsPronto = true;
const raiz = document.documentElement;

// --- Animação de entrada das seções (equivalente ao efeito anterior) ---------
const secoes = document.querySelectorAll<HTMLElement>('[data-reveal]');
const reduzirMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduzirMovimento && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -50px 0px' },
  );
  secoes.forEach((s) => io.observe(s));
} else {
  secoes.forEach((s) => s.classList.add('is-visible'));
}

// --- Menu móvel: fecha ao escolher um link ou com Esc ------------------------
const menu = document.querySelector<HTMLDetailsElement>('details.menu-mobile');
if (menu) {
  const resumo = menu.querySelector('summary')!;
  const atualizar = () => resumo.setAttribute('aria-label', menu.open ? 'Fechar menu' : 'Abrir menu');
  menu.addEventListener('toggle', atualizar);
  menu.addEventListener('click', (ev) => {
    if ((ev.target as HTMLElement).closest('a')) menu.open = false;
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && menu.open) {
      menu.open = false;
      resumo.focus();
    }
  });
}

// --- Widget de avaliações (Elfsight): carrega só perto da seção --------------
const widget = document.querySelector('[data-elfsight]');
if (widget) {
  const carregar = () => {
    if (document.querySelector('script[data-elfsight-script]')) return;
    const s = document.createElement('script');
    s.src = 'https://elfsightcdn.com/platform.js';
    s.async = true;
    s.dataset.elfsightScript = '';
    document.body.appendChild(s);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          carregar();
          io.disconnect();
        }
      },
      { rootMargin: '600px 0px' },
    );
    io.observe(widget);
  } else {
    carregar();
  }
}

// --- Medição -----------------------------------------------------------------
// Vercel Web Analytics: sem cookies e sem dados pessoais.
inject();

// Cliques de conversão: registra apenas o tipo de contato e a página de origem.
// Nunca enviar nome, telefone, mensagem ou detalhes do caso.
document.addEventListener('click', (ev) => {
  const alvo = (ev.target as HTMLElement).closest<HTMLElement>('[data-track]');
  if (!alvo) return;
  const evento = `clique_${alvo.dataset.track}`;
  const pagina = location.pathname;
  track(evento, { pagina });
  window.gtag?.('event', evento, { pagina });
});

// Google Analytics 4 — opcional. Só é ativado se VITE_GA4_ID estiver definido
// na Vercel E o visitante aceitar os cookies de medição (LGPD).
const GA4_ID = import.meta.env.VITE_GA4_ID as string | undefined;
const CHAVE = 'ls-consentimento-medicao';

function lerConsentimento(): string | null {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}

function gravarConsentimento(valor: 'aceito' | 'recusado') {
  try {
    localStorage.setItem(CHAVE, valor);
  } catch {
    /* navegação privada: vale só para esta visita */
  }
}

function carregarGa4() {
  if (!GA4_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_ID, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
  document.head.appendChild(s);
}

function mostrarAviso() {
  if (document.getElementById('aviso-cookies')) return;
  const aviso = document.createElement('div');
  aviso.id = 'aviso-cookies';
  aviso.setAttribute('role', 'dialog');
  aviso.setAttribute('aria-label', 'Preferências de cookies');
  aviso.className =
    'fixed bottom-0 inset-x-0 z-[70] border-t border-slate-200 bg-white px-6 py-5 shadow-lg md:bottom-6 md:left-6 md:right-auto md:max-w-md md:border';
  aviso.innerHTML = `
    <p class="text-sm text-slate-600 mb-4">Usamos cookies de medição (Google Analytics) para entender como o site é usado. Você pode aceitar ou recusar. Saiba mais na <a class="underline" href="/politica-de-privacidade">Política de privacidade</a>.</p>
    <div class="flex gap-3">
      <button type="button" data-escolha="aceito" class="bg-primary text-[#29171E] px-5 py-2 text-sm font-semibold rounded-sm cursor-pointer">Aceitar</button>
      <button type="button" data-escolha="recusado" class="border border-slate-200 px-5 py-2 text-sm font-semibold rounded-sm text-slate-700 cursor-pointer">Recusar</button>
    </div>`;
  aviso.addEventListener('click', (ev) => {
    const escolha = (ev.target as HTMLElement).closest<HTMLElement>('[data-escolha]')?.dataset.escolha;
    if (escolha !== 'aceito' && escolha !== 'recusado') return;
    gravarConsentimento(escolha);
    aviso.remove();
    if (escolha === 'aceito') carregarGa4();
    else if (window.gtag) location.reload();
  });
  document.body.appendChild(aviso);
}

if (GA4_ID) {
  const c = lerConsentimento();
  if (c === 'aceito') carregarGa4();
  else if (c === null) mostrarAviso();
  document.querySelectorAll('[data-abrir-consentimento]').forEach((b) => b.addEventListener('click', mostrarAviso));
}

raiz.classList.add('js-pronto');
