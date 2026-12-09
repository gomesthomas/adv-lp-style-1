import React from 'react';
import {
  Briefcase,
  Building2,
  Users,
  Landmark,
  Scale,
  CreditCard,
  Instagram,
  Menu,
  X,
  ChevronDown,
  type LucideIcon,
} from 'lucide-react';
import imagens from './imagens.json';
import { WHATSAPP_URL, escritorio, enderecoCompleto } from './dados';
import { areasPublicas, type IconeArea } from './areas';
import type { Migalha } from './seo';

// ---------------------------------------------------------------------------
// Utilitários
// ---------------------------------------------------------------------------

/** Marca de pendência visível. Bloqueia o build de produção (ver scripts/prerender.mjs). */
export function Pendente({ rotulo }: { rotulo: string }) {
  return (
    <span data-pendente={rotulo} className="bg-amber-100 text-amber-900 px-1">
      [a confirmar: {rotulo}]
    </span>
  );
}

const ICONES: Record<IconeArea, LucideIcon> = {
  trabalho: Briefcase,
  previdencia: Building2,
  familia: Users,
  tributario: Landmark,
  bancario: CreditCard,
  civil: Scale,
};

export function IconeArea({ icone, className = '' }: { icone: IconeArea; className?: string }) {
  const I = ICONES[icone];
  return <I aria-hidden="true" strokeWidth={1.5} className={className} />;
}

type NomeImagem = keyof typeof imagens;

