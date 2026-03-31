import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';


//const WHATSAPP_URL = "https://wa.me/5531995982410?text=";
const WHATSAPP_URL = "https://wa.me/message/ZTFJATTNKIECP1";

function FadeInSection({ children, id, className = "", delay = 0 }: { children: React.ReactNode, id?: string, className?: string, delay?: number }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-12">
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="Louzada & Sousa" className="h-8 md:h-10 w-auto transition-all" />
        </div>
        <nav className="hidden md:flex items-center gap-10">
          <a className="text-sm font-medium text-slate-600 hover:text-primary transition-colors duration-300" href="#inicio">Início</a>
          <a className="text-sm font-medium text-slate-600 hover:text-primary transition-colors duration-300" href="#equipe">Equipe</a>
          <a className="text-sm font-medium text-slate-600 hover:text-primary transition-colors duration-300" href="#areas">Áreas</a>
          <a className="text-sm font-medium text-slate-600 hover:text-primary transition-colors duration-300" href="#valores">Nossos Valores</a>
          <a className="text-sm font-medium text-slate-600 hover:text-primary transition-colors duration-300" href="#faq">FAQ</a>
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary text-white px-6 py-2.5 text-sm font-semibold hover:bg-opacity-90 transition-all duration-300 cursor-pointer inline-block rounded-sm"
        >
          Contato
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <FadeInSection className="px-6 py-12 lg:px-12 lg:py-16 max-w-7xl mx-auto" id="inicio">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h1 className="text-5xl lg:text-7xl font-light leading-tight text-[#29171E]">
            Justiça com clareza e dedicação.
          </h1>
          <p className="text-lg text-slate-500 max-w-md leading-relaxed">
            Soluções jurídicas estratégicas para proteger seus interesses com total transparência e elegância profissional.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-8 py-4 text-base font-semibold hover:bg-opacity-90 transition-all duration-300 cursor-pointer inline-block text-center rounded-sm"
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
          <div
            className="absolute inset-0 bg-cover bg-center hover:scale-105 transition-transform duration-1000 opacity-90"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAsfyLrWKe99hc4ov67nHUKaoUsfgO7uUYTxLVZazdJFS_p8P4PL1MUSPXWdP0FpbiOZSuq1PV0th01rdrCZEJeoGy-moitn8i4Sun9YaGiKbv_nFBHGQcEmZPtKMdIQl2Bpue4CyezJosbxtD4zPLycOiBYBkASRQykq_JJxyWigmraRoIlfWchSs_2Ek9pLdim4kCBUpt6B_dRvPTr1t2m3LcO2vYZ4haugCsM4-tkEGBIfV8JxLMRmMXo8BmNCFOn-o-55vXoyke')" }}
            title="Escritório de advocacia ultra-moderno, iluminado e minimalista com amplas janelas e luz natural"
          ></div>
        </div>
      </div>
    </FadeInSection>
  );
}

