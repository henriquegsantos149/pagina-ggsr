import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: "A Pós-Graduação é reconhecida pelo MEC?",
    a: "Sim, o certificado é válido em todo o país. Ele é emitido pelo Centro Universitário Anhanguera Pitágoras Unopar de Niterói, instituição credenciada pelo MEC e com nota 5 em educação a distância (CI-EaD, 2019). Como toda pós-graduação lato sensu, o curso não passa por reconhecimento individual: o que o MEC avalia é a instituição que certifica."
  },
  {
    q: "O curso dá direito ao registro no CREA e extensões de atribuição?",
    a: "A pós permite pedir a extensão de atribuição, mas quem decide é o CREA. O curso é cadastrado no CREA-RJ e foi elaborado com base na Decisão Normativa 116/2021 do CONFEA, que trata do georreferenciamento de imóveis rurais. O pedido é feito por quem já tem registro no CREA, e a câmara especializada analisa a formação de cada profissional. A pós, sozinha, não gera registro no conselho."
  },
  {
    q: "Como funcionam as aulas e o acesso à plataforma?",
    a: "O curso é 100% EAD. As aulas são gravadas e ficam disponíveis 24h por dia para você assistir no seu ritmo. Você terá acesso portal do aluno com material de apoio completo."
  },
  {
    q: "Qual a duração mínima e máxima do curso?",
    a: "A duração padrão é de 12 meses, permitindo uma absorção completa do conteúdo técnico e prático."
  },
  {
    q: "Preciso de algum software específico para as aulas?",
    a: "Utilizaremos o QGIS, o software de SIG mais utilizado no mundo. Priorizamos o uso de ferramentas gratuitas e de código aberto, garantindo que você consiga praticar e realizar seus projetos sem custos com licenças."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-16 md:py-24 bg-[var(--color-brand-light)] text-[var(--color-brand-dark)] border-t border-slate-200/80">
      <div className="max-w-4xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-2xl font-bold mb-4 font-primary uppercase tracking-wide">
            Perguntas <span className="text-brand-gradient">Frequentes</span>
          </h2>
          <p className="text-[var(--color-brand-dark)]/70">Tire suas dúvidas sobre a metodologia, certificação e acesso.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="shape-leaf bg-white border border-slate-200/80 overflow-hidden transition-all duration-300 hover:border-slate-300 hover:shadow-sm">
                <button
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between gap-4 text-left"
                >
                  <span className={`font-bold font-primary uppercase tracking-wide transition-colors ${isOpen ? 'text-[var(--color-brand-primary)]' : 'text-[var(--color-brand-dark)]'}`}>
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-5 h-5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[var(--color-brand-primary)]' : 'text-[var(--color-brand-dark)]/40'}`} />
                </button>
                {/* Always rendered: crawlers and AI bots read the answer without a click */}
                <div className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden">
                  <div className="px-8 pb-8 text-[var(--color-brand-dark)]/70 font-secondary leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
