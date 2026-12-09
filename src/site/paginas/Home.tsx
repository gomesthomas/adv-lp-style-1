import { Plus } from 'lucide-react';
import { Foto, IconeArea, Layout, Secao, linkWhatsApp } from '../componentes';
import { equipe, faq, valores, escritorio } from '../dados';
import { areas } from '../areas';

// Seções e textos preservados do site publicado em 09/12/2026.

function Hero() {
  return (
    <section className="px-6 py-12 lg:px-12 lg:py-16 max-w-7xl mx-auto" id="inicio" aria-labelledby="titulo-inicio">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h1 id="titulo-inicio" className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-texto" style={{ fontFamily: 'var(--font-display)' }}>
            {escritorio.nome} <span aria-hidden="true">·</span> <span className="whitespace-nowrap">Ipatinga, MG</span>
          </h1>
          <p className="text-5xl lg:text-7xl font-bold text-[#29171E] font-serif">Justiça com clareza e dedicação.</p>
          <p className="text-lg text-slate-500 max-w-md leading-relaxed">
            Soluções jurídicas estratégicas para proteger seus interesses com total transparência e elegância profissional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              {...linkWhatsApp}
              className="bg-primary text-[#29171E] px-8 py-4 text-base font-semibold hover:bg-opacity-90 transition-all duration-300 cursor-pointer inline-block text-center rounded-sm"
            >
              Agende uma consulta
            </a>
            <a
              href="#areas"
              className="border border-slate-200 px-8 py-4 text-base font-semibold hover:bg-slate-50 transition-all duration-300 cursor-pointer inline-block text-center rounded-sm text-slate-700"
            >
              Saiba mais
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden rounded-sm">
          <Foto
            nome="hero"
            prioridade
            alt="As advogadas Lívia Louzada e Rayane de Sousa, do escritório Louzada & Sousa Advocacia"
            sizes="(min-width: 1280px) 584px, (min-width: 1024px) calc(50vw - 88px), calc(100vw - 48px)"
            className="absolute inset-0 h-full w-full object-cover object-center hover:scale-105 transition-transform duration-1000"
          />
        </div>
      </div>
    </section>
  );
}

