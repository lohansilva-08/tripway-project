import Link from "next/link";

export default function GuideDashboard() {
  return (
    <div className="bg-background text-on-background min-h-screen flex">
      {/* SideNavBar */}
      <aside className="w-64 fixed left-0 top-0 bg-surface-container-low flex flex-col h-full py-6 z-40 hidden md:flex">
        {/* Brand Header */}
        <div className="px-6 mb-10">
          <Link href="/" className="font-headline font-black text-emerald-900 uppercase tracking-widest text-xl">
            TripWay
          </Link>
          <p className="font-body text-xs font-medium text-slate-600 mt-1">
            Portal do Guia
          </p>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex-1 space-y-1">
          <Link
            href="/guide/dashboard"
            className="bg-emerald-100 text-emerald-900 rounded-xl mx-2 flex items-center px-4 py-3 cursor-pointer active:opacity-80 transition-transform duration-200 hover:translate-x-1"
          >
            <span className="material-symbols-outlined mr-3">dashboard</span>
            <span className="font-body text-sm font-medium">Dashboard</span>
          </Link>
          <Link
            href="#"
            className="text-slate-600 hover:text-emerald-600 px-4 flex items-center py-3 cursor-pointer active:opacity-80 transition-transform duration-200 hover:translate-x-1"
          >
            <span className="material-symbols-outlined mr-3">event_available</span>
            <span className="font-body text-sm font-medium">Reservas</span>
          </Link>
          <Link
            href="#"
            className="text-slate-600 hover:text-emerald-600 px-4 flex items-center py-3 cursor-pointer active:opacity-80 transition-transform duration-200 hover:translate-x-1"
          >
            <span className="material-symbols-outlined mr-3">explore</span>
            <span className="font-body text-sm font-medium">Experiências</span>
          </Link>
          <Link
            href="#"
            className="text-slate-600 hover:text-emerald-600 px-4 flex items-center py-3 cursor-pointer active:opacity-80 transition-transform duration-200 hover:translate-x-1"
          >
            <span className="material-symbols-outlined mr-3">payments</span>
            <span className="font-body text-sm font-medium">Ganhos</span>
          </Link>
          <Link
            href="#"
            className="text-slate-600 hover:text-emerald-600 px-4 flex items-center py-3 cursor-pointer active:opacity-80 transition-transform duration-200 hover:translate-x-1"
          >
            <span className="material-symbols-outlined mr-3">calendar_month</span>
            <span className="font-body text-sm font-medium">Calendário</span>
          </Link>
        </nav>

        {/* CTA Action */}
        <div className="px-4 mb-8">
          <button className="w-full bg-primary text-on-primary py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-all editorial-shadow">
            <span className="material-symbols-outlined">add_circle</span>
            <span>Nova Experiência</span>
          </button>
        </div>

        {/* Footer Tabs */}
        <div className="mt-auto pt-6 border-t border-outline-variant/10">
          <Link
            href="#"
            className="text-slate-600 hover:text-emerald-600 px-6 flex items-center py-2 cursor-pointer transition-transform duration-200 hover:translate-x-1"
          >
            <span className="material-symbols-outlined mr-3">support_agent</span>
            <span className="font-body text-sm font-medium">Suporte</span>
          </Link>
          <Link
            href="#"
            className="text-slate-600 hover:text-emerald-600 px-6 flex items-center py-2 cursor-pointer transition-transform duration-200 hover:translate-x-1"
          >
            <span className="material-symbols-outlined mr-3">logout</span>
            <span className="font-body text-sm font-medium">Sair</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-8 lg:p-12 pb-24 md:pb-12">
        {/* Top Navigation Bar (Mobile / Search) */}
        <header className="flex justify-between items-center w-full mb-12">
          <div className="flex flex-col">
            <h2 className="text-3xl font-black tracking-tight text-primary font-headline">
              Olá, Mateus!
            </h2>
            <p className="text-on-surface-variant font-medium mt-1">
              Sua jornada na floresta continua.
            </p>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <div className="bg-surface-container-highest rounded-full px-6 py-3 flex items-center gap-3 w-96">
              <span className="material-symbols-outlined text-outline">search</span>
              <input
                type="text"
                placeholder="Buscar reservas ou guias..."
                className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-outline outline-none"
              />
            </div>
            <div className="flex items-center gap-3">
              <button className="p-3 rounded-full hover:bg-emerald-50 text-slate-600 transition-colors">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="p-3 rounded-full hover:bg-emerald-50 text-slate-600 transition-colors">
                <span className="material-symbols-outlined">settings</span>
              </button>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCe1kLjSwdHiTt9KNHNrtUVAtEwDZUkwfg6xjcLbg0EKBi9hGEIuc34P5VMK0nGnmbQK0YORU0RX56GsaQCLGfMKCbRkJX18ncWTPDk0yWMRZYpwQFT3ckjR0mM_YZiH92c6gTbb_Uwt6TcJfFSv0x1fdi7LBrZFwAN7j8lllJrqgbek9YyElRwhEgyEZmU9vKGxi91CtqtUwm2c22K4IB_gpLdIPfXWlDK314B44RRRUofTnR1k3aAIIgPTMUqOpZ-wPdKOsVON90"
                alt="Guide profile avatar"
                className="w-12 h-12 rounded-full object-cover border-2 border-primary-container p-0.5"
              />
            </div>
          </div>
        </header>

        {/* Bento Grid for Metrics & Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Metric Card 1: Ganhos */}
          <div className="lg:col-span-1 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform duration-500"></div>
            <div>
              <span className="text-xs font-bold tracking-widest text-primary uppercase">
                Ganhos do Mês
              </span>
              <h3 className="text-4xl font-black text-on-surface mt-4 tracking-tighter font-headline">
                R$ 12.450
              </h3>
            </div>
            <div className="mt-8 flex items-center gap-2 text-primary font-semibold text-sm">
              <span
                className="material-symbols-outlined text-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                trending_up
              </span>
              <span>+12% vs mês anterior</span>
            </div>
          </div>

          {/* Metric Card 2: Reservas */}
          <div className="lg:col-span-1 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group">
            <div>
              <span className="text-xs font-bold tracking-widest text-secondary uppercase">
                Reservas Ativas
              </span>
              <h3 className="text-4xl font-black text-on-surface mt-4 tracking-tighter font-headline">
                8
              </h3>
            </div>
            <div className="mt-8 flex items-center gap-2 text-secondary font-semibold text-sm">
              <span className="material-symbols-outlined text-sm">calendar_today</span>
              <span>3 confirmadas para hoje</span>
            </div>
          </div>

          {/* Metric Card 3: Avaliação */}
          <div className="lg:col-span-1 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between relative overflow-hidden group">
            <div>
              <span className="text-xs font-bold tracking-widest text-tertiary uppercase">
                Avaliação Média
              </span>
              <h3 className="text-4xl font-black text-on-surface mt-4 tracking-tighter font-headline">
                4.9/5.0
              </h3>
            </div>
            <div className="mt-8 flex items-center gap-1 text-tertiary">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star_half</span>
              <span className="text-on-surface-variant text-sm font-medium ml-2">
                (124 reviews)
              </span>
            </div>
          </div>

          {/* Simple Performance Graph */}
          <div className="lg:col-span-3 bg-surface-container rounded-xl p-10">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h4 className="text-xl font-bold text-on-surface font-headline">
                  Desempenho Semestral
                </h4>
                <p className="text-on-surface-variant text-sm mt-1">
                  Crescimento constante na receita de expedições.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <span className="text-xs font-medium text-on-surface-variant">Receita</span>
                </div>
              </div>
            </div>
            <div className="h-48 flex items-end justify-between gap-4">
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-primary/20 rounded-t-lg h-24 hover:bg-primary/40 transition-colors"></div>
                <span className="text-xs font-semibold text-outline">MAI</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-primary/30 rounded-t-lg h-32 hover:bg-primary/40 transition-colors"></div>
                <span className="text-xs font-semibold text-outline">JUN</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-primary/40 rounded-t-lg h-28 hover:bg-primary/50 transition-colors"></div>
                <span className="text-xs font-semibold text-outline">JUL</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-primary/60 rounded-t-lg h-40 hover:bg-primary/70 transition-colors"></div>
                <span className="text-xs font-semibold text-outline">AGO</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-primary/80 rounded-t-lg h-36 hover:bg-primary/90 transition-colors"></div>
                <span className="text-xs font-semibold text-outline">SET</span>
              </div>
              <div className="flex flex-col items-center gap-2 flex-1">
                <div className="w-full bg-primary rounded-t-lg h-48 hover:opacity-90 transition-opacity"></div>
                <span className="text-xs font-semibold text-primary font-bold">OUT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Next Expeditions Section */}
        <section className="mb-20">
          <div className="flex items-baseline justify-between mb-8">
            <h3 className="text-2xl font-black text-on-surface tracking-tight font-headline">
              Próximas Expedições
            </h3>
            <Link href="#" className="text-secondary font-bold text-sm hover:underline decoration-2">
              Ver calendário completo
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Expedition Card 1 */}
            <div className="group cursor-pointer">
              <div className="relative h-64 rounded-xl overflow-hidden editorial-shadow mb-6">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCk_E0_s7I7jtW4CMnEGNILJsbZbRpvEiZJOWDDWs8wEVQ6eWYZv254br1EZ7Xg2uxyTh9lWNjsMjUs52tu5eZDFkEQRIQiMERDGx3FIzW7MAYsmV_ngsB0FjIZZZQXePzKWSmgkObtpMIkAJDqI9Lv39TyPAzmnf21_Wrr2sONYUmX09WETvtbhzs8bkNxmGAeu4typvC6K5lAm3wawRooMehhgRbHE0mhHLkanZmdKMuNwDcpHdlaq5Gbu0dwY0yK69QX9_0fh80"
                  alt="Anavilhanas Archipelago"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-tertiary-container text-on-tertiary-container px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    Confirmada
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1/2 mist-overlay"></div>
              </div>
              <div className="px-2">
                <h4 className="text-xl font-bold text-on-surface leading-tight font-headline">
                  Expedição Arquipélago de Anavilhanas
                </h4>
                <div className="flex items-center gap-6 mt-4">
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg">event</span>
                    <span className="text-sm font-medium">12-18 Out</span>
                  </div>
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg">group</span>
                    <span className="text-sm font-medium">6 pax</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Expedition Card 2 */}
            <div className="group cursor-pointer">
              <div className="relative h-64 rounded-xl overflow-hidden editorial-shadow mb-6">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmhM7nSFDa835m6p-C6N_BG9WlaA2bseMDz8Rq6M9ne_Tk_2rNqZGnDJknUR0MMzlbDWRLT02TApJOGaf7X1hDKRQX5VgqTPETQFnux1AjqyVvWaT2zazNN8aKRT3VZ4RuVlABJmbH1GPOl5WILt5JU11IQWcdQz2WffBMDTSLs7E8VPZMH3dtaa82eJHuCfh4aB3knT4hwBdxaZ_NkBdVsaOA4HwVmzLp9qWTxq_n1TtBXtXAtt-y9XoihSwk8ef6_bUpC8f41HI"
                  alt="Amazon Night Trail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-fixed text-on-primary-fixed px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                    Novo Registro
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1/2 mist-overlay"></div>
              </div>
              <div className="px-2">
                <h4 className="text-xl font-bold text-on-surface leading-tight font-headline">
                  Trilha Noturna em Território de Onça
                </h4>
                <div className="flex items-center gap-6 mt-4">
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg">event</span>
                    <span className="text-sm font-medium">20 Out</span>
                  </div>
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-lg">group</span>
                    <span className="text-sm font-medium">4 pax</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Mobile Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-xl flex justify-around items-center py-4 px-6 z-50 editorial-shadow border-t border-outline-variant/10">
        <Link href="/" className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            dashboard
          </span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
        </Link>
        <Link href="#" className="flex flex-col items-center gap-1 text-outline">
          <span className="material-symbols-outlined">event_available</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Reservas</span>
        </Link>
        <div className="relative -top-6">
          <button className="bg-primary text-on-primary p-4 rounded-full shadow-lg shadow-primary/40">
            <span className="material-symbols-outlined">add</span>
          </button>
        </div>
        <Link href="#" className="flex flex-col items-center gap-1 text-outline">
          <span className="material-symbols-outlined">payments</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Ganhos</span>
        </Link>
        <Link href="/profile" className="flex flex-col items-center gap-1 text-outline">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold uppercase tracking-tighter">Perfil</span>
        </Link>
      </nav>
    </div>
  );
}
