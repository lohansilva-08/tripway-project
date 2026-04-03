import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Profile() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen">
        {/* Immersive Header */}
        <header className="relative h-[300px] overflow-hidden">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKQ235Oe5ibOCsSbZOmZr5kwCUuSnGhErGBpo2mAUWlfTk5MxBCtwaB197-WxDLW4dCHbLKL8vI_Gqe_tPY8yVr0IXRMw0TgVr9ADJVCrMNCU4PQpPmFnec3b5M5IUpSSyXrZZhDxn-tdaIJ4_-r4B1XtoPtijBvtY3VwYYrmc32ny2SN3XDlCUV6fGmxQ3EKSqAcE1j56j2CT3KXUVlzXw-BT7FWVk2BZ0bc7b_jsSbnDPK-cHlQstjeRF7DwIwgYkmeiUfCg7vI"
            alt="Rainforest Header"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-emerald-950/40 mist-overlay"></div>
          <div className="absolute inset-0 flex flex-col justify-end px-12 pb-12 max-w-7xl mx-auto w-full">
            <h1 className="text-5xl font-black text-white tracking-tight mb-2">Meu Perfil</h1>
            <p className="text-white/90 text-xl font-medium">
              Gerencie suas informações e preferências de viagem
            </p>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-8 -mt-16 relative z-10 flex gap-8 pb-20">
          {/* Side Navigation Bar */}
          <aside className="hidden lg:flex flex-col py-6 gap-2 bg-[#f0f5e8] h-fit w-72 rounded-xl shadow-lg font-work-sans text-sm font-medium sticky top-24">
            <div className="px-6 mb-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-emerald-800 flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">person</span>
                </div>
                <div>
                  <p className="font-bold text-emerald-900">Traveler Profile</p>
                  <p className="text-xs text-emerald-700/70">Premium Member</p>
                </div>
              </div>
            </div>
            <nav className="flex flex-col gap-1">
              <Link
                href="#"
                className="bg-emerald-800 text-white rounded-xl mx-2 shadow-md flex items-center gap-3 px-4 py-3"
              >
                <span className="material-symbols-outlined">person</span> Dados pessoais
              </Link>
              <Link
                href="#"
                className="text-emerald-900 mx-2 hover:bg-emerald-100 rounded-xl transition-all flex items-center gap-3 px-4 py-3"
              >
                <span className="material-symbols-outlined">settings_suggest</span> Preferências de viagem
              </Link>
              <Link
                href="#"
                className="text-emerald-900 mx-2 hover:bg-emerald-100 rounded-xl transition-all flex items-center gap-3 px-4 py-3"
              >
                <span className="material-symbols-outlined">verified_user</span> Documentos e segurança
              </Link>
              <Link
                href="#"
                className="text-emerald-900 mx-2 hover:bg-emerald-100 rounded-xl transition-all flex items-center gap-3 px-4 py-3"
              >
                <span className="material-symbols-outlined">payments</span> Métodos de pagamento
              </Link>
              <Link
                href="#"
                className="text-emerald-900 mx-2 hover:bg-emerald-100 rounded-xl transition-all flex items-center gap-3 px-4 py-3"
              >
                <span className="material-symbols-outlined">luggage</span> Minhas reservas
              </Link>
              <Link
                href="#"
                className="text-emerald-900 mx-2 hover:bg-emerald-100 rounded-xl transition-all flex items-center gap-3 px-4 py-3"
              >
                <span className="material-symbols-outlined">star</span> Avaliações
              </Link>
              <Link
                href="#"
                className="text-emerald-900 mx-2 hover:bg-emerald-100 rounded-xl transition-all flex items-center gap-3 px-4 py-3"
              >
                <span className="material-symbols-outlined">favorite</span> Favoritos
              </Link>
            </nav>
            <div className="mt-8 px-4">
              <Link
                href="/explore"
                className="block text-center w-full bg-primary-container text-white py-3 rounded-xl font-bold shadow-md hover:scale-[0.98] transition-transform"
              >
                Book New Trip
              </Link>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 space-y-8">
            {/* Profile Summary Card */}
            <section className="bg-surface-container-lowest rounded-xl shadow-sm p-8 flex flex-col md:flex-row items-center md:items-start gap-8 border-l-8 border-primary">
              <div className="relative">
                <div className="w-32 h-32 rounded-xl overflow-hidden shadow-xl ring-4 ring-white">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7o6kMZeGxMyamdEUvxXOTvCl3e44Sr_bkoD-pYQu7V_6oBRu7alJE9hcCJ5RlNad6cPcePWrZHo9ieWpUjW-UUk5v6zwoYiGgOS2FsmTDeBJdTYhF9DR7ir-jOvbcY22yvxtVfFp3nQvmYU1fVpn1CjRCClJA4d99dCC7Q4Yrc68UTx9y4CURqJ5QiT_KaKtULQMU2ncdQnRP8JWb8K3glreFI5C5XftrjvTOOIIW-9A1DkK3Ri7dBuPrMubvXSbzzrLoAVgA0CU"
                    alt="Ana Silva"
                    className="w-full h-full object-cover"
                  />
                </div>
                <button className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white hover:opacity-90">
                  <span className="material-symbols-outlined text-sm">photo_camera</span>
                </button>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h2 className="text-3xl font-extrabold text-on-surface tracking-tight">Ana Silva</h2>
                    <p className="text-on-surface-variant flex items-center justify-center md:justify-start gap-1">
                      <span className="material-symbols-outlined text-sm">location_on</span> São Paulo, Brasil
                    </p>
                  </div>
                  <button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-xl font-bold shadow-sm hover:scale-95 transition-all active:duration-200">
                    Editar Perfil
                  </button>
                </div>
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                      verified
                    </span>{" "}
                    Viajante Verificado
                  </span>
                  <span className="bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    Membro desde 2021
                  </span>
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    12 Reservas
                  </span>
                </div>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-emerald-700">mail</span>
                    ana.silva@exemplo.com
                  </div>
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-emerald-700">call</span>
                    +55 11 98765-4321
                  </div>
                </div>
              </div>
            </section>

            {/* Personal Details Form */}
            <section className="bg-surface-container-lowest rounded-xl shadow-sm p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">assignment_ind</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-on-surface">Dados Pessoais</h3>
              </div>
              <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant tracking-wide uppercase text-[10px]">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    defaultValue="Ana Silva"
                    className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant tracking-wide uppercase text-[10px]">
                    Email
                  </label>
                  <input
                    type="email"
                    defaultValue="ana.silva@exemplo.com"
                    className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant tracking-wide uppercase text-[10px]">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    defaultValue="+55 11 98765-4321"
                    className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant tracking-wide uppercase text-[10px]">
                    Data de Nascimento
                  </label>
                  <input
                    type="date"
                    defaultValue="1992-05-15"
                    className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant tracking-wide uppercase text-[10px]">
                    CPF
                  </label>
                  <input
                    type="text"
                    defaultValue="123.456.789-00"
                    className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary/20 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-bold text-on-surface-variant tracking-wide uppercase text-[10px]">
                    Gênero
                  </label>
                  <select className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer">
                    <option value="Feminino">Feminino</option>
                    <option value="Masculino">Masculino</option>
                    <option value="Não binário">Não binário</option>
                    <option value="Prefiro não informar">Prefiro não informar</option>
                  </select>
                </div>
                <div className="md:col-span-2 pt-4 flex justify-end gap-4 border-t border-outline-variant/30 mt-4">
                  <button
                    type="button"
                    className="px-8 py-3 rounded-xl font-bold text-on-surface-variant hover:bg-surface-container-high transition-colors"
                  >
                    Descartar
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-xl font-bold bg-primary text-white shadow-lg shadow-primary/20 hover:scale-95 transition-transform"
                  >
                    Salvar Alterações
                  </button>
                </div>
              </form>
            </section>

            {/* Featured Journey Card (Contextual) */}
            <section className="relative h-[200px] rounded-xl overflow-hidden shadow-sm group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmH2irgBkoceh-MBrz_m275-nQdBYkb8Xu-enutbx9kcTPsWW3RLXSDtQdxh7Mqnncr2IiwpxXeF_JAo1qJ9Nfl_D9BEuUwFgCvpFqZ3z_LIemUkU2ii1AUpkkWwm88ND1Z_qP8XlxDcTc96kZ7_2hB10A5bNwXUx6ScuD-CXMm1eTSYTTRJPZxP3ZC_b06V16P8huZgFoE3NTAOXg6_QSgZuLmQN88wCYQdRNMFKqHzQTregtPSryX6fSYdGpc_Du1e2zXzYdbiY"
                alt="Cruzeiro Sugestão"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 to-transparent flex flex-col justify-center px-12">
                <span className="text-white/70 text-xs font-bold uppercase tracking-widest mb-2">
                  Sugestão para você
                </span>
                <h4 className="text-2xl font-black text-white mb-4">Cruzeiro pelo Rio Negro</h4>
                <Link
                  href="/experience/1"
                  className="bg-white text-primary px-6 py-2 rounded-xl font-bold w-fit hover:bg-emerald-50 transition-colors"
                >
                  Conhecer agora
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