function Equipe() {
  return (
    <Secao className="bg-slate-50 py-24 px-6 lg:px-12" id="equipe" rotulo="titulo-equipe">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 id="titulo-equipe" className="text-4xl font-light text-[#29171E] mb-4">Nossa equipe</h2>
          <div className="h-1 w-20 bg-primary mb-6"></div>
          <p className="text-slate-600 max-w-2xl leading-relaxed">
            Uma equipe de advogados altamente qualificados, que trabalham sempre buscando os melhores resultados focados na excelência e na defesa incansável dos direitos de cada cliente.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {equipe.map((m) => (
            <div key={m.id} className="group">
              <div className="aspect-[3/4] bg-slate-200 mb-6 overflow-hidden">
                <Foto
                  nome={m.foto}
                  alt={`Retrato de ${m.nome}, ${m.cargo.toLowerCase()}`}
                  sizes="(min-width: 1280px) 384px, (min-width: 768px) calc(33vw - 48px), calc(100vw - 48px)"
                  className="h-full w-full object-cover object-top group-hover:scale-105 transition-all duration-500"
                />
              </div>
              <h3 className="text-xl font-semibold text-[#29171E]">
                <a href={`/equipe#${m.id}`} className="hover:text-primary-texto transition-colors">{m.nome}</a>
              </h3>
              <p className="text-primary-texto text-sm font-medium mt-1 mb-3">{m.cargo}</p>
              <p className="text-slate-500 text-sm leading-relaxed">{m.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </Secao>
  );
}

function Areas() {
  const cards = areas.filter((a) => a.confirmada);
  return (
    <Secao className="py-24 px-6 lg:px-12 max-w-7xl mx-auto" id="areas" rotulo="titulo-areas">
      <div className="mb-16 text-center">
        <h2 id="titulo-areas" className="text-4xl font-light text-[#29171E] mb-4">Áreas de atuação</h2>
        <p className="text-slate-500 max-w-xl mx-auto">Oferecemos suporte jurídico especializado em diversas frentes do direito contemporâneo.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200">
        {cards.map((area) => {
          const conteudo = (
            <>
              <IconeArea icone={area.icone} className="text-primary mb-6 w-[30px] h-[30px]" />
              <h3 className="text-lg font-semibold mb-3">{area.nome}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{area.resumo}</p>
              {area.slug && (
                <span className="mt-6 inline-block text-sm font-semibold text-primary-texto">
                  Saiba mais <span aria-hidden="true">→</span>
                </span>
              )}
            </>
          );
          return area.slug ? (
            <a key={area.nome} href={`/${area.slug}`} className="block bg-white p-10 hover:bg-slate-50 transition-colors">
              {conteudo}
            </a>
          ) : (
            <div key={area.nome} className="bg-white p-10 hover:bg-slate-50 transition-colors">{conteudo}</div>
          );
        })}
      </div>
    </Secao>
  );
}

export function Valores({ comImagem = true }: { comImagem?: boolean }) {
  return (
    <Secao className="py-24 px-6 lg:px-12 bg-[#29171E] text-white" id="valores" rotulo="titulo-valores">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 id="titulo-valores" className="text-4xl font-light mb-8">Nossos valores</h2>
          <div className="space-y-12">
            {valores.map((v) => (
              <div key={v.num} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 border border-primary flex items-center justify-center">
                  <span className="text-primary font-serif italic">{v.num}</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{v.titulo}</h3>
                  <p className="text-slate-400 leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {comImagem && (
          <div className="aspect-square bg-[#1b0f13] relative overflow-hidden">
            <Foto
              nome="missao"
              alt=""
              sizes="(min-width: 1024px) 568px, calc(100vw - 48px)"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        )}
      </div>
    </Secao>
  );
}

function Depoimentos() {
  return (
    <Secao className="py-24 px-6 lg:px-12 bg-slate-50/50" id="depoimentos" rotulo="titulo-depoimentos">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 id="titulo-depoimentos" className="text-4xl font-light text-[#29171E] mb-4">O que dizem sobre nós</h2>
          <div className="flex items-center justify-center gap-2 text-slate-600">
            <span>Avaliações reais de nossos clientes no</span>
            <span className="font-semibold flex items-center gap-1" aria-label="Google">
              <span aria-hidden="true" className="text-blue-500">G</span>
              <span aria-hidden="true" className="text-red-500">o</span>
              <span aria-hidden="true" className="text-yellow-500">o</span>
              <span aria-hidden="true" className="text-blue-500">g</span>
              <span aria-hidden="true" className="text-green-500">l</span>
              <span aria-hidden="true" className="text-red-500">e</span>
            </span>
          </div>
        </div>
        {/* Widget Elfsight (Google Reviews): o script é carregado só quando a seção se aproxima da tela (src/client.ts) */}
        <div className="elfsight-app-da3b67f2-6b6c-41fe-840f-5006e2f8379e" data-elfsight-app-lazy="" data-elfsight></div>
      </div>
    </Secao>
  );
}

export function Faq() {
  return (
    <Secao className="py-24 px-6 lg:px-12 bg-slate-50" id="faq" rotulo="titulo-faq">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 id="titulo-faq" className="text-4xl font-light text-[#29171E] mb-4">Perguntas frequentes</h2>
          <p className="text-slate-500">Esclareça suas principais dúvidas sobre nossos serviços.</p>
        </div>
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {faq.map((f) => (
            <details key={f.pergunta} className="py-8 group faq-item">
              <summary className="w-full flex justify-between items-center gap-4 cursor-pointer text-left list-none">
                <h3 className="text-lg font-medium text-[#29171E]" style={{ fontFamily: 'var(--font-display)' }}>{f.pergunta}</h3>
                <Plus aria-hidden="true" className="w-6 h-6 shrink-0 text-slate-400 group-hover:text-primary-texto transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <div className="faq-resposta mt-4">
                <p className="text-slate-500 leading-relaxed text-sm">{f.resposta}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </Secao>
  );
}

export default function Home() {
  return (
    <Layout caminho="/">
      <Hero />
      <Equipe />
      <Areas />
      <Valores />
      <Depoimentos />
      <Faq />
    </Layout>
  );
}
