import React from 'react';
import { MapPin, Phone, Mail, MessageCircle, Instagram, Clock } from 'lucide-react';
import { Foto, IconeArea, Layout, Pendente, Secao, TopoPagina, linkWhatsApp } from '../componentes';
import { equipe, escritorio, linkMapa, faq } from '../dados';
import { areaPorSlug, areasPublicas, type Area } from '../areas';
import type { Artigo } from '../blog';
import type { Migalha } from '../seo';
import { Valores } from './Home';

const INICIO: Migalha = { nome: 'Início', caminho: '/' };
const AVISO_RASCUNHO =
  'Rascunho para revisão das sócias — página fora do sitemap e marcada como noindex.';

const h2 = 'text-3xl font-light text-[#29171E] mb-6';
const paragrafo = 'text-slate-600 leading-relaxed mb-4';

function ChamadaContato({ titulo = 'Fale com o escritório' }: { titulo?: string }) {
  return (
    <Secao className="py-20 px-6 lg:px-12 bg-[#29171E] text-white" rotulo="titulo-chamada">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <div>
          <h2 id="titulo-chamada" className="text-3xl font-light mb-3">{titulo}</h2>
          <p className="text-slate-400 max-w-xl">
            Atendimento presencial em Ipatinga (MG) e contato pelo WhatsApp, telefone {escritorio.telefone} ou e-mail {escritorio.email}.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 shrink-0">
          <a {...linkWhatsApp} className="bg-primary text-[#29171E] px-8 py-4 text-base font-semibold hover:bg-opacity-90 transition-all duration-300 inline-block text-center rounded-sm">
            Agende uma consulta
          </a>
          <a href="/contato" className="border border-white/30 px-8 py-4 text-base font-semibold hover:bg-white/10 transition-all duration-300 inline-block text-center rounded-sm">
            Outras formas de contato
          </a>
        </div>
      </div>
    </Secao>
  );
}

// ---------------------------------------------------------------------------
// Área de atuação
// ---------------------------------------------------------------------------

