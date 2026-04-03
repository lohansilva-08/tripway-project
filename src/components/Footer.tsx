import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full pt-20 pb-10 bg-stone-100 dark:bg-stone-900 font-body text-sm text-stone-500">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 max-w-screen-2xl mx-auto">
        <div className="col-span-1 md:col-span-1 space-y-6">
          <div className="text-lg font-bold text-emerald-800 dark:text-emerald-400">
            TripWay
          </div>
          <p className="text-stone-500 dark:text-stone-400 leading-relaxed italic">
            &quot;Preservando o paraíso através da descoberta consciente.&quot;
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-emerald-900/5 flex items-center justify-center text-emerald-900 cursor-pointer hover:bg-emerald-900 hover:text-white transition-all">
              <span className="material-symbols-outlined text-sm">public</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-emerald-900/5 flex items-center justify-center text-emerald-900 cursor-pointer hover:bg-emerald-900 hover:text-white transition-all">
              <span className="material-symbols-outlined text-sm">camera_alt</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-emerald-900/5 flex items-center justify-center text-emerald-900 cursor-pointer hover:bg-emerald-900 hover:text-white transition-all">
              <span className="material-symbols-outlined text-sm">mail</span>
            </div>
          </div>
        </div>

        <div>
          <h5 className="font-bold text-emerald-900 dark:text-emerald-500 mb-6 uppercase tracking-widest text-xs">
            Explorar
          </h5>
          <ul className="space-y-4 text-stone-500 dark:text-stone-400">
            <li>
              <Link href="#" className="hover:underline decoration-emerald-500 underline-offset-4">
                Sobre Nós
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:underline decoration-emerald-500 underline-offset-4">
                Sustentabilidade
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:underline decoration-emerald-500 underline-offset-4">
                Trabalhe Conosco
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-emerald-900 dark:text-emerald-500 mb-6 uppercase tracking-widest text-xs">
            Suporte
          </h5>
          <ul className="space-y-4 text-stone-500 dark:text-stone-400">
            <li>
              <Link href="#" className="hover:underline decoration-emerald-500 underline-offset-4">
                Ajuda
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:underline decoration-emerald-500 underline-offset-4">
                Termos de Uso
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:underline decoration-emerald-500 underline-offset-4">
                Privacidade
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-emerald-900 dark:text-emerald-500 mb-6 uppercase tracking-widest text-xs">
            Newsletter
          </h5>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Seu e-mail"
              className="bg-white dark:bg-stone-800 border-none rounded-lg px-4 py-2 w-full text-xs focus:ring-2 focus:ring-emerald-500"
            />
            <button className="bg-emerald-900 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-screen-2xl mx-auto px-8 mt-20 pt-8 border-t border-stone-200 dark:border-stone-800 text-center text-stone-400 text-xs">
        © 2024 TripWay. Sustentabilidade e Prestígio.
      </div>
    </footer>
  );
}
