import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl shadow-xl shadow-emerald-900/5 transition-all">
      <div className="flex justify-between items-center px-8 py-4 max-w-screen-2xl mx-auto font-headline tracking-tight">
        <Link href="/" className="text-2xl font-black tracking-tighter text-emerald-900">
          TripWay
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/explore" className="text-stone-600 hover:text-emerald-800 transition-all">
            Expedições
          </Link>
          <Link href="/explore" className="text-stone-600 hover:text-emerald-800 transition-all">
            Rios
          </Link>
          <Link href="/explore" className="text-stone-600 hover:text-emerald-800 transition-all">
            Lodges
          </Link>
          <Link href="/explore" className="text-stone-600 hover:text-emerald-800 transition-all">
            Cultura
          </Link>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-emerald-900 hover:scale-95 duration-200">
            <span className="material-symbols-outlined">shopping_cart</span>
          </button>
          <Link
            href="/login"
            className="bg-primary-container text-on-primary-container px-6 py-2 rounded-xl font-semibold hover:opacity-90 active:scale-95 duration-200"
          >
            Entrar
          </Link>
        </div>
      </div>
    </nav>
  );
}