export function PaginaArea({ area, artigos }: { area: Area & { slug: string }; artigos: Artigo[] }) {
  const responsaveis = equipe.filter((p) => p.areas.includes(area.slug));
  const relacionadas = (area.relacionadas ?? []).map(areaPorSlug).filter((a): a is Area => Boolean(a && a.slug && a.confirmada));
  const doTema = artigos.filter((a) => a.tema === area.slug);
  return (
    <Layout caminho={`/${area.slug}`} aviso={area.confirmada ? undefined : AVISO_RASCUNHO}>
      <TopoPagina
        migalhas={[INICIO, { nome: 'Áreas de atuação', caminho: '/#areas' }, { nome: area.nome, caminho: `/${area.slug}` }]}
        titulo={area.h1 ?? area.nome}
        subtitulo={area.intro?.[0]}
      />
      <div className="px-6 lg:px-12 py-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2">
          {area.intro?.slice(1).map((p) => <p key={p} className={paragrafo}>{p}</p>)}
          {area.temas && (
            <section aria-labelledby="titulo-temas" className="mt-12">
              <h2 id="titulo-temas" className={h2}>Temas atendidos</h2>
              <ul className="grid sm:grid-cols-2 gap-px bg-slate-200 border border-slate-200">
                {area.temas.map((t) => (
                  <li key={t} className="bg-white p-6 text-slate-700 flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary"></span>
                    {t}
                  </li>
                ))}
              </ul>
            </section>
          )}
          {area.secoes?.map((s) => (
            <section key={s.titulo} className="mt-12">
              <h2 className={h2}>{s.titulo}</h2>
              {s.paragrafos.map((p) => <p key={p} className={paragrafo}>{p}</p>)}
            </section>
          ))}
          {doTema.length > 0 && (
            <section className="mt-12" aria-labelledby="titulo-artigos-area">
              <h2 id="titulo-artigos-area" className={h2}>Artigos sobre o tema</h2>
              <ul className="space-y-3">
                {doTema.map((a) => (
                  <li key={a.slug}><a className="text-[#29171E] underline decoration-primary underline-offset-4 hover:text-primary-texto" href={`/blog/${a.slug}`}>{a.titulo}</a></li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <aside className="space-y-10">
          {responsaveis.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-[#29171E] mb-6">Quem atende</h2>
              <ul className="space-y-6">
                {responsaveis.map((p) => (
                  <li key={p.id} className="flex gap-4 items-center">
                    <div className="w-16 h-20 overflow-hidden bg-slate-200 shrink-0">
                      <Foto nome={p.foto} alt="" sizes="64px" className="h-full w-full object-cover object-top" />
                    </div>
                    <div>
                      <a href={`/equipe#${p.id}`} className="font-semibold text-[#29171E] hover:text-primary-texto">{p.nome}</a>
                      <p className="text-sm text-slate-500">{p.cargo}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {relacionadas.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-[#29171E] mb-6">Outras áreas</h2>
              <ul className="space-y-4">
                {relacionadas.map((r) => (
                  <li key={r.slug}>
                    <a href={`/${r.slug}`} className="flex items-center gap-3 text-slate-700 hover:text-primary-texto">
                      <IconeArea icone={r.icone} className="w-5 h-5 text-primary" />
                      {r.nome}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
      <ChamadaContato />
    </Layout>
  );
}

// ---------------------------------------------------------------------------
// Sobre o escritório
// ---------------------------------------------------------------------------

export function PaginaSobre() {
  const areas = areasPublicas();
  return (
    <Layout caminho="/sobre-o-escritorio">
      <TopoPagina
        migalhas={[INICIO, { nome: 'O escritório', caminho: '/sobre-o-escritorio' }]}
        titulo="Sobre o escritório"
        subtitulo={`${escritorio.nome} é um escritório de advocacia em Ipatinga, Minas Gerais.`}
      />
      <div className="px-6 lg:px-12 py-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <section aria-labelledby="titulo-atuacao">
          <h2 id="titulo-atuacao" className={h2}>Atuação</h2>
          <p className={paragrafo}>O escritório atua nas seguintes áreas:</p>
          <ul className="space-y-3 mb-8">
            {areas.map((a) => (
              <li key={a.slug}>
                <a href={`/${a.slug}`} className="flex items-center gap-3 text-slate-700 hover:text-primary-texto">
                  <IconeArea icone={a.icone} className="w-5 h-5 text-primary" />
                  {a.nome}
                </a>
              </li>
            ))}
          </ul>
          <p className={paragrafo}>
            A equipe é formada pelas advogadas Lívia Louzada e Rayane de Sousa e pelo advogado Igor Oliveira.{' '}
            <a href="/equipe" className="underline decoration-primary underline-offset-4 hover:text-primary-texto">Conheça a equipe</a>.
          </p>
        </section>
        <section aria-labelledby="titulo-modalidades">
          <h2 id="titulo-modalidades" className={h2}>Modalidades de atendimento</h2>
          <p className={paragrafo}>
            <strong className="font-semibold text-[#29171E]">Presencial:</strong> no escritório, na {escritorio.endereco.logradouro}, bairro {escritorio.endereco.bairro}, em Ipatinga (MG).
          </p>
          <p className={paragrafo}>
            <strong className="font-semibold text-[#29171E]">À distância:</strong> com a digitalização dos processos judiciais, o escritório atua em tribunais de todo o Brasil. O primeiro contato pode ser feito pelo WhatsApp, por telefone ou por e-mail.
          </p>
          <p className={paragrafo}>
            <strong className="font-semibold text-[#29171E]">Honorários:</strong> {faq[3].resposta}
          </p>
          {escritorio.horarioTexto && (
            <p className={paragrafo}><strong className="font-semibold text-[#29171E]">Horário:</strong> {escritorio.horarioTexto}</p>
          )}
        </section>
      </div>
      <Valores />
      <ChamadaContato />
    </Layout>
  );
}

// ---------------------------------------------------------------------------
// Equipe
// ---------------------------------------------------------------------------

export function PaginaEquipe() {
  return (
    <Layout caminho="/equipe">
      <TopoPagina
        migalhas={[INICIO, { nome: 'Equipe', caminho: '/equipe' }]}
        titulo="Equipe"
        subtitulo="Conheça as advogadas e o advogado do escritório Louzada & Sousa Advocacia."
      />
      <div className="px-6 lg:px-12 py-20 max-w-7xl mx-auto space-y-24">
        {equipe.map((p, i) => (
          <section key={p.id} id={p.id} aria-labelledby={`nome-${p.id}`} className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start scroll-mt-28">
            <div className={`aspect-[3/4] bg-slate-200 overflow-hidden ${i % 2 ? 'md:order-2' : ''}`}>
              <Foto
                nome={p.foto}
                alt={`Retrato de ${p.nome}, ${p.cargo.toLowerCase()}`}
                sizes="(min-width: 1280px) 384px, (min-width: 768px) calc(33vw - 48px), calc(100vw - 48px)"
                prioridade={i === 0}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="md:col-span-2">
              <h2 id={`nome-${p.id}`} className="text-3xl font-semibold text-[#29171E]">{p.nome}</h2>
              <p className="text-primary-texto font-medium mt-2">{p.cargo}</p>
              <p className="text-sm text-slate-500 mt-1">{p.oab ?? <Pendente rotulo={`inscrição na OAB de ${p.nome}`} />}</p>
              <p className="text-slate-600 leading-relaxed mt-6 max-w-2xl">{p.descricao}</p>
              <ul className="mt-6 flex flex-wrap gap-3">
                {p.areas.map((s) => {
                  const a = areaPorSlug(s);
                  return a && a.confirmada ? (
                    <li key={s}>
                      <a href={`/${s}`} className="inline-flex items-center gap-2 border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:border-primary hover:text-primary-texto">
                        <IconeArea icone={a.icone} className="w-4 h-4 text-primary" />
                        {a.nome}
                      </a>
                    </li>
                  ) : null;
                })}
              </ul>
            </div>
          </section>
        ))}
      </div>
      <ChamadaContato />
    </Layout>
  );
}

// ---------------------------------------------------------------------------
// Contato
// ---------------------------------------------------------------------------

function ItemContato({ icone: I, titulo, children }: { icone: typeof Phone; titulo: string; children: React.ReactNode }) {
  return (
    <div className="bg-white p-8 flex gap-5">
      <I aria-hidden="true" strokeWidth={1.5} className="w-7 h-7 text-primary shrink-0" />
      <div>
        <h2 className="text-lg font-semibold text-[#29171E] mb-2">{titulo}</h2>
        <div className="text-slate-600 leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export function PaginaContato() {
  const e = escritorio;
  const link = 'underline decoration-primary underline-offset-4 hover:text-primary-texto';
  return (
    <Layout caminho="/contato">
      <TopoPagina
        migalhas={[INICIO, { nome: 'Contato', caminho: '/contato' }]}
        titulo="Contato"
        subtitulo="Endereço, telefone e canais de atendimento do escritório Louzada & Sousa Advocacia."
      />
      <div className="px-6 lg:px-12 py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 border border-slate-200">
          <ItemContato icone={MapPin} titulo="Endereço">
            <address className="not-italic">
              {e.endereco.logradouro}<br />
              Bairro {e.endereco.bairro}, {e.endereco.cidade} - {e.endereco.uf}
              {e.endereco.cep && <><br />CEP {e.endereco.cep}</>}
            </address>
            <a className={`${link} inline-block mt-3 text-sm`} href={linkMapa()} target="_blank" rel="noopener noreferrer" data-track="mapa">
              Ver no Google Maps
            </a>
          </ItemContato>
          <ItemContato icone={MessageCircle} titulo="WhatsApp">
            <a className={link} {...linkWhatsApp}>Iniciar conversa pelo WhatsApp</a>
          </ItemContato>
          <ItemContato icone={Phone} titulo="Telefone">
            <a className={link} href={`tel:${e.telefoneE164}`} data-track="telefone">{e.telefone}</a>
          </ItemContato>
          <ItemContato icone={Mail} titulo="E-mail">
            <a className={link} href={`mailto:${e.email}`} data-track="email">{e.email}</a>
          </ItemContato>
          {e.horarioTexto && (
            <ItemContato icone={Clock} titulo="Horário de atendimento">{e.horarioTexto}</ItemContato>
          )}
          <ItemContato icone={Instagram} titulo="Instagram">
            <a className={link} href={e.instagram} target="_blank" rel="noopener noreferrer" data-track="instagram">@louzada.sousa_adv</a>
          </ItemContato>
        </div>
        <p className="text-sm text-slate-500 mt-8 max-w-3xl leading-relaxed">
          Para sua segurança, não envie documentos pessoais ou informações sensíveis por canais públicos. Os dados compartilhados com o escritório são tratados conforme a{' '}
          <a className={link} href="/politica-de-privacidade">Política de privacidade</a>.
        </p>
      </div>
    </Layout>
  );
}

// ---------------------------------------------------------------------------
// Blog
// ---------------------------------------------------------------------------

const dataBr = (iso: string | null) =>
  iso ? new Date(`${iso}T12:00:00Z`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }) : null;

export function PaginaBlog({ artigos }: { artigos: Artigo[] }) {
  return (
    <Layout caminho="/blog">
      <TopoPagina
        migalhas={[INICIO, { nome: 'Blog', caminho: '/blog' }]}
        titulo="Blog"
        subtitulo="Artigos informativos sobre direito do trabalho, previdenciário e de família, escritos pela equipe do escritório."
      />
      <div className="px-6 lg:px-12 py-20 max-w-7xl mx-auto">
        {artigos.length === 0 ? (
          <p className="text-slate-600">Em breve publicaremos os primeiros artigos.</p>
        ) : (
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200">
            {artigos.map((a) => {
              const area = areaPorSlug(a.tema);
              const autor = equipe.find((p) => p.id === a.autor);
              return (
                <li key={a.slug} className="bg-white p-8 flex flex-col">
                  {area && <p className="text-xs font-semibold uppercase tracking-wider text-primary-texto mb-3">{area.nome}</p>}
                  <h2 className="text-xl font-semibold text-[#29171E] mb-3">
                    <a href={`/blog/${a.slug}`} className="hover:text-primary-texto">{a.titulo}</a>
                  </h2>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6 flex-grow">{a.descricao}</p>
                  <p className="text-xs text-slate-500">
                    {autor?.nome}
                    {a.publicado ? ` · ${dataBr(a.publicado)}` : ' · rascunho'}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Layout>
  );
}

export function PaginaArtigo({ artigo }: { artigo: Artigo }) {
  const autor = equipe.find((p) => p.id === artigo.autor);
  const area = areaPorSlug(artigo.tema);
  return (
    <Layout caminho={`/blog/${artigo.slug}`} aviso={artigo.status === 'rascunho' ? AVISO_RASCUNHO : undefined}>
      <article>
        <TopoPagina
          migalhas={[INICIO, { nome: 'Blog', caminho: '/blog' }, { nome: artigo.titulo, caminho: `/blog/${artigo.slug}` }]}
          titulo={artigo.titulo}
          subtitulo={
            <>
              <p className="mb-4">{artigo.descricao}</p>
              <p className="text-sm text-slate-500">
                Por {autor ? <a href={`/equipe#${autor.id}`} className="underline decoration-primary underline-offset-4 hover:text-primary-texto">{autor.nome}</a> : 'equipe do escritório'}
                {artigo.publicado && <> · Publicado em <time dateTime={artigo.publicado}>{dataBr(artigo.publicado)}</time></>}
                {artigo.revisado && artigo.revisado !== artigo.publicado && <> · Revisado em <time dateTime={artigo.revisado}>{dataBr(artigo.revisado)}</time></>}
              </p>
            </>
          }
        />
        <div className="px-6 lg:px-12 py-16 max-w-3xl mx-auto">
          <div className="artigo-corpo" dangerouslySetInnerHTML={{ __html: artigo.html }} />
          {artigo.referencias.length > 0 && (
            <section className="mt-12 pt-8 border-t border-slate-200" aria-labelledby="titulo-referencias">
              <h2 id="titulo-referencias" className="text-xl font-semibold text-[#29171E] mb-4">Referências</h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
                {artigo.referencias.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </section>
          )}
          <p className="mt-12 text-sm text-slate-500 border-l-2 border-primary pl-4">
            Conteúdo de caráter informativo, que não substitui a análise individual de cada caso por um profissional.
            {area?.slug && area.confirmada && (
              <> Saiba mais sobre a atuação do escritório em <a href={`/${area.slug}`} className="underline decoration-primary underline-offset-4 hover:text-primary-texto">{area.nome.toLowerCase()}</a>.</>
            )}
          </p>
        </div>
      </article>
    </Layout>
  );
}

// ---------------------------------------------------------------------------
// Política de privacidade (RASCUNHO para revisão jurídica das sócias)
// ---------------------------------------------------------------------------

export function PaginaPrivacidade({ comGa4 }: { comGa4: boolean }) {
  const e = escritorio;
  const sec = 'mt-10';
  const h = 'text-2xl font-light text-[#29171E] mb-4';
  return (
    <Layout caminho="/politica-de-privacidade">
      <TopoPagina
        migalhas={[INICIO, { nome: 'Política de privacidade', caminho: '/politica-de-privacidade' }]}
        titulo="Política de privacidade"
        subtitulo="Como o escritório trata os dados pessoais de quem visita este site ou entra em contato."
      />
      <div className="px-6 lg:px-12 py-16 max-w-3xl mx-auto text-slate-600 leading-relaxed">
        <section>
          <h2 className={h}>Quem é o controlador</h2>
          <p>
            {e.razaoSocial ?? e.nome}, com endereço na {e.endereco.logradouro}, bairro {e.endereco.bairro}, {e.endereco.cidade} - {e.endereco.uf}. Contato para assuntos de privacidade: <a className="underline decoration-primary underline-offset-4" href={`mailto:${e.email}`}>{e.email}</a>.
          </p>
        </section>
        <section className={sec}>
          <h2 className={h}>Quais dados são tratados</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Contato iniciado por você</strong> (WhatsApp, telefone ou e-mail): nome, número de telefone, e-mail e as informações que você decidir enviar. Este site não possui formulário de contato.</li>
            <li><strong>Estatísticas de acesso</strong> (Vercel Web Analytics): dados agregados e anônimos de navegação, como páginas visitadas, país, tipo de dispositivo e origem do acesso, sem uso de cookies e sem identificação pessoal.</li>
            {comGa4 && (
              <li><strong>Google Analytics 4</strong>: utilizado apenas se você aceitar os cookies de medição no aviso exibido no site.</li>
            )}
            <li><strong>Conteúdos de terceiros</strong>: as fontes tipográficas (Google Fonts) e o quadro de avaliações do Google (Elfsight) são carregados de servidores desses fornecedores, que recebem dados técnicos da conexão, como o endereço IP.</li>
          </ul>
        </section>
        <section className={sec}>
          <h2 className={h}>Para que os dados são usados</h2>
          <p>Para responder ao seu contato, prestar os serviços jurídicos contratados, cumprir obrigações legais e profissionais e entender, de forma agregada, como o site é utilizado.</p>
        </section>
        <section className={sec}>
          <h2 className={h}>Compartilhamento e sigilo</h2>
          <p>Os dados não são vendidos. Informações relacionadas a casos são protegidas pelo sigilo profissional e compartilhadas apenas quando necessário à prestação do serviço ou por obrigação legal. Os eventos de navegação medidos no site não incluem nomes, telefones, mensagens ou detalhes de casos.</p>
        </section>
        <section className={sec}>
          <h2 className={h}>Seus direitos</h2>
          <p>Você pode solicitar confirmação de tratamento, acesso, correção, anonimização, portabilidade ou eliminação de dados, além de informações sobre compartilhamento, nos termos do art. 18 da Lei nº 13.709/2018 (LGPD), pelo e-mail <a className="underline decoration-primary underline-offset-4" href={`mailto:${e.email}`}>{e.email}</a>.</p>
        </section>
        <section className={sec}>
          <h2 className={h}>Atualizações</h2>
          <p>Esta política pode ser atualizada para refletir mudanças no site ou na legislação.</p>
        </section>
      </div>
    </Layout>
  );
}

// ---------------------------------------------------------------------------
// 404
// ---------------------------------------------------------------------------

export function PaginaNaoEncontrada() {
  return (
    <Layout caminho="/404">
      <div className="px-6 lg:px-12 py-32 max-w-3xl mx-auto text-center">
        <p className="text-primary-texto font-semibold mb-4">Erro 404</p>
        <h1 className="text-4xl lg:text-5xl font-bold text-[#29171E] mb-6">Página não encontrada</h1>
        <p className="text-slate-600 mb-10">O endereço acessado não existe ou foi alterado.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/" className="bg-primary text-[#29171E] px-8 py-4 font-semibold rounded-sm hover:bg-opacity-90">Ir para a página inicial</a>
          <a href="/contato" className="border border-slate-200 px-8 py-4 font-semibold rounded-sm text-slate-700 hover:bg-slate-50">Contato</a>
        </div>
      </div>
    </Layout>
  );
}