/** Foto responsiva (AVIF/WebP) com dimensões explícitas. */
export function Foto({
  nome,
  alt,
  sizes,
  className = '',
  prioridade = false,
}: {
  nome: NomeImagem;
  alt: string;
  sizes: string;
  className?: string;
  prioridade?: boolean;
}) {
  const img = imagens[nome];
  const srcset = (ext: string) => img.larguras.map((w) => `/img/${nome}-${w}.${ext} ${w}w`).join(', ');
  const maior = img.larguras[img.larguras.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={srcset('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcset('webp')} sizes={sizes} />
      <img
        src={`/img/${nome}-${maior}.webp`}
        alt={alt}
        width={img.largura}
        height={img.altura}
        className={className}
        loading={prioridade ? 'eager' : 'lazy'}
        decoding={prioridade ? 'sync' : 'async'}
        {...(prioridade ? { fetchPriority: 'high' as const } : {})}
      />
    </picture>
  );
}

/** Seção com animação de entrada (substitui o FadeInSection com motion, agora em CSS). */
export function Secao({
  children,
  id,
  className = '',
  revelar = true,
  rotulo,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  revelar?: boolean;
  rotulo?: string;
}) {
  return (
    <section id={id} className={className} {...(revelar ? { 'data-reveal': '' } : {})} aria-labelledby={rotulo}>
      {children}
    </section>
  );
}

export const linkWhatsApp = {
  href: WHATSAPP_URL,
  target: '_blank',
  rel: 'noopener noreferrer',
  'data-track': 'whatsapp',
} as const;

// ---------------------------------------------------------------------------
// Cabeçalho
// ---------------------------------------------------------------------------

const NAV = [
  { nome: 'Início', href: '/' },
  { nome: 'O escritório', href: '/sobre-o-escritorio' },
  { nome: 'Equipe', href: '/equipe' },
  { nome: 'Blog', href: '/blog' },
  { nome: 'Contato', href: '/contato' },
];

const linkNav = 'whitespace-nowrap text-sm font-medium text-slate-600 hover:text-primary-texto transition-colors duration-300';

function Header({ caminho }: { caminho: string }) {
  const atual = (href: string) => (href === caminho ? { 'aria-current': 'page' as const } : {});
  const areas = areasPublicas();
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 py-4 lg:px-12">
        <a href="/" className="flex items-center gap-2 shrink-0" aria-label={`${escritorio.nome}, página inicial`}>
          <img src="/logo.svg" alt="Louzada & Sousa" width="160" height="40" className="h-6 sm:h-8 md:h-10 w-auto transition-all" />
        </a>

        <nav aria-label="Principal" className="hidden xl:flex items-center gap-8">
          <a className={linkNav} href="/" {...atual('/')}>Início</a>
          <a className={linkNav} href="/sobre-o-escritorio" {...atual('/sobre-o-escritorio')}>O escritório</a>
          <a className={linkNav} href="/equipe" {...atual('/equipe')}>Equipe</a>
          <div className="relative group">
            <a className={`${linkNav} inline-flex items-center gap-1`} href="/#areas">
              Áreas de atuação <ChevronDown aria-hidden="true" className="w-4 h-4" />
            </a>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute left-0 top-full pt-3">
              <ul className="min-w-60 border border-slate-100 bg-white shadow-lg py-2">
                {areas.map((a) => (
                  <li key={a.slug}>
                    <a className="block px-4 py-2 text-sm text-slate-600 hover:text-primary-texto hover:bg-slate-50" href={`/${a.slug}`} {...atual(`/${a.slug}`)}>
                      {a.nome}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <a className={linkNav} href="/blog" {...atual('/blog')}>Blog</a>
          <a className={linkNav} href="/contato" {...atual('/contato')}>Contato</a>
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <a
            {...linkWhatsApp}
            className="bg-primary text-[#29171E] px-3 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold hover:bg-opacity-90 transition-all duration-300 cursor-pointer inline-block rounded-sm whitespace-nowrap"
          >
            Fale conosco
          </a>
          <details className="xl:hidden menu-mobile">
            <summary className="list-none cursor-pointer p-2 text-slate-700" aria-label="Abrir menu">
              <Menu aria-hidden="true" className="w-6 h-6 icone-abrir" />
              <X aria-hidden="true" className="w-6 h-6 icone-fechar" />
            </summary>
            <nav aria-label="Menu móvel" className="absolute left-0 right-0 top-full border-b border-slate-100 bg-white shadow-lg">
              <ul className="px-6 py-4 space-y-1">
                {NAV.slice(0, 3).map((n) => (
                  <li key={n.href}><a className="block py-2 text-base text-slate-700 hover:text-primary-texto" href={n.href} {...atual(n.href)}>{n.nome}</a></li>
                ))}
                <li className="pt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Áreas de atuação</li>
                {areas.map((a) => (
                  <li key={a.slug}><a className="block py-2 pl-3 text-base text-slate-700 hover:text-primary-texto" href={`/${a.slug}`} {...atual(`/${a.slug}`)}>{a.nome}</a></li>
                ))}
                {NAV.slice(3).map((n) => (
                  <li key={n.href}><a className="block py-2 text-base text-slate-700 hover:text-primary-texto" href={n.href} {...atual(n.href)}>{n.nome}</a></li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

// ---------------------------------------------------------------------------
// Rodapé
// ---------------------------------------------------------------------------

function Footer({ mostrarPreferencias }: { mostrarPreferencias: boolean }) {
  const e = escritorio;
  const tituloColuna = 'font-semibold text-[#29171E] mb-6';
  const linkRodape = 'text-sm text-slate-500 hover:text-primary-texto transition-colors';
  return (
    <footer className="bg-white border-t border-slate-100 py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img src="/logo.svg" alt="Louzada & Sousa" width="190" height="48" loading="lazy" className="h-12 w-auto" />
            </div>
            <p className="text-slate-500 max-w-sm mb-6">
              Comprometidos com a excelência jurídica e a defesa intransigente dos direitos de nossos clientes.
            </p>
            <div className="flex gap-4">
              <a
                className="w-10 h-10 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-primary-texto hover:border-primary transition-all"
                href={e.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram do escritório (abre em nova aba)"
                data-track="instagram"
              >
                <Instagram aria-hidden="true" className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <p className={tituloColuna}>Áreas de atuação</p>
            <ul className="space-y-3">
              {areasPublicas().map((a) => (
                <li key={a.slug}><a className={linkRodape} href={`/${a.slug}`}>{a.nome}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className={tituloColuna}>Institucional</p>
            <ul className="space-y-3">
              <li><a className={linkRodape} href="/sobre-o-escritorio">O escritório</a></li>
              <li><a className={linkRodape} href="/equipe">Equipe</a></li>
              <li><a className={linkRodape} href="/blog">Blog</a></li>
              <li><a className={linkRodape} href="/contato">Contato</a></li>
              <li><a className={linkRodape} href="/politica-de-privacidade">Política de privacidade</a></li>
              {mostrarPreferencias && (
                <li><button type="button" className={`${linkRodape} cursor-pointer`} data-abrir-consentimento>Preferências de cookies</button></li>
              )}
            </ul>
          </div>
          <div>
            <p className={tituloColuna}>Localização</p>
            <address className="not-italic">
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                {e.endereco.logradouro} <br />
                {e.endereco.bairro}, {e.endereco.cidade} - {e.endereco.uf}
                {e.endereco.cep && <><br />CEP {e.endereco.cep}</>}
              </p>
              <p className="text-sm"><a className={linkRodape} href={`mailto:${e.email}`} data-track="email">{e.email}</a></p>
              <p className="text-sm mb-4"><a className={linkRodape} href={`tel:${e.telefoneE164}`} data-track="telefone">{e.telefone}</a></p>
            </address>
            <a
              {...linkWhatsApp}
              className="bg-primary text-[#29171E] px-6 py-2.5 text-sm font-semibold hover:bg-opacity-90 transition-all duration-300 cursor-pointer inline-block rounded-sm"
            >
              Fale Conosco
            </a>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-100 text-center text-xs text-slate-500 space-y-1">
          <p>
            © {new Date().getFullYear()} {e.nome}. Todos os direitos reservados.{' '}
            {e.registroSociedadeOab ? `Registro na OAB/MG: ${e.registroSociedadeOab}.` : <Pendente rotulo="registro da sociedade na OAB/MG" />}
          </p>
          <p className="sr-only">{enderecoCompleto()}</p>
        </div>
      </div>
    </footer>
  );
}

// ---------------------------------------------------------------------------
// Migalhas de pão e layout
// ---------------------------------------------------------------------------

export function Migalhas({ itens }: { itens: Migalha[] }) {
  return (
    <nav aria-label="Você está em" className="text-sm text-slate-500 mb-8">
      <ol className="flex flex-wrap items-center gap-2">
        {itens.map((m, i) => (
          <li key={m.caminho} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === itens.length - 1 ? (
              <span aria-current="page" className="text-slate-700">{m.nome}</span>
            ) : (
              <a className="hover:text-primary-texto" href={m.caminho}>{m.nome}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Layout({
  caminho,
  children,
  aviso,
}: {
  caminho: string;
  children: React.ReactNode;
  aviso?: string;
}) {
  const mostrarPreferencias = Boolean(import.meta.env.VITE_GA4_ID);
  return (
    <div className="relative flex min-h-screen flex-col bg-white">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#29171E] focus:shadow">
        Pular para o conteúdo
      </a>
      {aviso && (
        <div role="note" className="bg-amber-100 text-amber-900 text-sm text-center px-6 py-2">{aviso}</div>
      )}
      <Header caminho={caminho} />
      <main id="conteudo" className="flex-grow" tabIndex={-1}>
        {children}
      </main>
      <Footer mostrarPreferencias={mostrarPreferencias} />
    </div>
  );
}

/** Cabeçalho padrão das páginas internas. */
export function TopoPagina({
  migalhas,
  titulo,
  subtitulo,
}: {
  migalhas: Migalha[];
  titulo: string;
  subtitulo?: React.ReactNode;
}) {
  return (
    <div className="bg-slate-50 px-6 lg:px-12 pt-10 pb-16">
      <div className="max-w-7xl mx-auto">
        <Migalhas itens={migalhas} />
        <h1 className="text-4xl lg:text-5xl font-bold text-[#29171E] mb-4">{titulo}</h1>
        <div className="h-1 w-20 bg-primary mb-6"></div>
        {subtitulo && <div className="text-lg text-slate-600 max-w-3xl leading-relaxed">{subtitulo}</div>}
      </div>
    </div>
  );
}
