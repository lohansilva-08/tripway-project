import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ExperienceDetail() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-20">
        {/* Hero Gallery Mosaic */}
        <section className="max-w-screen-2xl mx-auto px-8 mb-12">
          <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[600px] rounded-xl overflow-hidden">
            <div className="col-span-2 row-span-2 relative group overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfMp7csozpDu4HXqDX6U2Fiic9yr9ebo4f7vs53Y6G7I4BJC0OBHcSgO30DbX0Ll0I-6jiX_tHajCuHxIUFBYI8YMOpE_pdfDtqCn-uMUeLh9iiWQUgcDplSOq4nU4fNM9RKeTPsyoMpWCV0Y6PMbbnvpv137TfMd5_nzTdMpIAt9tld4gAxiaFA_TAs7lBZuEda47z6fqxlyhce23jWg4spTcv3y-ToKvqUnDszw5Hk6DOfmNSvYGYC0QgGowwP4UGtX6IB3zV5s"
                alt="Main view of Amazon jungle"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
            </div>
            <div className="col-span-1 row-span-1 relative group overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1logLuSokh_kf3riuY5MnecZkLIR0WNGz0Lvlod_h2zJn6DvGiYBaj-68VsFrkmdVnVdbx7PwL1fXl8NycqPfjO2JPQcimc9pAYcTvCFlIGDz4QU3qtGJWJSuSSjUOeYikCvJ1JuEjeHTFe45Mke2VH20eOJYKrOBvLXaV-71mLMZDWM3n_1QHpFUzfb6-IuS6hqGbA5VceDluHsLIDYuMRhA5Q-CcWNCJr13b6u0JuJgZk9xTYApaVoIwtaIxEY0I6nx5tQUQbk"
                alt="River detail"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="col-span-1 row-span-1 relative group overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxmOHEJxk3gCP3mx1Jkn0IqI3ttO1DOz0EH1BTyNP_mpBVXuf9T8E3CHU9T9lCQHfGae8DlyB-VpJVjK1sZq3OJ-k_W-UTlNpgjrmP_xkismbh3NAEInVXHZk6vjLm0oJm9f8_IyIJ8fzE_NGgiLaXBbE4i_3XzqVVSOZa1gylecX7Jq2f3iWPtGIfoC385oLwFXOSitEwu9611QqdXvp23dTG8_vIZv-eRGe4PZ6wUXpxMUWk7ONOVDmzbfqWyTQ7cBXpvtBPceY"
                alt="Local lodge"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="col-span-2 row-span-1 relative group overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi9dlxNYJ2jxD3Owl6RD8d80LhqHYkFKF0YkXVMb9yOZHL_y1u8VH782dGIAX_xA4w12xB5LEaz5k1r73IyKJv2MjYMcIbasgGV7bxIjs9UeuejBJD9CZCUbh5ZLx26hO0XSKKOT6DkSNbP3mXKtbGZvDuziujJka1A__RIG9Kd8blfCLF3_C88GMSM6CTVB2gbLv-6rjZd2eUl2McerJi6GrzKUBKaVHdX3VBG4Tddu5eXt9CV9gHoPUTFyBGKG__XUr0S8Ghrv4"
                alt="Sunset in jungle"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <button className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md px-6 py-2 rounded-full font-headline text-sm font-bold flex items-center gap-2 hover:bg-white transition-colors text-on-surface">
                <span className="material-symbols-outlined text-sm">grid_view</span> Ver todas as fotos
              </button>
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <section className="max-w-screen-2xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 relative">
          {/* Left Column: Content */}
          <div className="lg:col-span-8">
            {/* Title & Header */}
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Sustentável
                </span>
                <div className="flex items-center gap-1 text-primary">
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  <span className="font-bold">4.9</span>
                  <span className="text-on-surface-variant text-sm font-normal">
                    (128 avaliações)
                  </span>
                </div>
              </div>
              <h1 className="font-headline text-5xl font-black text-emerald-900 tracking-tight leading-tight mb-6">
                Expedição Deep Amazon: Mistérios do Rio Negro
              </h1>
              <p className="text-xl text-on-surface-variant leading-relaxed font-light italic">
                Uma jornada imersiva de 7 dias pelo coração pulsante da maior floresta tropical do mundo.
              </p>
            </div>

            {/* Summary Chips */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
              <div className="bg-surface-container-low p-6 rounded-xl flex flex-col items-center text-center gap-2">
                <span className="material-symbols-outlined text-primary text-3xl">schedule</span>
                <span className="text-xs uppercase font-bold tracking-tighter text-on-surface-variant">
                  Duração
                </span>
                <span className="font-headline font-bold text-emerald-900">7 Dias</span>
              </div>
              <div className="bg-surface-container-low p-6 rounded-xl flex flex-col items-center text-center gap-2">
                <span className="material-symbols-outlined text-primary text-3xl">groups</span>
                <span className="text-xs uppercase font-bold tracking-tighter text-on-surface-variant">
                  Grupo
                </span>
                <span className="font-headline font-bold text-emerald-900">Máx. 12</span>
              </div>
              <div className="bg-surface-container-low p-6 rounded-xl flex flex-col items-center text-center gap-2">
                <span className="material-symbols-outlined text-primary text-3xl">translate</span>
                <span className="text-xs uppercase font-bold tracking-tighter text-on-surface-variant">
                  Idiomas
                </span>
                <span className="font-headline font-bold text-emerald-900">PT, EN, ES</span>
              </div>
              <div className="bg-surface-container-low p-6 rounded-xl flex flex-col items-center text-center gap-2">
                <span className="material-symbols-outlined text-primary text-3xl">landscape</span>
                <span className="text-xs uppercase font-bold tracking-tighter text-on-surface-variant">
                  Nível
                </span>
                <span className="font-headline font-bold text-emerald-900">Moderado</span>
              </div>
            </div>

            {/* Overview */}
            <div className="mb-20">
              <h2 className="font-headline text-3xl font-bold text-emerald-900 mb-8 flex items-center gap-4">
                Visão Geral
                <span className="h-px flex-1 bg-outline-variant/30"></span>
              </h2>
              <div className="space-y-6 text-on-surface-variant leading-loose text-lg">
                <p>
                  Prepare-se para desconectar-se da civilização e mergulhar em um ecossistema de beleza incomparável. Esta expedição foi desenhada para quem busca não apenas ver, mas sentir a floresta. Navegaremos pelas águas espelhadas do Rio Negro, explorando igapós e igarapés em canoas tradicionais.
                </p>
                <p>
                  Nossa base será um eco-lodge flutuante de alto padrão, que permite uma proximidade única com a vida selvagem sem comprometer o conforto e a sofisticação que uma viagem memorável exige.
                </p>
              </div>
            </div>

            {/* Itinerary */}
            <div className="mb-20">
              <h2 className="font-headline text-3xl font-bold text-emerald-900 mb-8">Itinerário</h2>
              <div className="space-y-4">
                <details className="group bg-surface-container-low rounded-xl overflow-hidden transition-all">
                  <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                    <div className="flex items-center gap-6">
                      <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold">
                        01
                      </span>
                      <span className="font-headline text-xl font-bold text-emerald-900">
                        Chegada e Imersão em Manaus
                      </span>
                    </div>
                    <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                      expand_more
                    </span>
                  </summary>
                  <div className="px-20 pb-8 text-on-surface-variant leading-relaxed">
                    Recepção no aeroporto, transfer privativo para o porto e embarque rumo ao lodge. Jantar de boas-vindas com degustação de peixes amazônicos.
                  </div>
                </details>
                <details className="group bg-surface-container-low rounded-xl overflow-hidden transition-all">
                  <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                    <div className="flex items-center gap-6">
                      <span className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold">
                        02
                      </span>
                      <span className="font-headline text-xl font-bold text-emerald-900">
                        Despertar na Floresta e Trilhas de Fauna
                      </span>
                    </div>
                    <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                      expand_more
                    </span>
                  </summary>
                  <div className="px-20 pb-8 text-on-surface-variant leading-relaxed">
                    Caminhada guiada por especialistas em botânica para observação de sumaúmas centenárias e identificação de aves raras.
                  </div>
                </details>
                <div className="p-6 text-center">
                  <button className="text-primary font-bold flex items-center gap-2 mx-auto hover:underline">
                    Ver roteiro completo dos 7 dias
                  </button>
                </div>
              </div>
            </div>

            {/* Inclusions/Exclusions Grid */}
            <div className="grid md:grid-cols-2 gap-12 mb-20">
              <div className="bg-primary/5 p-8 rounded-xl border-l-4 border-primary">
                <h3 className="font-headline text-xl font-bold text-primary mb-6">
                  O que está incluído
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                    <span className="text-on-surface">Pensão completa (Café, almoço e jantar)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                    <span className="text-on-surface">Transfer in/out do Aeroporto de Manaus</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                    <span className="text-on-surface">Guia bilíngue certificado pela Embratur</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                    <span className="text-on-surface">Equipamentos de segurança e canoagem</span>
                  </li>
                </ul>
              </div>
              <div className="bg-stone-100 p-8 rounded-xl border-l-4 border-stone-400">
                <h3 className="font-headline text-xl font-bold text-stone-600 mb-6">
                  O que não está incluído
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-stone-400">cancel</span>
                    <span className="text-on-surface-variant">Passagens aéreas até Manaus</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-stone-400">cancel</span>
                    <span className="text-on-surface-variant">Bebidas alcoólicas premium</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-stone-400">cancel</span>
                    <span className="text-on-surface-variant">Gorjetas e extras de caráter pessoal</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Guide Profile */}
            <div className="bg-surface-container-highest p-10 rounded-xl mb-20 flex flex-col md:flex-row gap-8 items-center md:items-start">
              <div className="relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA30vk99mEmys5xYVN2HHEk8ceduYuLJyZVWx1eDnag8G4fPAjL8RVca2uf3wH8MLg8BGwszrPwEt7mQN2LJQAG0PsxUkNJ-t62QOUV4Pqgzvz6cWtA8OFkxJix4ToHdp8ZpMTFvGZRtOBSCalhC0jm8Ld98LvOCoJy_cyhqvzQWuMOQ7CC-OOIfKvvqcvKx4ftXVrvkK5E2H1mAk3CXST5yQMkxk8uu6e4RTyJF5PEN-qmW0K5ckpqaICKHmHjyM3Na0SKwtE119E"
                  alt="Guide profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-white editorial-shadow"
                />
                <div
                  className="absolute -bottom-2 -right-2 bg-secondary text-on-secondary p-1.5 rounded-full flex items-center justify-center border-2 border-white"
                  title="Verificado"
                >
                  <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified
                  </span>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-headline text-2xl font-black text-emerald-900 mb-2">
                  Conheça seu Guia: Ricardo Silva
                </h3>
                <p className="text-on-surface-variant mb-6 leading-relaxed">
                  Nascido nas margens do Tapajós, Ricardo possui mais de 15 anos de experiência liderando expedições científicas e de lazer. Especialista em sobrevivência na selva e apaixonado pela cultura ribeirinha.
                </p>
                <button className="px-6 py-2 border border-outline text-primary font-bold rounded-xl hover:bg-white transition-colors">
                  Conversar com Ricardo
                </button>
              </div>
            </div>

            {/* Cultural Block */}
            <div className="mb-20 relative overflow-hidden rounded-xl bg-emerald-950 text-white p-12">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0oxtGUX3hnUDcFKV3ri3AcLQ4I8MgJvsJuex0jE6BofqAjiIJK_Eaw1PLdoih4yj7gXhliXH9BfMsrVe8Y6_IEeU9FtbLNOTTkaOGd1jAckKiXTjL0ZszcoXk0DH8NcUoHf9Fx3NX8Es2Oxsyv_iuG1PetEDIkmu2uZebXzBLuq0z5ROWGvUYPxKuOqcjq9l6hXOnm9_uJ6d_2fMbZDuQa67sjswkrB-3nEwXaMfiFNsyz0XK-Ou9bAobbX0zOOAaYQnxFh3MbnU"
                alt="Cultural background"
                className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay"
              />
              <div className="relative z-10">
                <h2 className="font-headline text-3xl font-black mb-8">Pulsar Amazônico: A Região</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  <div>
                    <h4 className="font-headline font-bold text-primary-fixed mb-3">Gastronomia</h4>
                    <p className="text-sm leading-loose opacity-90">
                      Experimente o Tacacá no final da tarde, uma iguaria com tucupi e jambu que provoca uma leve dormência na língua.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-primary-fixed mb-3">Curiosidade</h4>
                    <p className="text-sm leading-loose opacity-90">
                      O Rio Negro é um dos rios mais ácidos do mundo, o que impede a proliferação excessiva de mosquitos em suas margens.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-primary-fixed mb-3">Dica Local</h4>
                    <p className="text-sm leading-loose opacity-90">
                      Respeite o tempo da floresta. O silêncio é o melhor instrumento para observar a fauna local em seu habitat natural.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="mb-20">
              <h2 className="font-headline text-3xl font-bold text-emerald-900 mb-8">
                Perguntas Frequentes
              </h2>
              <div className="divide-y divide-outline-variant/30">
                <div className="py-6">
                  <h4 className="font-bold mb-2">Preciso de vacinas específicas?</h4>
                  <p className="text-on-surface-variant">
                    Sim, a vacina de Febre Amarela é altamente recomendada com antecedência mínima de 10 dias da viagem.
                  </p>
                </div>
                <div className="py-6">
                  <h4 className="font-bold mb-2">Tem sinal de internet no lodge?</h4>
                  <p className="text-on-surface-variant">
                    Dispomos de internet via satélite Starlink nas áreas comuns, mas encorajamos o digital detox durante as trilhas.
                  </p>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="flex justify-between items-center mb-10">
                <h2 className="font-headline text-3xl font-bold text-emerald-900">Vozes do Rio</h2>
                <button className="text-primary font-bold flex items-center gap-2">
                  Escrever avaliação <span className="material-symbols-outlined">edit</span>
                </button>
              </div>
              <div className="grid gap-8">
                <div className="bg-surface-container-lowest p-8 rounded-xl editorial-shadow">
                  <div className="flex justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAY8ATG__ztz7EiYQw85yZbzLGPzC1Y38HpXwyc3eM0Ln13X192eT7v0_cwvM1UkcwbRPosq4zhpgPLz7T1yj6lX764Hpo0-62J7Cr2HWwAuY9tALUZLzQ4Gx_g-8fmfLrVTquhselM6Wxg5HhMaQr7T2Lsr7zrXC90Zmo9cejqmxvTv88Y_wbqOMqLxWDVlMIV7uxYkbL0xMtCr-xlJH-DUfUCyiYE8zcqjrsAd4OkaZ-cvQ3BLGzplKSp-tnwmF0FnNWlPpbW4aI"
                        alt="Reviewer"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h5 className="font-bold">Mariana Costa</h5>
                        <p className="text-xs text-on-surface-variant uppercase tracking-widest font-semibold">
                          São Paulo, BR
                        </p>
                      </div>
                    </div>
                    <div className="flex text-primary">
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    </div>
                  </div>
                  <p className="text-on-surface-variant leading-relaxed mb-6 italic">
                    &quot;Uma experiência transformadora. O Ricardo é um guia excepcional e o lodge flutuante é simplesmente mágico. Dormir ouvindo os sons da floresta é algo que levarei para sempre.&quot;
                  </p>
                  <div className="flex gap-4 overflow-x-auto pb-2">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuALCTDx51nQyPtccBOdoe3aSGe5mUvPpRS0ZR10By03dSSbWPepAWF0H5f4GxjsqZGcwtaJg2yLflEmiutrlE9kZyUGL1qnJYzwHAn5adK6jwRpOQ4j4cAy_zM_Z2rHWH2eVeie8g0G15bblcPEF1W2ir1MgDu6PsnRnVPM417IW9z2KJrdtvqSzGnqCZHhGTgvzjfnmJ0MFwxxep8C6rmRJv0FvUKX7QuYxK8HOeFACp3rF31eOTvTeYpKDOwAdj8lKGw8TasHQA0"
                      alt="User photo"
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBV5UvcNfBhuxL_ng5m5VR6Wf8CBFx06carkKYGAJE-2XgD2WzVFSFT3l0zOh6BR1NPanC6aIClH_5WsEAga5Nz0wtpnXUrZkeAVy-s35LXUfGB17TnNrwa-hmJLaa0KihGUmkkLWr-5SZjkGa6_T4cl5UBg4Tnzu77WYAL_r9oYxowlbt8vNJWnoQL153Sf-0lkUQSclB6wfVVs8Wsi_t6b5rWnDA8mZPoRsnIcU6QFOgU6O4Pstzb2dnjw1NQW6GT85DuD5W8sPE"
                      alt="User photo"
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Booking Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white rounded-xl editorial-shadow p-8 border border-outline-variant/10">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <span className="text-on-surface-variant text-sm block">A partir de</span>
                  <span className="font-headline text-4xl font-black text-emerald-900">
                    R$ 4.250
                  </span>
                </div>
                <span className="text-on-surface-variant font-medium">/ pessoa</span>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                    Data da Expedição
                  </label>
                  <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-transparent focus-within:border-primary/30 transition-all cursor-pointer">
                    <span className="font-medium">12 - 19 Outubro, 2024</span>
                    <span className="material-symbols-outlined text-primary">
                      calendar_month
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">
                    Participantes
                  </label>
                  <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl border border-transparent focus-within:border-primary/30 transition-all cursor-pointer">
                    <span className="font-medium">2 Adultos</span>
                    <span className="material-symbols-outlined text-primary">person_add</span>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-surface-container-high rounded-xl mb-8 space-y-3">
                <div className="flex justify-between text-sm">
                  <span>R$ 4.250 x 2 pessoas</span>
                  <span className="font-semibold">R$ 8.500</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Taxas de preservação</span>
                  <span className="font-semibold text-primary">Grátis</span>
                </div>
                <div className="h-px bg-outline-variant/30 my-2"></div>
                <div className="flex justify-between text-xl font-headline font-black text-emerald-900">
                  <span>Total</span>
                  <span>R$ 8.500</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="w-full py-5 bg-primary text-on-primary font-headline font-black rounded-xl text-lg shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all mb-6 flex items-center justify-center"
              >
                Reservar Agora
              </Link>
              <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  verified_user
                </span>
                <div className="text-xs leading-tight">
                  <span className="font-bold block text-emerald-900">Cancelamento gratuito</span>
                  <span className="text-emerald-700">
                    Reembolso total em até 14 dias antes do embarque.
                  </span>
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
