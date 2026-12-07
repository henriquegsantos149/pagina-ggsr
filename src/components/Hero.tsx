import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onOpenModal: () => void;
  isWaitingList?: boolean;
}

export default function Hero({ onOpenModal, isWaitingList = false }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black/20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid opacity-70"></div>
      
      {/* Overlay gradient for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0b0c10]/40 to-black/20 opacity-100 pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-24 pb-16 text-center flex flex-col items-center">
        
        {/* Badges */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-5 sm:gap-10 md:gap-16 mb-8 md:mb-12"
        >
          {/* CREA */}
          <img 
            src={`${import.meta.env.BASE_URL}logo-crea.webp`} 
            alt="Logo CREA" 
            fetchPriority="high"
            className="h-8 sm:h-12 md:h-20 w-auto object-contain"
          />

          {/* Ambiental Pro */}
          <a 
            href="https://www.ambientalpro.com.br/"
            target="_blank"
            rel="noopener noreferrer"
            className=""
          >
            <img 
              src={`${import.meta.env.BASE_URL}logo-ambientalpro.webp`} 
              alt="Ambiental Pro" 
              className="h-7 sm:h-10 md:h-16 w-auto object-contain"
            />
          </a>

          {/* MEC */}
          <a 
            href="https://emec.mec.gov.br/emec/consulta-cadastro/detalhamento/d96957f455f6405d14c6542552b0f6eb/NTE1/93916316abe23148507bd4c260e4b878/Mjc0OTUy"
            target="_blank"
            rel="noopener noreferrer"
            className=""
          >
            <img 
              src={`${import.meta.env.BASE_URL}mec-badge.webp`} 
              alt="Selo MEC" 
              className="h-10 sm:h-15 md:h-24 w-auto object-contain"
            />
          </a>
        </motion.div>

        {/* Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight mb-6 max-w-5xl uppercase leading-tight font-primary"
        >
          Pós-Graduação em <br className="md:block" />
          <span className="inline-block bg-brand-gradient text-[var(--color-brand-dark)] px-3 py-1 md:px-4 md:py-1 mt-2 mb-1 shape-leaf transform -skew-x-6">
            <span className="inline-block skew-x-6">Georreferenciamento, Geoprocessamento</span>
          </span> <br className="md:block" />
          e Sensoriamento Remoto
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-base md:text-lg text-[var(--color-brand-light)]/70 mb-8 md:mb-10 max-w-2xl leading-relaxed font-secondary"
        >
          Capacite-se com habilidades técnicas e conhecimento legal para a prestação de serviços em Geotecnologias. Elaborada com base na Decisão Normativa 116 do CONFEA.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <button 
            onClick={onOpenModal}
            aria-label={isWaitingList ? "Entrar na Lista de Espera da Pós-Graduação em Georreferenciamento" : "Inscreva-se agora na Pós-Graduação em Georreferenciamento, Geoprocessamento e Sensoriamento Remoto"} 
            className="shape-leaf group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-brand-gradient text-[var(--color-brand-dark)] font-bold text-base overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_var(--color-brand-green2)]/30 cursor-pointer"
          >
            <span className="relative z-10 transition-colors uppercase tracking-wider font-primary">
              {isWaitingList ? 'Quero me inscrever' : 'Inscreva-se Agora'}
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-4 animate-bounce"
        >
          <ChevronDown className="w-8 h-8 text-[var(--color-brand-secondary)] opacity-70" />
        </motion.div>

      </div>
    </section>
  );
}
