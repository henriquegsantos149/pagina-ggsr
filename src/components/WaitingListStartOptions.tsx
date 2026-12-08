const message = 'Olá! Acabei de me inscrever na lista de espera da Pós GGSR e quero começar em 2027. Podem me orientar sobre a próxima turma e a matrícula?';

const buttonClass = 'rounded-xl bg-yellow-400 px-4 py-3 font-bold text-black hover:bg-yellow-300';

export default function WaitingListStartOptions() {
  return (
    <div className="grid gap-3">
      <p className="mb-2 text-white/80">Os valores passarão por um reajuste em janeiro de 2027. Faça sua matrícula até 31/12 e garanta as condições atuais!</p>
      <a className={buttonClass}
        href="https://pay.voompcreators.com.br/13l37aNHSMfnCrHM/offer/4H3qrc">
        Início imediato
      </a>
      <a className={buttonClass}
        href={`https://wa.me/5521982639824?text=${encodeURIComponent(message)}`}>
        Começar em 2027
      </a>
    </div>
  );
}
