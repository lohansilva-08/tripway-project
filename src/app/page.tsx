import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[921px] flex items-center pt-20 px-8 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaDYj5WoOyzft4LQeHqzwzSF0gOY8QYwRTUzpLE6dEBftcI95ngfs5zAyPJb-o_eg0DhsgornIRxTA2HWIXqs4T5NyJvaasffmrmeIhymGxMURixEUZkM65AbySObmquu5JpvCh_D3kxYQDrr8yKOLOx0qF50gk9xa5nXiJxF954ILWk1FmBAIomJxtQyRejPaGW2uCM41wZZkdk3DSp_oG3I_sFS9cZhVwOqf-4nraEyrCUvcH8OSQDQ0ECFMY8Wi0aF7lfSXdYs"
              alt="Lush Amazon rainforest canopy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-screen-2xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-6xl md:text-8xl font-black font-headline leading-[0.9] text-primary tracking-tighter">
                Onde a <br />
                <span className="text-secondary">Alma</span>
                <br /> Respira.
              </h1>
              <p className="text-xl max-w-md text-on-surface-variant font-medium">
                Curadoria exclusiva de expedições profundas pelo coração da maior biodiversidade do planeta.
              </p>
              {/* Search Nexus */}
              <div className="bg-surface-container-lowest p-4 rounded-[2rem] editorial-shadow flex flex-col md:flex-row gap-4 items-center border border-outline-variant/10">
                <div className="flex-1 w-full px-4 border-r border-outline-variant/20">
                  <label className="block text-[10px] font-bold text-outline tracking-widest uppercase mb-1">
                    Onde?
                  </label>
                  <input
                    type="text"
                    placeholder="Destino na Amazônia"
                    className="w-full bg-transparent border-none focus:ring-0 p-0 text-on-surface font-semibold placeholder:text-outline-variant outline-none"
                  />
                </div>
                <div className="flex-1 w-full px-4 border-r border-outline-variant/20">
                  <label className="block text-[10px] font-bold text-outline tracking-widest uppercase mb-1">
                    Datas
                  </label>
                  <input
                    type="text"
                    placeholder="Selecione o período"
                    className="w-full bg-transparent border-none focus:ring-0 p-0 text-on-surface font-semibold placeholder:text-outline-variant outline-none"
                  />
                </div>
                <div className="flex-1 w-full px-4">
                  <label className="block text-[10px] font-bold text-outline tracking-widest uppercase mb-1">
                    Pessoas
                  </label>
                  <input
                    type="text"
                    placeholder="Quantos exploradores?"
                    className="w-full bg-transparent border-none focus:ring-0 p-0 text-on-surface font-semibold placeholder:text-outline-variant outline-none"
                  />
                </div>
                <button className="bg-primary hover:bg-primary-container text-white p-4 rounded-full transition-colors flex items-center justify-center">
                  <span className="material-symbols-outlined">search</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-24 px-8 max-w-screen-2xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl font-black font-headline text-primary tracking-tight">
                Categorias
              </h2>
              <p className="text-outline mt-2">Escolha seu estilo de exploração</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                title: "Expedições",
                color: "from-primary/80",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAAgc1qlyHnIH6jrVN94PODbyFHSWAKnbXw5tTHaa73zuJH9iXOKAb2lNiOEJvM6CzAztEm4488P2SkTtY8AL5JI-8NaFsbm4PIY69rCrFxo6KTYSJiSJQubHU2DOsd5b_sj6-ZCa6HRuu_F8D6pGkVEkbIc8YSIAeWfp0EzobB1Ww1_XWxBjsnio9oO1NW1r55-_Okvrlo5Lp8mdkp5xuLHh-Ks9UFEr7d5isOwUn9P_NMSvdaRp11twvxHtdIw4RQtG4cbpPu3MI",
              },
              {
                title: "Passeios de Rio",
                color: "from-secondary/80",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9cgop2iBuWlQsnL9JSu_FTBcjCZpJ2i-XlzRN_D6S3fELBF8h-PSuZ0aUIqJ_TqYHoTCjVvjxg0-QJ0GaOr6yL0AXESQ58ScvraK4P922ZUnT3ZB4AuRojkChzyTmSY72HYlxKiq89CmpO3rsuvCrudsIlT3gCwSqq9lyodbqS85rxmeP9cYYbGIka8Oe0pEAeWG8OoXTgRMZFCVX9kQR74ay_UKYQXKIv0EfME5hiuKtkhq3j-n-OT48lmblzH95LpI82a8mWiw",
              },
              {
                title: "Lodges",
                color: "from-tertiary-container/80",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoNMiTM5-I-pfssRVwfaDRndbn7dY9C3le4rrqXX8P0tWF8-MC5MR1PO0Nj4VRu0an3scKYIKwEwbcc_lj_INa3-LO6A7MDXNqdwr37YrzL1lJniZ5mZrSKeLwPbFbYFpJPqkVxITvB9aN1DxdXJx2Cb7rtNuTILajukC9RJyslK8LKV7KAx_5SUAacc0ZBgTJx2KUn5W87_Fz2hAJi9l4LK4n_Q1gj7Mwr5TKHe4AgSP-zCKqTdj700sPwnFBHLShavcVXNEwaHs",
              },
              {
                title: "Cultura",
                color: "from-primary-container/80",
                img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEuWRJhqhxNTVTzkPuzDWvwLDJam2YvIqd9FmmKx20XaNgm6-7Md_GWXPX2_0AN9n7RNek38m_RrqzpTEoqaZDhGViDRswdwF32gNDmoaeQTjG1FhQBuqoyR4gRBa0jSOVJ7JS36E8EXQjgIOyrq5TY3_3_yeewqfZnHxooQ0cH5f1cabrscunG4AcYz0aNFjoqvcP7fR4xEMXv8CZcv_YktiV-vm76FBdGFXYalkETxkp7kMJYNdIUK65vcTYoR2niFdZuH2PyEA",
              },
            ].map((cat, i) => (
              <div
                key={i}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-container-high cursor-pointer"
              >
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${cat.color} to-transparent`}
                ></div>
                <div className="absolute bottom-6 left-6">
                  <span className="text-white font-headline text-xl font-bold">
                    {cat.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Expeditions */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-screen-2xl mx-auto px-8">
            <div className="flex justify-between items-center mb-16">
              <h2 className="text-4xl font-black font-headline text-primary tracking-tight">
                Expedições em Destaque
              </h2>
              <Link
                href="/explore"
                className="text-secondary font-bold flex items-center gap-2 hover:underline"
              >
                Ver todas <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                {
                  badge: "Premium",
                  title: "Arquipélago de Anavilhanas",
                  rating: "4.9",
                  days: "5 Dias",
                  pax: "Máx 8 pax",
                  price: "R$ 4.850",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgm87GRsyJ0YcBUCFQXXsx-atWvZ9GxIhOjuA5LctqXGIl3N7e0IATqnHH7yDZLpUHJoZxaC0_t0CLPYZBrGJvmLPPb3yLJQgT3t2SV-DP4G-h2HECuIXz0wYnn4NKVYLxMMvm2nTsO47eUBs09_qFrqBG7LE1JIxqO7nPwxkD7TFal3-BMu9QhuE1rMyEplKid0aw4ClluTg1el0x99Y3pmvShJGxT0cHFoj8DOL-x49Kw-eN8s1tyIeEJcmfGiRC1a828TfesN4",
                },
                {
                  badge: "Aventura",
                  title: "Imersão Juma Lodge",
                  rating: "4.8",
                  days: "4 Dias",
                  pax: "Máx 12 pax",
                  price: "R$ 3.200",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWPFga6s0VOkF0mV9Sj2BxoP2TWYn3Zp_tZLLz50dIT66NK0AOiq9iz39zh2IWlOTpzfO36_Z_cY6lgBEpipVEBOVntgcTWpRky8ciIZjI_PostsLLWG6ztd7DWTN7mMSRo0VAu3jx93dKhj8_CvuwQAJzoRbupJ9kbb5It9INz-Qmao9RSLv7mBHnd9-ScQCuuE2qf1tnSzf_qIaeJZvv7UgVJp4jN_Kp915QPLbWyI0PD4yO71AhYsT3kw1UqJRgVpirIgntze8",
                },
                {
                  badge: "Cultura",
                  title: "Encontro das Águas",
                  rating: "5.0",
                  days: "1 Dia",
                  pax: "Máx 20 pax",
                  price: "R$ 450",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC77XAvb7m7a2c4ocdq2GdGD7VqSo46xG-93DK0rxYe0GiGGEk0YbvOsGFdCiZUSLe_dxOMvGuWaleElyTxd_PhaupG5dLnhPN-jPzTII4IqmW3LN7rjC8t18cprWncqIX8m7FRlDLzAll-I8e1-5r0vv9MxGVnS2YK9gyEB46K4YaOxuXMP0g-4QmBhtx9LEURVjRtKgxN1aMzxH5CdVqIiDm6G-Cu59_06KVQU9zFZJLR_VC2nXuBE9RVlhfczLXXroPULEVQsjc",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-surface-container-lowest rounded-lg overflow-hidden editorial-shadow group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {item.badge}
                    </div>
                  </div>
                  <div className="p-8 space-y-4">
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl font-bold font-headline text-on-surface">
                        {item.title}
                      </h3>
                      <div className="flex items-center text-primary-container">
                        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                          star
                        </span>
                        <span className="ml-1 font-bold">{item.rating}</span>
                      </div>
                    </div>
                    <div className="flex gap-4 text-sm text-outline font-medium">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">schedule</span> {item.days}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">group</span> {item.pax}
                      </span>
                    </div>
                    <div className="pt-4 flex justify-between items-center border-t border-outline-variant/10">
                      <div>
                        <span className="text-xs text-outline font-bold uppercase block tracking-widest">
                          A partir de
                        </span>
                        <span className="text-2xl font-black text-primary">{item.price}</span>
                      </div>
                      <Link
                        href={`/experience/1`}
                        className="bg-surface-container-high hover:bg-primary-container hover:text-white p-3 rounded-xl transition-all inline-block"
                      >
                        <span className="material-symbols-outlined align-middle">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Culture & Community Section */}
        <section className="py-32 px-8 max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
              <h2 className="text-5xl font-black font-headline text-primary tracking-tighter leading-tight">
                Cultura &amp; <br />
                <span className="text-secondary">Comunidade</span>
              </h2>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                Nossas expedições são construídas em parceria direta com comunidades locais, garantindo que o prestígio da sua viagem se traduza em desenvolvimento sustentável e preservação cultural.
              </p>
              <div className="flex gap-4">
                <button className="bg-primary-container text-on-primary-container px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-opacity">
                  Nossa História
                </button>
                <button className="bg-transparent border border-primary text-primary px-8 py-4 rounded-xl font-bold hover:bg-primary/5 transition-colors">
                  Projetos Sociais
                </button>
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-80 rounded-xl overflow-hidden shadow-2xl">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3GkPDFQwKFA-k1IXER93UmDsRFRbiauRCEPjKiKglQjS9-QhEyo9ox6FBabok0PeRuIuV-Bx0uKCkZdyrejyATEN989Gq8FTiK8dqvhuaHSGlevwzPqpydc85NIQj1t8B_yoeVMmnU6Q5zyrCun64xzFZBZteHOThcm_Vps3qsgBRJ5JleUE_WXa1_flrmySmtHq8jHfKSFMrTXZU8zBOU_C92Ad-F1izgh2C_mTTf-bL-X8qprxzUU66--xgPWTJruOWqTn-Z0I"
                    alt="Indigenous partner"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="h-48 bg-primary-fixed rounded-xl p-8 flex flex-col justify-end">
                  <span className="text-3xl font-black font-headline text-on-primary-fixed tracking-tighter">
                    +15
                  </span>
                  <p className="text-on-primary-fixed-variant font-bold">Etnias parceiras</p>
                </div>
              </div>
              <div className="pt-12 space-y-4">
                <div className="h-48 bg-secondary-fixed rounded-xl p-8 flex flex-col justify-end">
                  <span className="text-3xl font-black font-headline text-on-secondary-fixed tracking-tighter">
                    100%
                  </span>
                  <p className="text-on-secondary-fixed-variant font-bold">Guias Locais</p>
                </div>
                <div className="h-80 rounded-xl overflow-hidden shadow-2xl">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP-UxNQG6rR15dYuWTNMXE7720P9Jo_Dg8d5idEo9ekuluq-7H8jC8u_Gz7vLiujjWdMUAVA_mEbRvXu71B-liDQzxJ8d5wlVFQUZ02mnRP34s7MWh9Y5qFmz8qJQHEqY_tU2LvpdU7Mh5XZ3IQ5Xdo7w3YC_dIJPdwr2idX3NaXpbOhFCRrTetTonLF2c8nxZ1tDvX3mGtnBHWWtjfJ6xHURoAFB7zYYoD_eeKmeo1r0lSbFtWBnemJPF70V3v6UdDycSaaTszU0"
                    alt="Traditional boat"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Block */}
        <section className="py-20 bg-emerald-900 text-on-primary-container">
          <div className="max-w-screen-2xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-fixed">
                <span className="material-symbols-outlined text-4xl">verified_user</span>
              </div>
              <h4 className="text-xl font-bold font-headline">Guias Verificados</h4>
              <p className="text-sm opacity-80">
                Especialistas certificados com conhecimento ancestral e técnico da região.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-fixed">
                <span className="material-symbols-outlined text-4xl">lock</span>
              </div>
              <h4 className="text-xl font-bold font-headline">Pagamento Seguro</h4>
              <p className="text-sm opacity-80">
                Transações criptografadas e flexibilidade de parcelamento sem juros.
              </p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-fixed">
                <span className="material-symbols-outlined text-4xl">eco</span>
              </div>
              <h4 className="text-xl font-bold font-headline">Sustentabilidade Garantida</h4>
              <p className="text-sm opacity-80">
                Parte do valor da sua reserva é revertido para a conservação da fauna local.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-32 px-8 max-w-screen-2xl mx-auto overflow-hidden">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-black font-headline text-primary tracking-tight">
              Vozes da Floresta
            </h2>
            <p className="text-outline mt-4">A experiência de quem já navegou conosco</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface-container-low p-12 rounded-xl relative">
              <span className="material-symbols-outlined text-6xl text-primary/10 absolute top-8 right-8">
                format_quote
              </span>
              <p className="text-xl font-medium italic text-on-surface leading-relaxed mb-8">
                &quot;A expedição para o Juma foi transformadora. Não foi apenas uma viagem, foi um reencontro com a natureza em seu estado mais puro. O guia local era excepcional.&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtRlvVzkTOTBCZmjsfc-5SpTQcIGP87cX7v4mu0phL3X0S-OcBElBn4fNgzRnTWpe-Yq8Xgil57ox7AMhBPFLSr76PLwxMHcSQeXOeLOM6j5Twq6BFG3Iwu5jFnTTUnamk3-bkec91SEfEml4oqdeyNVkQXjOZN5FDnAPBP4xV2mijtRXYr93-A17huZZgw5Gv0i-dDtiktFqcw3Au04Gpso7ehgSXx5w3VgJRApSWm0jEcB67JXEa_lTeToB09KNJxdkSGieUjRM"
                    alt="Helena Silveira"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-primary">Helena Silveira</p>
                  <p className="text-xs text-outline uppercase tracking-widest font-bold">
                    São Paulo, SP
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-low p-12 rounded-xl relative">
              <span className="material-symbols-outlined text-6xl text-primary/10 absolute top-8 right-8">
                format_quote
              </span>
              <p className="text-xl font-medium italic text-on-surface leading-relaxed mb-8">
                &quot;Organização impecável. Dormir no meio da selva com todo o conforto e segurança que a TripWay proporcionou foi surreal. Recomendo para todos.&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5hWoZuZCMcppw32Hk9QL133WoQPl3YCiJIosiQJQHtQKTC52bSRyB5YY75pLGxB5vwuWvdLzA73LADJ_ym6JXhiMs4UEG8aPKopBauhjoA6FU5D3gYmb8PuZIu-7nKjA46XQb7lc3XDR92KbrtgGEGseD46_kEkP2-qJnOEOxoVYKB1HIX3vrCWaQjMs_Ss2smeFht_vo5Q1wLR8ciypF4q0E4lC6kEheblYsw3CjZfma1EdbRtBAzRIYZNgtpP0hNbhehwHXo9o"
                    alt="Ricardo Mendes"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-primary">Ricardo Mendes</p>
                  <p className="text-xs text-outline uppercase tracking-widest font-bold">
                    Lisboa, PT
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
