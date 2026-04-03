import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Explore() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20 max-w-screen-2xl mx-auto px-8">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full md:w-72 space-y-10 shrink-0">
            <div className="sticky top-28">
              <h2 className="text-xl font-bold mb-6 text-primary flex items-center gap-2">
                <span className="material-symbols-outlined">tune</span> Filtros
              </h2>

              {/* Price Range */}
              <div className="mb-8">
                <label className="block text-sm font-semibold uppercase tracking-wider text-on-surface-variant mb-4">
                  Faixa de Preço
                </label>
                <input
                  type="range"
                  className="w-full h-2 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between mt-2 text-sm text-on-surface-variant">
                  <span>R$ 200</span>
                  <span>R$ 5.000+</span>
                </div>
              </div>

              {/* Duration */}
              <div className="mb-8">
                <label className="block text-sm font-semibold uppercase tracking-wider text-on-surface-variant mb-4">
                  Duração
                </label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      className="rounded border-outline-variant text-primary focus:ring-primary"
                    />
                    <span className="group-hover:text-primary transition-colors">
                      Meio Período
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      className="rounded border-outline-variant text-primary focus:ring-primary"
                    />
                    <span className="group-hover:text-primary transition-colors">
                      Dia Inteiro
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      className="rounded border-outline-variant text-primary focus:ring-primary"
                    />
                    <span className="group-hover:text-primary transition-colors">
                      Multi-dias
                    </span>
                  </label>
                </div>
              </div>

              {/* Activity Level */}
              <div className="mb-8">
                <label className="block text-sm font-semibold uppercase tracking-wider text-on-surface-variant mb-4">
                  Nível de Atividade
                </label>
                <div className="flex flex-wrap gap-2">
                  <button className="px-4 py-1.5 rounded-full bg-surface-container text-sm hover:bg-primary hover:text-on-primary transition-all">
                    Leve
                  </button>
                  <button className="px-4 py-1.5 rounded-full bg-primary text-on-primary text-sm shadow-md">
                    Moderado
                  </button>
                  <button className="px-4 py-1.5 rounded-full bg-surface-container text-sm hover:bg-primary hover:text-on-primary transition-all">
                    Intenso
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="mb-8">
                <label className="block text-sm font-semibold uppercase tracking-wider text-on-surface-variant mb-4">
                  Localização
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
                    location_on
                  </span>
                  <input
                    type="text"
                    placeholder="Para onde vamos?"
                    className="w-full pl-10 pr-4 py-3 bg-surface-container-highest rounded-xl border-none focus:ring-2 focus:ring-secondary-container/40 outline-none"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Content Area */}
          <div className="flex-1 space-y-12">
            {/* Search Header & Sorting */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h1 className="text-4xl font-black tracking-tight text-emerald-900 leading-tight">
                  Mostrando 24 experiências em Manaus e arredores
                </h1>
                <p className="text-on-surface-variant mt-2 text-lg">
                  Descubra o coração pulsante da maior floresta tropical do mundo.
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-sm font-medium text-on-surface-variant">
                  Ordenar por:
                </span>
                <select className="bg-surface-container-lowest border-none rounded-xl py-2 px-4 shadow-sm focus:ring-2 focus:ring-secondary-container/40 font-medium outline-none cursor-pointer">
                  <option>Mais Relevantes</option>
                  <option>Menor Preço</option>
                  <option>Melhor Avaliados</option>
                </select>
              </div>
            </div>

            {/* Cultural Regional Block */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 relative overflow-hidden rounded-xl bg-surface-container-low min-h-[300px] flex flex-col justify-end p-8 group">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCmp89C-bSC0kp6_dbkZIBb9pO640vwUk4rO141QDHFFoOZJgKb6O6voB1zPVnMmYd4PetbqTlThnfxk9knFnbSQLVBvhCV6ZHimy40uPJR_gqkpjSEk3XWViBD5OxrC1AvCnWma0oVFK00I_z2oMG0xtnbm3M94M2k6GS01o4mATjCmRaRXB7x1hw16nT32pQId_z-Ff4P4MrLceiLGkXzGXqYQzGkeioOAhMAiI8G4Sv40tn7x_68d1GHAzXwVC6Z-b7uHQOLf8w")',
                  }}
                ></div>
                <div className="absolute inset-0 mist-overlay"></div>
                <div className="relative z-10 max-w-lg">
                  <div className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest inline-block mb-4">
                    Dicas Locais
                  </div>
                  <h3 className="text-3xl font-black text-emerald-900 mb-2 tracking-tight">
                    Sobre Manaus: O Portão da Amazônia
                  </h3>
                  <p className="text-emerald-950 font-medium leading-relaxed">
                    A melhor época para visitar é entre julho e outubro para praias de rio, ou de março a junho para ver a floresta inundada.
                  </p>
                </div>
              </div>
              <div className="bg-primary-fixed text-on-primary-fixed p-8 rounded-xl flex flex-col justify-center">
                <span
                  className="material-symbols-outlined text-4xl mb-4"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  eco
                </span>
                <h4 className="text-xl font-bold mb-2">Turismo Consciente</h4>
                <p className="text-on-primary-fixed-variant leading-relaxed">
                  Todas as nossas experiências seguem protocolos rigorosos de sustentabilidade e apoio às comunidades locais ribeirinhas.
                </p>
              </div>
            </section>

            {/* Experience Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {[
                {
                  id: 1,
                  badge: "Confirmação Imediata",
                  badgeColor: "bg-tertiary-container/90 text-on-tertiary-container",
                  location: "Rio Negro, AM",
                  title: "Expedição Noturna: Focagem de Jacarés e Sons da Selva",
                  rating: "4.9",
                  reviews: "128",
                  duration: "4 horas",
                  price: "R$ 380",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ8AlfEksFCLi49YziLXMyRfq7-rK8m5PPzMsHLEWsL9jXpabU1IB7Hh5QZ5dQo71My3DSAJ7qFXgf5aCiJIKiJ16UdXCScSHy8L-7QuvDwmQEeLyOj1LWlkjuatnryoIfz7i4cXesIDewFmwBrdzLgyFUndF0hXvhPs7oN00RzqAKmiKD_rGde-1mUn2eCFHjQTmREFckQevjukD5tff0C-kb4Sf25Hq-6XwQFkfE18GJNi5pEpzboA4XCNZigQc6uq63QOO3PTg",
                },
                {
                  id: 2,
                  badge: "Cancelamento Flexível",
                  badgeColor: "bg-secondary-container/90 text-on-secondary-container",
                  location: "Comunidade Dessana",
                  title: "Imersão Cultural Dessana: Rituais e Gastronomia",
                  rating: "5.0",
                  reviews: "84",
                  duration: "8 horas",
                  price: "R$ 550",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKFdXb_hgALWXrjH3czumd82UAFsbMQRWFCDJMt-W76gaRA_Dkyxb3aR1M0cUTpJsmwCWBKFYmzfAfrFt39DO7kkQ5rPLc3bvqYOqIVQimjlJFkwneHEh9NGaJlPkE3i-FioEFlH2YTcPot4zWWabZUojZMoJ-DxtCvq6MXpj-QmxSyQUJEai2Z_qy_tOFoCMNUiEOmnL77eo23iTHtYegzxceXjiPSjtfJ-eEEz2aQ6If4Pz-9xOUpB_FPBLwo5szXncMgZeEG7Y",
                },
                {
                  id: 3,
                  badge: "Experiência VIP",
                  badgeColor: "bg-tertiary-container/90 text-on-tertiary-container",
                  location: "Novo Airão, AM",
                  title: "Voo Panorâmico sobre o Arquipélago de Anavilhanas",
                  rating: "4.8",
                  reviews: "42",
                  duration: "1 hora",
                  price: "R$ 1.200",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBd_drODEJYw_UDwXLw3YsVdkQZx1jeJBwCc4gg2phvql2AkIiVs19myN1-9WOOM1SMQb3bAeB9bDzy0qsoVPkq6wfzOUqESXuRVZgD9ivXlpNz-DvP1qLu2GqrvRmLNS9CWshOD90G9OU56U6-Tvd_SSJFfwIiTIvZz689-5gy82Hv7LH54XSq2g_t6yDjIx-v2EebDSBJi1ZvFYgtAvAXs7zgPDI1E0dO15NQdBKy2EzJGewZseQY04kYO1xS_wvTk1sFFWRXfL4",
                },
                {
                  id: 4,
                  badge: "Eco-Friendly",
                  badgeColor: "bg-secondary-container/90 text-on-secondary-container",
                  location: "Recanto do Boto",
                  title: "Encontro com os Botos Cor-de-Rosa e Pesca Esportiva",
                  rating: "4.7",
                  reviews: "210",
                  duration: "6 horas",
                  price: "R$ 290",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPcB9EGPgHe1kfNOl_gwwyMA3mlOczgaRuNqkVVlZvzvvqaZQUVx2PheOxsNoq52s_8-YJAIS-FxRtCp_X3rDdrekrGP_jJtX-JDFPWpF4o3YBWb_Tws8QPIxl3tLBUg9Inv_1XBIe01d7oWbogS4XBIZZG64FmMup9qhoDQEsjhMSAQ3IKTW9GrK8eqqsKa6qqCVw4Q6JoZ6kdBQ9dLXWKbOBpOVvs4O_y3rnCTjW0AQTuVKfgMsP4c92jbp_M54tVhazjNi7ixU",
                },
              ].map((exp) => (
                <article
                  key={exp.id}
                  className="bg-surface-container-low rounded-lg overflow-hidden flex flex-col group transition-all hover:shadow-2xl hover:shadow-emerald-900/10"
                >
                  <div className="h-72 overflow-hidden relative">
                    <img
                      src={exp.img}
                      alt={exp.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span
                        className={`${exp.badgeColor} backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold`}
                      >
                        {exp.badge}
                      </span>
                    </div>
                    <button className="absolute top-4 right-4 bg-surface/30 backdrop-blur-md p-2 rounded-full text-white hover:bg-primary transition-all">
                      <span className="material-symbols-outlined">favorite</span>
                    </button>
                  </div>
                  <div className="p-8 bg-surface-container-lowest flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-3">
                      <span className="material-symbols-outlined text-sm">
                        location_on
                      </span>{" "}
                      {exp.location}
                    </div>
                    <h3 className="text-2xl font-bold text-emerald-900 mb-4 group-hover:text-primary transition-colors">
                      <Link href={`/experience/${exp.id}`}>{exp.title}</Link>
                    </h3>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center gap-1 text-amber-500 font-bold">
                        <span
                          className="material-symbols-outlined"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>{" "}
                        {exp.rating}
                      </div>
                      <span className="text-on-surface-variant text-sm">
                        ({exp.reviews} avaliações)
                      </span>
                      <div className="flex items-center gap-1 text-on-surface-variant text-sm ml-auto">
                        <span className="material-symbols-outlined text-sm">
                          schedule
                        </span>{" "}
                        {exp.duration}
                      </div>
                    </div>
                    <div className="mt-auto flex items-end justify-between">
                      <div>
                        <span className="text-sm text-on-surface-variant block">
                          A partir de
                        </span>
                        <span className="text-3xl font-black text-emerald-900">
                          {exp.price}
                        </span>
                      </div>
                      <Link
                        href={`/experience/${exp.id}`}
                        className="bg-primary text-on-primary px-8 py-3 rounded-xl font-bold hover:opacity-90 transition-all flex items-center gap-2"
                      >
                        Reservar{" "}
                        <span className="material-symbols-outlined text-sm">
                          arrow_forward
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            <nav className="flex justify-center items-center gap-2 pt-10 border-t border-outline-variant/20">
              <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary-container hover:text-on-primary-container transition-all">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary text-on-primary font-bold">
                1
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-surface-container-high transition-all">
                2
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-surface-container-high transition-all">
                3
              </button>
              <span className="px-2">...</span>
              <button className="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-surface-container-high transition-all">
                8
              </button>
              <button className="w-12 h-12 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary-container hover:text-on-primary-container transition-all">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </nav>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
