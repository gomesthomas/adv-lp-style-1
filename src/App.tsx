import { useState } from 'react';
import { motion } from 'motion/react';

const WHATSAPP_URL = "https://wa.me/55319888857549?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20tirar%20uma%20d%C3%BAvida.";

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
          <span className="material-symbols-outlined text-primary text-3xl">balance</span>
          <span className="text-xl font-semibold tracking-tight text-slate-900">Advocacia Minimalista</span>
        </div>
        <nav className="hidden md:flex items-center gap-10">
          <a className="text-sm font-medium text-slate-600 hover:text-primary transition-colors duration-300" href="#inicio">Início</a>
          <a className="text-sm font-medium text-slate-600 hover:text-primary transition-colors duration-300" href="#equipe">Equipe</a>
          <a className="text-sm font-medium text-slate-600 hover:text-primary transition-colors duration-300" href="#areas">Áreas</a>
          <a className="text-sm font-medium text-slate-600 hover:text-primary transition-colors duration-300" href="#valores">Valores</a>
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
          <h1 className="text-5xl lg:text-7xl font-light leading-tight text-slate-900">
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
      name: "Dr. Roberto Silva",
      role: "Sócio fundador",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuK9bRuL7k5Q1NJJwjCNzY9dvjauYjV-aOxBEuRAZHkZEcFMGsLluBxtnaV0dTSILTNhrs2mOZNdmDafT9Pl8hUceTGimgGRGwPPEK2E-kEdwiXgmtstyU1-uHxSFJQ_eFN5syqPFLuRnEnl2jpCDx_Ux44cFPgfNkXuYpzQvfaM61-pOj-oG9hsltOVWXxy2q0WCpWbWBSv-i_wg3eeBYh5kfvu_SFo_QvKgx5jjqJ0G2yomBPq8YqXn3_b1lPCAZp_SCDmLuqqoR"
    },
    {
      name: "Dra. Helena Costa",
      role: "Especialista cível",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyK2kKe16BqW4f0Demlq2QVVoKMNB5RRZ-FLA89eygu_CLoWPIbl7lNUXUOM_wN54CM-e-LziQZR8-EWMTNc9k3ygxYFhU5XtAf8BMq_kJH7slXhuHHxYzHHboiOtKzfxanzuaOpTbcqEJUPUHMLTu15CMkEcah-DzGMkcZ8_CosNzdBmql0aACAp0w5qnRRNOza5fbSJtKCr6lWpe_X02xnMWMZ6nzMs5VQ0aY1Fzs7K5v9kN-D6vTWAcXVySmgMLog3nyBIEUPOi"
    },
    {
      name: "Dr. Lucas Almeida",
      role: "Direito tributário",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAyUGyortZg-OmlPSFH7rmQJbTIlvcQiEs2jvSEkwmJRIkk9V_5q1wl2pwbj4seUeeJP7aN7yAttwtQJeyZN95yzicYzQFi9h3Zzk6gnISwwcBebA2vDCfWGDhKTvCUJyRouquP3PccCMP6UfzJyzw36GKDvDQoVvI8bzHUfJe5vS8BgiTIFCM-r_M-WBdXauTyvHMB25aLVg6rqp3K2l3W-QuoRptbox_DYyC3HVfHiRlGU8KiVm43E7LTmlze0s0XbWI3PyXFCVjx"
    }
  ];

  return (
    <FadeInSection className="bg-slate-50 py-24 px-6 lg:px-12" id="equipe">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl font-light text-slate-900 mb-4">Nossa equipe</h2>
          <div className="h-1 w-20 bg-primary"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member, idx) => (
            <div key={idx} className="group">
              <div className="aspect-[3/4] bg-slate-200 mb-6 overflow-hidden">
                <div 
                  className="h-full w-full bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500" 
                  style={{ backgroundImage: `url('${member.image}')` }}
                ></div>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{member.name}</h3>
              <p className="text-slate-500 text-sm">{member.role}</p>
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
    },
    {
      icon: "gavel",
      title: "Contencioso cível",
      desc: "Representação técnica em processos de natureza civil."
    }
  ];

  return (
    <FadeInSection className="py-24 px-6 lg:px-12 max-w-7xl mx-auto" id="areas">
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-light text-slate-900 mb-4">Áreas de atuação</h2>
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
    <FadeInSection className="py-24 px-6 lg:px-12 bg-slate-900 text-white" id="valores">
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
        <div className="aspect-square bg-slate-800 relative">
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
      <h2 className="text-4xl font-light text-center text-slate-900 mb-16">Depoimentos</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {testimonials.map((t, idx) => (
          <div key={idx} className="italic text-slate-600 border-l-2 border-primary pl-8 py-4">
            <p className="mb-6 leading-relaxed">"{t.quote}"</p>
            <cite className="not-italic font-semibold text-slate-900">— {t.author}</cite>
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
          <h2 className="text-4xl font-light text-slate-900 mb-4">Perguntas frequentes</h2>
          <p className="text-slate-500">Esclareça suas principais dúvidas sobre nossos serviços.</p>
        </div>
        <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
          {faqs.map((faq, index) => (
            <div key={index} className="py-8 group">
              <button 
                className="w-full flex justify-between items-center cursor-pointer text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className="text-lg font-medium text-slate-900">{faq.question}</h3>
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary text-3xl">balance</span>
              <span className="text-xl font-semibold tracking-tight text-slate-900">Advocacia Minimalista</span>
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
            <h4 className="font-semibold text-slate-900 mb-6">Links rápidos</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a className="hover:text-primary" href="#">Política de Privacidade</a></li>
              <li><a className="hover:text-primary" href="#">Termos de Uso</a></li>
              <li><a className="hover:text-primary" href="#">Ouvidoria</a></li>
              <li><a className="hover:text-primary" href="#">Carreiras</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-6">Localização</h4>
            <p className="text-sm text-slate-500 leading-relaxed mb-4">
              Av. Paulista, 1000, 15º andar<br/>
              Bela Vista, São Paulo - SP
            </p>
            <p className="text-sm text-slate-500">contato@advminimalista.com.br</p>
            <p className="text-sm text-slate-500">+55 (11) 3344-5566</p>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-100 text-center text-xs text-slate-400">
          © 2024 Advocacia Minimalista. Todos os direitos reservados. OAB/SP 000.000.
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="relative flex min-h-screen flex-col bg-white">
      <Header />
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