function Team() {
  const team = [
    {
      name: "Lívia Louzada",
      role: "Advogada Trabalhista",
      desc: "Formada em Direito em 2017, é especialista em Direito do Trabalho e de Família. Atua com sensibilidade e firmeza na defesa dos direitos das pessoas, acreditando que ser advogada é lutar diariamente por justiça e dar voz a cada história.",
      image: "/livia_louzada.png"
    },
    {
      name: "Rayane de Sousa",
      role: "Advogada Trabalhista",
      desc: "Formada em Direito em 2017, atua com dedicação e empatia na defesa dos direitos das pessoas em diversas áreas jurídicas, com especialização em Direito do Trabalho. Acredita que ser advogada é transformar justiça em realidade, um caso de cada vez.",
      image: "/rayane_de_sousa.png"
    },
    {
      name: "Igor Oliveira",
      role: "Advogado Previdenciário",
      desc: "Formado em Direito em 2016, dedica sua carreira à área previdenciária, com foco na garantia de direitos e na valorização da dignidade humana. Acredita que cada processo é uma oportunidade de promover justiça e transformar vidas.",
      image: "/igor_oliveira.png"
    }
  ];

  return (
    <FadeInSection className="bg-slate-50 py-24 px-6 lg:px-12" id="equipe">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-light text-[#29171E] mb-4">Nossa equipe</h2>
          <div className="h-1 w-20 bg-primary mb-6"></div>
          <p className="text-slate-600 max-w-2xl leading-relaxed">
            Uma equipe de advogados altamente qualificados, que trabalham sempre buscando os melhores resultados focados na excelência e na defesa incansável dos direitos de cada cliente.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member, idx) => (
            <div key={idx} className="group">
              <div className="aspect-[3/4] bg-slate-200 mb-6 overflow-hidden">
                <div
                  className="h-full w-full bg-cover bg-top grayscale-0 group-hover:scale-105 transition-all duration-500"
                  style={{ backgroundImage: `url('${member.image}')` }}
                ></div>
              </div>
              <h3 className="text-xl font-semibold text-[#29171E]">{member.name}</h3>
              <p className="text-primary text-sm font-medium mt-1 mb-3">{member.role}</p>
              <p className="text-slate-500 text-sm leading-relaxed">{member.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}

function PracticeAreas() {
  const areas = [
    {
      icon: "work",
      title: "Direito trabalhista",
      desc: "Atuação dedicada na defesa e garantia dos direitos nas relações de trabalho."
    },
    {
      icon: "corporate_fare",
      title: "Direito corporativo",
      desc: "Assessoria estratégica para empresas de todos os portes."
    },
    {
      icon: "family_restroom",
      title: "Direito de família",
      desc: "Mediação e resolução de conflitos familiares com sensibilidade."
    },
    {
      icon: "account_balance",
      title: "Direito tributário",
      desc: "Planejamento e defesa em questões fiscais complexas."
    }
  ];

  return (
    <FadeInSection className="py-24 px-6 lg:px-12 max-w-7xl mx-auto" id="areas">
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-light text-[#29171E] mb-4">Áreas de atuação</h2>
        <p className="text-slate-500 max-w-xl mx-auto">Oferecemos suporte jurídico especializado em diversas frentes do direito contemporâneo.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200">
        {areas.map((area, idx) => (
          <div key={idx} className="bg-white p-10 hover:bg-slate-50 transition-colors">
            <span className="material-symbols-outlined text-primary mb-6 text-3xl">{area.icon}</span>
            <h3 className="text-lg font-semibold mb-3">{area.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{area.desc}</p>
          </div>
        ))}
      </div>
    </FadeInSection>
  );
}

function Values() {
  const values = [
    {
      num: "01",
      title: "Transparência absoluta",
      desc: "Mantemos nossos clientes informados sobre cada etapa do processo com linguagem acessível."
    },
    {
      num: "02",
      title: "Estratégia personalizada",
      desc: "Cada caso é único e exige uma abordagem desenhada especificamente para seus objetivos."
    },
    {
      num: "03",
      title: "Ética inegociável",
      desc: "Atuamos dentro dos mais rigorosos padrões morais e profissionais do mercado jurídico."
    }
  ];

  return (
    <FadeInSection className="py-24 px-6 lg:px-12 bg-[#29171E] text-white" id="valores">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl font-light mb-8">Nossos valores</h2>
          <div className="space-y-12">
            {values.map((val, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 border border-primary flex items-center justify-center">
                  <span className="text-primary font-serif italic">{val.num}</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{val.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="aspect-square bg-[#1b0f13] relative">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60 grayscale"
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAqt6DdwguXH13HQ_U4hPmUYSxMqA9wDiUPo1B3WxOwZaRnqc04Gm5xRCaW9LEQWKltUKMnSfO_1SLpQOnqYN9-3PgbUr15B-uaE7Kj9JWPAt3hqJGfATMLeg36h9I4fWR6d7_rJWuZNdgawFmtSt98HCIBIA1VS7rowiPJTbFIlRThofD7imIZfmMIbHT14ktij-EghAiCzm0g1s22c319KQbbU2tCpFrhsZOvZh7BQambVLbBpau2-XxAeJs_SjlXDNQnEQ0-IhS9')" }}
          ></div>
        </div>
      </div>
    </FadeInSection>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote: "A clareza com que o Dr. Roberto explicou meu caso me trouxe a segurança que eu precisava para tomar a melhor decisão.",
      author: "Marina Fernandes, CEO"
    },
    {
      quote: "Profissionais extremamente competentes e atenciosos. Resolveram uma questão societária complexa em tempo recorde.",
      author: "Ricardo Menezes, Empresário"
    },
    {
      quote: "O atendimento humanizado e o foco nos resultados fazem deste escritório a minha primeira escolha em assessoria jurídica.",
      author: "Ana Paula Souza, Arquiteta"
    }
  ];

  return (
    <FadeInSection className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <h2 className="text-4xl font-light text-center text-[#29171E] mb-16">Depoimentos</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {testimonials.map((t, idx) => (
          <div key={idx} className="italic text-slate-600 border-l-2 border-primary pl-8 py-4">
            <p className="mb-6 leading-relaxed">"{t.quote}"</p>
            <cite className="not-italic font-semibold text-[#29171E]">— {t.author}</cite>
          </div>
        ))}
      </div>
    </FadeInSection>
  );
}

function FAQ() {
  const faqs = [
    {
      question: "Como funciona a primeira consulta?",
      answer: "Realizamos uma análise preliminar do seu caso para entender a viabilidade jurídica e as possíveis estratégias a serem adotadas."
    },
    {
      question: "Quais documentos são necessários para iniciar um processo?",
      answer: "A documentação varia conforme a natureza da ação. Em geral, solicitamos documentos de identificação e comprovantes relacionados ao fato jurídico."
    },
    {
      question: "O escritório atende em todo o território nacional?",
      answer: "Sim, com a digitalização dos processos judiciais, conseguimos atuar em tribunais de todo o Brasil com a mesma eficiência."
    },
    {
      question: "Quais são as formas de pagamento dos honorários?",
      answer: "Trabalhamos com diversas modalidades, incluindo honorários fixos, por hora trabalhada ou por êxito, dependendo da especificidade do serviço."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <FadeInSection className="py-24 px-6 lg:px-12 bg-slate-50" id="faq">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-[#29171E] mb-4">Perguntas frequentes</h2>
          <p className="text-slate-500">Esclareça suas principais dúvidas sobre nossos serviços.</p>
        </div>
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {faqs.map((faq, index) => (
            <div key={index} className="py-8 group">
              <button
                className="w-full flex justify-between items-center cursor-pointer text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="text-lg font-medium text-[#29171E]" style={{ fontFamily: "var(--font-display)" }}>{faq.question}</h3>
                <span className={`material-symbols-outlined text-slate-400 group-hover:text-primary transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}>
                  add
                </span>
              </button>
              <div className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                  <p className="text-slate-500 leading-relaxed text-sm">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </FadeInSection>
  );
}

function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <img src="/logo.svg" alt="Louzada & Sousa" className="h-12 w-auto" />
            </div>
            <p className="text-slate-500 max-w-sm mb-6">
              Comprometidos com a excelência jurídica e a defesa intransigente dos direitos de nossos clientes.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all" href="#">
                <span className="material-symbols-outlined text-xl">share</span>
              </a>
              <a className="w-10 h-10 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-primary hover:border-primary transition-all" href="#">
                <span className="material-symbols-outlined text-xl">alternate_email</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-[#29171E] mb-6">Localização</h4>
            <p className="text-sm text-slate-500 leading-relaxed mb-4">
              R. Dilermano Réis, 775 - A <br />
              Ideal, Ipatinga - MG
            </p>
            <p className="text-sm text-slate-500">contato@advminimalista.com.br</p>
            <p className="text-sm text-slate-500 mb-4">(31) 99598-2410</p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-6 py-2.5 text-sm font-semibold hover:bg-opacity-90 transition-all duration-300 cursor-pointer inline-block rounded-sm"
            >
              Fale Conosco
            </a>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-100 text-center text-xs text-slate-400">
          © 2024 Louzada & Sousa. Todos os direitos reservados. OAB/SP 000.000.
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="relative flex min-h-screen flex-col bg-white">
      <Header />
      <Analytics />
      <main className="flex-grow">
        <Hero />
        <Team />
        <PracticeAreas />
        <Values />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
