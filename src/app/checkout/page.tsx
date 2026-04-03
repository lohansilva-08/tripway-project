import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Checkout() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6 md:px-20 max-w-7xl mx-auto">
        {/* Focused Layout: Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Focused Transactional Steps */}
          <div className="lg:col-span-7">
            {/* Progress Indicator */}
            <div className="mb-12 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">
                  1
                </div>
                <span className="text-sm font-semibold tracking-wide uppercase">
                  Detalhes
                </span>
              </div>
              <div className="h-[1px] w-12 bg-outline-variant/30"></div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant text-xs font-bold">
                  2
                </div>
                <span className="text-sm font-medium text-on-surface-variant tracking-wide uppercase">
                  Pagamento
                </span>
              </div>
              <div className="h-[1px] w-12 bg-outline-variant/30"></div>
              <div className="flex items-center gap-2 opacity-40">
                <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant text-xs font-bold">
                  3
                </div>
                <span className="text-sm font-medium text-on-surface-variant tracking-wide uppercase">
                  Confirmar
                </span>
              </div>
            </div>

            <header className="mb-12">
              <h1 className="text-4xl font-bold tracking-tighter text-on-surface mb-2">
                Sua Próxima Expedição
              </h1>
              <p className="text-on-surface-variant max-w-md">
                Complete os detalhes abaixo para garantir sua vaga nesta experiência botânica exclusiva.
              </p>
            </header>

            <div className="space-y-12">
              {/* Step 1: Guest Information */}
              <section className="p-8 rounded-lg bg-surface-container-lowest shadow-sm">
                <h2 className="text-xl font-bold mb-8 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary">person</span>
                  Informações dos Viajantes
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      placeholder="Nome como no passaporte"
                      className="w-full bg-surface-container-high border-0 p-4 rounded-md focus:bg-surface-container-lowest focus:ring-0 focus:border-b focus:border-primary transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                      E-mail
                    </label>
                    <input
                      type="email"
                      placeholder="exemplo@tripway.com"
                      className="w-full bg-surface-container-high border-0 p-4 rounded-md focus:bg-surface-container-lowest focus:ring-0 focus:border-b focus:border-primary transition-all outline-none"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                      Necessidades Especiais ou Alergias
                    </label>
                    <textarea
                      placeholder="Opcional"
                      rows={3}
                      className="w-full bg-surface-container-high border-0 p-4 rounded-md focus:bg-surface-container-lowest focus:ring-0 focus:border-b focus:border-primary transition-all outline-none"
                    ></textarea>
                  </div>
                </div>
              </section>

              {/* Step 2: Payment Method Selection */}
              <section className="p-8 rounded-lg bg-surface-container-lowest shadow-sm">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-xl font-bold flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">
                      account_balance_wallet
                    </span>
                    Método de Pagamento
                  </h2>
                  <div className="flex gap-2">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_seGHqOdf_eEq8Bhgll2iHs1BWsDexLj3CNMPpSo3v5S9PRe9rHvu1ImRKTyeLWZjejhB1Uo7SygvD1pT9oOpDSv6Cd4Dw9wwFWXn33PYPGDtqxj3AwZhJ2M1eVge9KSUaJWLUaN31o4w_Gp5hZ50wUro7iTLu2rWJL_48q79fJD9fOYxqAEKcXBfjGD6rGwjWcgaUmZlUUoKlDFHINg_ZR5FbvOohSSaQnFy42W3wNnIqvy1B_Nt9vWyNTvHKghGTCrP8uO0NKw"
                      alt="Visa"
                      className="h-4 grayscale opacity-60"
                    />
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0zoM19g7VSdv7kpJtfZtrjHCCYarOLdDG1M2-l09QbKEujwZKH2BOJPp1I1H5xsc4quVH-lH3_xYD2wGcqIjRnfKotxbpwNZJISEKgUtWlekisy0chP-9yfuPnz3JnVntzhHADUrScO3JLdDNhDExYhwzvCtMUsbJAhjABpZpozWQ35Xcg5Iy-vmHmABqEnRwtnhsWUdHLp1JcO1KBpNSGAQZ7WdeOUgHw461x4v8A3xNmP6RnTQTLSCiECQemKR53MGWnfs8IW4"
                      alt="Mastercard"
                      className="h-4 grayscale opacity-60"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="flex items-center gap-4 p-4 rounded-md border border-outline-variant/15 cursor-pointer hover:bg-surface-container-low transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      defaultChecked
                      className="text-primary focus:ring-primary h-4 w-4"
                    />
                    <div className="flex flex-col">
                      <span className="font-bold text-sm">Cartão de Crédito</span>
                      <span className="text-xs text-on-surface-variant">
                        Até 10x sem juros
                      </span>
                    </div>
                  </label>
                  <label className="flex items-center gap-4 p-4 rounded-md border border-outline-variant/15 cursor-pointer hover:bg-surface-container-low transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      className="text-primary focus:ring-primary h-4 w-4"
                    />
                    <div className="flex flex-col">
                      <span className="font-bold text-sm">PIX</span>
                      <span className="text-xs text-on-surface-variant">
                        Confirmação instantânea com 5% de desconto
                      </span>
                    </div>
                  </label>
                </div>

                <div className="mt-8 pt-8 border-t border-outline-variant/10 space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                      Número do Cartão
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="0000 0000 0000 0000"
                        className="w-full bg-surface-container-high border-0 p-4 rounded-md focus:bg-surface-container-lowest focus:ring-0 focus:border-b focus:border-primary transition-all outline-none"
                      />
                      <span className="material-symbols-outlined absolute right-4 top-4 text-on-surface-variant/40">
                        credit_card
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                        Validade
                      </label>
                      <input
                        type="text"
                        placeholder="MM/AA"
                        className="w-full bg-surface-container-high border-0 p-4 rounded-md focus:bg-surface-container-lowest focus:ring-0 focus:border-b focus:border-primary transition-all outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                        CVV
                      </label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full bg-surface-container-high border-0 p-4 rounded-md focus:bg-surface-container-lowest focus:ring-0 focus:border-b focus:border-primary transition-all outline-none"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Trust Signals */}
              <div className="flex flex-wrap items-center gap-8 px-4 opacity-60">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">lock</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    Pagamento Criptografado
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">
                    verified_user
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    Garantia TripWay
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">eco</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    Expedição Sustentável
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Summary Sticky Panel */}
          <aside className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm">
              {/* Image Specimen */}
              <div className="h-48 w-full relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuABHAO1VprEXYWW5tLOF-VEDUbYXLpgjTE_xBZLtgq_rRX6b0Dr090g4DugITLjVd8o_wTE5qT4FWrA-lnJK8Qp64KXZdBW0bovlTydRsZaysxlbsXGeBsxzXvwZzoaqKSy99nyKLflMp08oEg0RkBe1h03zV1sYSYZoX-3bhMAkF6nt1F_T2VDSPbKYO-1LbGjLgYIYo47xCS183OnX8uTzdRnODx3IKy9WspNTHcOMbQKiVVDXs74k_4ZrWeNjUkl8zpyuNptEHo"
                  alt="Rainforest Canopy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/80 mb-1">
                    Manaus, Brasil
                  </span>
                  <h3 className="text-white font-bold text-xl">
                    Expedição Dossel das Orquídeas
                  </h3>
                </div>
              </div>

              <div className="p-8">
                <div className="space-y-6">
                  {/* Details List */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-on-surface-variant mt-1">
                          calendar_today
                        </span>
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                            Data da Partida
                          </p>
                          <p className="text-sm font-medium">
                            15 Outubro - 22 Outubro, 2024
                          </p>
                        </div>
                      </div>
                      <button className="text-[10px] font-bold uppercase text-primary">
                        Alterar
                      </button>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-on-surface-variant mt-1">
                        group
                      </span>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                          Viajantes
                        </p>
                        <p className="text-sm font-medium">2 Adultos</p>
                      </div>
                    </div>
                  </div>

                  <div className="h-[1px] w-full bg-outline-variant/15"></div>

                  {/* Price Breakdown */}
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">
                        Reserva (2 pessoas)
                      </span>
                      <span className="font-medium">R$ 12.400,00</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">
                        Taxas de Preservação
                      </span>
                      <span className="font-medium">R$ 450,00</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-on-surface-variant">
                        Seguro Viagem Explorer
                      </span>
                      <span className="font-medium">R$ 180,00</span>
                    </div>
                    <div className="flex justify-between text-primary font-bold text-sm bg-secondary-container/20 p-2 rounded">
                      <span>Cupom: TRIPWAY2024</span>
                      <span>- R$ 500,00</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-outline-variant/15">
                    <div className="flex justify-between items-end mb-8">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                          Total Final
                        </p>
                        <p className="text-3xl font-extrabold tracking-tighter">
                          R$ 12.530,00
                        </p>
                      </div>
                      <span className="text-[10px] text-on-surface-variant underline cursor-pointer">
                        Ver termos e políticas
                      </span>
                    </div>

                    {/* CTA */}
                    <button className="w-full bg-gradient-to-r from-primary to-primary-container text-white py-5 rounded-md font-bold tracking-wide uppercase text-sm shadow-md hover:scale-[1.02] active:scale-95 transition-all">
                      Confirmar e Pagar
                    </button>
                    <p className="text-center text-[10px] text-on-surface-variant mt-4 leading-relaxed">
                      Ao clicar em confirmar, você aceita os Termos de Serviço e a Política de Cancelamento Sustentável.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Support Card */}
            <div className="mt-8 p-6 bg-surface-container-low rounded-lg flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">
                  support_agent
                </span>
              </div>
              <div>
                <p className="text-xs font-bold">Precisa de ajuda?</p>
                <p className="text-xs text-on-surface-variant">
                  Fale com um de nossos guias especialistas agora mesmo.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
