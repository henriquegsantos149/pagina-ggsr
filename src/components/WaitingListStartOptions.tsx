const message = 'Olá! Acabei de me inscrever na lista de espera da Pós GGSR e quero começar em 2027. Podem me orientar sobre a próxima turma e a matrícula?';

export default function WaitingListStartOptions() {
  return (
    <div className="grid gap-3">
      <p className="mb-2 text-white/80">Quando você quer começar a pós?</p>
      <a className="rounded-xl bg-yellow-400 px-4 py-3 font-bold text-black hover:bg-yellow-300"
        href="https://pay.voompcreators.com.br/13l37aNHSMfnCrHM/offer/4H3qrc">
        Início imediato
      </a>
      <a className="rounded-xl border border-white/40 px-4 py-3 font-bold text-white hover:bg-white/10"
        href={`https://wa.me/5521982639824?text=${encodeURIComponent(message)}`}>
        Começar em 2027
      </a>
    </div>
  );
}
