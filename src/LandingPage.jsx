import React from 'react';
import { 
  ArrowRight, 
  CreditCard, 
  TrendingUp, 
  PieChart, 
  ShieldCheck, 
  LayoutDashboard,
  Menu,
  X
} from "lucide-react";

export default function LandingPage() {
  // Estado para menu mobile (opcional, mas boa prática em React puro)
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* NAVBAR */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Flui</span>
          </div>
          
          {/* Menu Desktop */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition">Recursos</a>
            <a href="#investments" className="hover:text-indigo-600 transition">Investimentos</a>
            <a href="#cards" className="hover:text-indigo-600 transition">Cartões</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href="/login" className="text-sm font-medium text-slate-600 hover:text-indigo-600">
              Entrar
            </a>
            <a 
              href="/register" 
              className="px-5 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/20"
            >
              Começar Grátis
            </a>
          </div>

          {/* Menu Mobile Button */}
          <button 
            className="md:hidden text-slate-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-200 p-4 flex flex-col gap-4 shadow-lg">
            <a href="#features" className="text-slate-600 font-medium">Recursos</a>
            <a href="#investments" className="text-slate-600 font-medium">Investimentos</a>
            <a href="/login" className="text-slate-600 font-medium">Entrar</a>
            <a href="/register" className="bg-indigo-600 text-white py-2 px-4 rounded-lg text-center font-medium">Começar Grátis</a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wide mb-8">
            <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse"></span>
            Finanças sob controle
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
            O seu dinheiro, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              fluindo para o futuro.
            </span>
          </h1>

          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10">
            Gerencie receitas, despesas, cartões de crédito e investimentos em um único lugar. 
            Simples, visual e inteligente.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="/register" 
              className="flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition shadow-xl shadow-indigo-600/25 w-full sm:w-auto justify-center"
            >
              Criar minha conta <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="#demo" 
              className="flex items-center gap-2 px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-bold text-lg hover:bg-slate-50 transition w-full sm:w-auto justify-center"
            >
              Ver demonstração
            </a>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="mt-20 relative mx-auto max-w-5xl">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur-lg opacity-30"></div>
            
            <div className="relative rounded-xl border border-slate-200 bg-white shadow-2xl overflow-hidden">
              <div className="h-8 bg-slate-50 border-b border-slate-200 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              
              {/* Substitua pelo caminho da sua imagem na pasta public */}
              <img 
                src="/dashboard-print.png" 
                alt="Dashboard Flui" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Por que usar o Flui?</h2>
            <p className="text-slate-500 mt-2">Funcionalidades pensadas para a sua liberdade financeira.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="col-span-1 md:col-span-2 bg-slate-50 rounded-2xl p-8 border border-slate-100 hover:border-indigo-200 transition group overflow-hidden relative">
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm flex items-center justify-center mb-6 text-indigo-600">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Gestão Inteligente de Cartões</h3>
                <p className="text-slate-500 max-w-md">
                  Controle múltiplos cartões de crédito, visualize limites e faturas em um visual intuitivo.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-900 text-white rounded-2xl p-8 flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10">
                <TrendingUp className="w-10 h-10 mb-6 text-indigo-400" />
                <h3 className="text-xl font-bold mb-2">Carteira de Investimentos</h3>
                <p className="text-slate-400 text-sm">
                  Acompanhe seus ativos e monitore seu patrimônio crescendo em tempo real.
                </p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600 blur-[60px] opacity-20"></div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm hover:shadow-md transition">
              <PieChart className="w-10 h-10 mb-6 text-indigo-600" />
              <h3 className="text-xl font-bold text-slate-900 mb-2">Relatórios Detalhados</h3>
              <p className="text-slate-500 text-sm">
                Entenda para onde vai seu dinheiro com gráficos de categorias.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="col-span-1 md:col-span-2 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-100 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                   <ShieldCheck className="w-6 h-6 text-indigo-700" />
                   <h3 className="text-xl font-bold text-indigo-900">Segurança de Dados</h3>
                </div>
                <p className="text-indigo-700/80 max-w-xl">
                  Seus dados são criptografados e armazenados com segurança.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 py-8 text-center text-slate-600 text-sm border-t border-slate-900">
         <p>&copy; 2026 Flui SaaS. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}