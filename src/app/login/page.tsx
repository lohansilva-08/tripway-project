import Link from "next/link";

export default function Login() {
  return (
    <main className="flex min-h-screen">
      {/* Visual Sidebar (Left) */}
      <section className="hidden lg:block lg:w-1/2 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[20s] hover:scale-110"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCeqijRa2w3wN2K5u7_bdo2jbi1mRTBB0qDQ30tI9AcwLQaIWrvi65sUcN9NwZtK55P6AdezWDtZZ570A189tDgH8n-QYofNi-bSnR-saYZAfmu0zHbB-ifV8CTIJ4h-rTnHhfq5qlqeAvKAfBbMUsRhYfsBYX3ZKTY7HDXETmIYNm7hYr3VObTgCm0gCjKJKU6XsAfN9QT5KAn4X6YAF_LPoCRF29csaZcQFXCNyH5TU86drRmVmIpwTUzJdhTpE0oN7x8bg5JKG4')",
          }}
        ></div>
        {/* Branding Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex flex-col justify-between p-16">
          <div>
            <Link href="/" className="flex items-center gap-3 w-fit">
              <span
                className="material-symbols-outlined text-primary-fixed text-4xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                eco
              </span>
              <h1 className="font-headline font-black text-4xl text-white tracking-tighter uppercase">
                TripWay
              </h1>
            </Link>
          </div>
          <div className="max-w-md">
            <h2 className="font-headline font-bold text-5xl text-white leading-tight mb-6">
              Explore o inexplorado.
            </h2>
            <p className="text-white/90 text-lg leading-relaxed">
              Junte-se à maior rede de expedições sustentáveis na Amazônia e
              descubra um mundo de beleza bruta e preservada.
            </p>
          </div>
        </div>
      </section>

      {/* Login Form Section (Right) */}
      <section className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-20 bg-surface">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-12">
            <span
              className="material-symbols-outlined text-primary text-3xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              eco
            </span>
            <span className="font-headline font-black text-2xl text-primary tracking-tighter uppercase">
              TripWay
            </span>
          </div>

          <header className="mb-10">
            <h3 className="font-headline font-bold text-3xl text-on-surface mb-2">
              Bem-vindo de volta
            </h3>
            <p className="text-on-surface-variant font-body">
              Acesse sua conta para gerenciar suas expedições.
            </p>
          </header>

          {/* Social Login Cluster */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button className="flex items-center justify-center gap-3 py-3.5 px-4 bg-surface-container-low hover:bg-surface-container transition-colors rounded-xl font-medium text-on-surface-variant text-sm">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                ></path>
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                ></path>
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  fill="#FBBC05"
                ></path>
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                ></path>
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-3 py-3.5 px-4 bg-surface-container-low hover:bg-surface-container transition-colors rounded-xl font-medium text-on-surface-variant text-sm">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.96.95-2.06 1.92-3.37 1.92-1.27 0-1.7-.78-3.23-.78-1.53 0-2.02.76-3.21.78-1.31.02-2.35-.95-3.32-1.92-2-1.98-3.54-5.61-3.54-8.91 0-3.3 2.01-5.04 3.92-5.04 1 0 1.9.68 2.51.68s1.6-.72 2.76-.72c1.02 0 2.37.45 3.19 1.45-2.34 1.34-1.96 4.7.4 5.67-.88 2.14-1.89 4.25-3.11 5.87zm-4.32-15.65c-.52.63-1.39 1.12-2.27 1.04-.13-.88.35-1.79.88-2.42.54-.62 1.48-1.12 2.32-1.04.14.95-.41 1.79-.93 2.42z"></path>
              </svg>
              Apple
            </button>
          </div>

          <div className="relative flex items-center mb-8">
            <div className="flex-grow border-t border-outline-variant/30"></div>
            <span className="flex-shrink mx-4 text-xs font-label uppercase tracking-widest text-outline">
              ou com e-mail
            </span>
            <div className="flex-grow border-t border-outline-variant/30"></div>
          </div>

          {/* Login Form */}
          <form className="space-y-6">
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-on-surface-variant px-1"
              >
                E-mail
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">
                  mail
                </span>
                <input
                  type="email"
                  id="email"
                  placeholder="nome@exemplo.com"
                  className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-2xl text-on-surface placeholder:text-outline/60 transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center px-1">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-on-surface-variant"
                >
                  Senha
                </label>
                <Link
                  href="#"
                  className="text-sm font-semibold text-secondary hover:underline transition-all"
                >
                  Esqueceu a senha?
                </Link>
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">
                  lock
                </span>
                <input
                  type="password"
                  id="password"
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 bg-surface-container-low border-none focus:ring-2 focus:ring-primary/20 rounded-2xl text-on-surface placeholder:text-outline/60 transition-all outline-none"
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">visibility</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 px-1">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20 cursor-pointer"
                />
              </div>
              <label
                htmlFor="remember"
                className="text-sm text-on-surface-variant cursor-pointer select-none"
              >
                Lembrar-me por 30 dias
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-4 px-6 bg-primary text-white font-headline font-bold text-lg rounded-2xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              Entrar
            </button>
          </form>

          <footer className="mt-12 text-center">
            <p className="text-on-surface-variant">
              Não tem uma conta?{" "}
              <Link href="/signup" className="text-primary font-bold hover:underline transition-all ml-1">
                Criar conta
              </Link>
            </p>
          </footer>

          <div className="mt-16 flex justify-center gap-6 opacity-40">
            <p className="text-xs font-label uppercase tracking-tighter">TripWay</p>
            <p className="text-xs font-label uppercase tracking-tighter">TripWay v2.4</p>
          </div>
        </div>
      </section>
    </main>
  );
}
