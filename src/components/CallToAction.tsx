import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface CallToActionProps {
  onOpenModal: () => void;
  isWaitingList?: boolean;
}

export default function CallToAction({ onOpenModal, isWaitingList = false }: CallToActionProps) {
  return (
    <section id="inscreva-se" className="py-16 md:py-24 relative overflow-hidden bg-[var(--color-brand-dark)]">
      
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(41,131,166,0.15)_0%,rgba(10,13,26,1)_70%)] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="shape-leaf bg-black/50 border border-[var(--color-brand-secondary)]/30 p-12 md:p-20 shadow-[0_0_50px_rgba(41,131,166,0.05)] relative overflow-hidden backdrop-blur-sm"
        >
          {/* subtle glowing lines to represent "tech" limits */}
          <div className="absolute top-0 left-0 w-full height-[2px] bg-brand-gradient opacity-50"></div>
          


          <h2 className="text-2xl md:text-5xl font-bold mb-6 text-[var(--color-brand-light)] relative z-10 font-primary uppercase tracking-wide leading-tight">
            Pronto para dar o <br/>
            <span className="inline-block bg-brand-gradient text-[var(--color-brand-dark)] px-4 py-2 mt-3 shape-leaf transform -skew-x-6"><span className="inline-block transform skew-x-6">Próximo Passo?</span></span>
          </h2>
          
          <p className="text-lg text-[var(--color-brand-light)]/70 mb-12 max-w-3xl mx-auto relative z-10 font-secondary mt-6">
            {isWaitingList
              ? 'Entre na lista de espera para garantir prioridade na abertura de novas vagas da Pós GGSR e receber um desconto exclusivo.'
              : 'Junte-se à próxima turma e torne-se um especialista certificado apto para atuar em projetos de impacto em Georreferenciamento e Geoprocessamento.'}
          </p>
          
          <div className="relative z-10 space-y-4 sm:space-y-0 sm:flex sm:justify-center sm:gap-6">
            <button 
              onClick={onOpenModal}
              aria-label={isWaitingList ? "Entrar na Lista de Espera" : "Inscreva-se agora na Pós-Graduação em Georreferenciamento via Plataforma de Pagamento"}
              className="shape-leaf group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-brand-gradient text-[var(--color-brand-dark)] font-bold text-base overflow-hidden transition-transform hover:scale-105 active:scale-95 w-full sm:w-auto shadow-[0_0_30px_rgba(39,102,140,0.4)] cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2 uppercase tracking-wide font-primary">
                {isWaitingList ? 'Quero me inscrever' : 'Inscreva-se Agora'}
                <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
            </button>
            
            <a 
              href="https://api.whatsapp.com/send/?phone=5521982639824&text=Ol%C3%A1!%20Tenho%20interesse%20na%20P%C3%B3s-Gradua%C3%A7%C3%A3o%20em%20Georreferenciamento%2C%20Geoprocessamento%20e%20Sensoriamento%20Remoto.&type=phone_number&app_absent=0" 
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar com um consultor via WhatsApp"
              className="shape-leaf-inverse inline-flex items-center justify-center gap-2 px-10 py-5 bg-transparent border border-white/20 text-[var(--color-brand-light)] font-bold text-base transition-all hover:bg-white/5 hover:border-[var(--color-brand-light)] w-full sm:w-auto uppercase tracking-wide font-primary"
            >
              Falar com um consultor
            </a>
          </div>

        </motion.div>
        
      </div>
    </section>
  );
}
