import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronLeft, 
  ChevronRight, 
  UtensilsCrossed, 
  Send, 
  Plus, 
  ArrowLeft,
  User,
  MessageSquare,
  Utensils,
  CheckCircle2,
  ChefHat,
  Monitor,
  LogIn,
  LayoutGrid
} from "lucide-react";

import { CATEGORIES, ITEMS, URGENCY_LEVELS, QUANTITY_OPTIONS } from "./constants";
import { 
  Urgency, 
  QuantityScale, 
  ReplenishmentRequest,
  ReplenishmentStatus,
  Category,
  Item
} from "./types";
import { CategoryCard, OptionCard } from "./components/Cards";
import { ProgressBar, OrderSummary } from "./components/Navigation";
import { auth, signIn as firebaseSignIn } from "./services/firebase";
import { onAuthStateChanged, User as FirebaseUser } from "firebase/auth";
import { createReplenishment } from "./services/replenishmentService";
import KitchenDashboard from "./components/KitchenDashboard";
import AdminDashboard from "./components/AdminDashboard";
import { subscribeToCategories, subscribeToMenuItems, seedDatabase } from "./services/menuService";

enum AppState {
  HOME,
  STEPS,
  KITCHEN,
  ADMIN
}

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [appState, setAppState] = useState<AppState>(AppState.HOME);
  const [step, setStep] = useState(1);
  const totalSteps = 6;
  
  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [allItems, setAllItems] = useState<Item[]>([]);
  const [request, setRequest] = useState<ReplenishmentRequest>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    const unsubCats = subscribeToCategories(setAllCategories);
    const unsubItems = subscribeToMenuItems(setAllItems);
    return () => {
      unsubCats();
      unsubItems();
    };
  }, [user]);

  // Seed if needed (only once)
  useEffect(() => {
    if (user && allCategories.length === 0 && loading === false) {
      // Small delay to ensure they really are zero
      const t = setTimeout(() => {
        if (allCategories.length === 0) {
          seedDatabase(CATEGORIES, ITEMS);
        }
      }, 3000);
      return () => clearTimeout(t);
    }
  }, [user, allCategories.length, loading]);

  const resetForm = useCallback(() => {
    setRequest({});
    setStep(1);
    setAppState(AppState.HOME);
  }, []);

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      setAppState(AppState.HOME);
    }
  };

  const handleComplete = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      await createReplenishment(request);
      resetForm();
    } catch (e) {
      alert("Erro ao enviar pedido. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignIn = async () => {
    try {
      await firebaseSignIn();
    } catch (e) {
      alert("Erro ao entrar. Tente novamente.");
    }
  };

  const canContinue = () => {
    switch (step) {
      case 1: return !!request.category;
      case 2: return !!request.item;
      case 3: return !!request.urgency;
      case 4: return !!request.quantityScale;
      case 5: return true; 
      case 6: return !!request.responsible?.trim();
      default: return false;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-warm flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <UtensilsCrossed className="text-brand-primary animate-bounce" size={48} />
          <p className="font-display font-bold text-brand-dark animate-pulse">Carregando Buffet...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-brand-warm flex flex-col items-center justify-center p-6 text-center">
        <motion.div
           initial={{ scale: 0.9, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="max-w-md w-full bg-white p-12 rounded-[2rem] shadow-2xl border border-gray-100"
        >
          <div className="bg-brand-primary/10 p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8">
            <UtensilsCrossed size={48} className="text-brand-primary" />
          </div>
          <h1 className="text-4xl font-display mb-4 tracking-tighter">Bem-vindo ao Buffet Pro</h1>
          <p className="text-gray-500 mb-10 font-medium">Faça login com sua conta Google para acessar o sistema da equipe.</p>
          
          <button
            onClick={handleSignIn}
            className="w-full bg-brand-dark hover:bg-brand-primary text-white font-bold py-6 px-4 rounded-2xl shadow-xl flex items-center justify-center gap-4 transition-all active:scale-95"
          >
            <LogIn size={24} />
            Entrar com Google
          </button>
        </motion.div>
      </div>
    );
  }

  if (appState === AppState.KITCHEN) {
    return <KitchenDashboard onBack={() => setAppState(AppState.HOME)} />;
  }

  if (appState === AppState.ADMIN) {
    return <AdminDashboard onBack={() => setAppState(AppState.HOME)} />;
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <header className="text-center md:text-left">
              <h2 className="text-3xl font-display mb-2">Qual a categoria?</h2>
              <p className="text-gray-500">Selecione o tipo de alimento do buffet</p>
            </header>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-8">
              {allCategories.map((cat) => (
                <CategoryCard
                  key={cat.id}
                  id={cat.id}
                  name={cat.name}
                  iconName={cat.icon}
                  isSelected={request.category?.id === cat.id}
                  onClick={() => setRequest({ ...request, category: cat, item: undefined })}
                />
              ))}
            </div>
            {allCategories.length === 0 && (
              <div className="py-12 text-center text-gray-400">
                 Carregando categorias ou cadastre no Admin...
              </div>
            )}
          </div>
        );
      case 2:
        const filteredItems = allItems.filter(i => i.categoryId === request.category?.id && i.available !== false);
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-3xl font-display mb-2">Qual o item?</h2>
              <p className="text-gray-500">Itens em {request.category?.name}</p>
            </header>
            <div className="space-y-3 pb-8 max-w-md mx-auto md:mx-0">
              {filteredItems.map((item) => (
                <OptionCard
                  key={item.id}
                  label={item.name}
                  isSelected={request.item === item.name}
                  onClick={() => setRequest({ ...request, item: item.name })}
                  iconName="Utensils"
                />
              ))}
              {filteredItems.length === 0 && (
                 <div className="py-8 text-center text-gray-400">
                   Nenhum prato disponível nesta categoria.
                 </div>
              )}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-3xl font-display mb-2">Qual a urgência?</h2>
              <p className="text-gray-500">Informe para que a cozinha priorize</p>
            </header>
            <div className="space-y-4 pb-8 max-w-md mx-auto md:mx-0">
              {URGENCY_LEVELS.map((level) => (
                <OptionCard
                  key={level.value}
                  label={level.label}
                  isSelected={request.urgency === level.value}
                  onClick={() => setRequest({ ...request, urgency: level.value as Urgency })}
                  iconName={level.icon}
                  colorClass={request.urgency === level.value ? `${level.color} text-white border-none` : undefined}
                />
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-3xl font-display mb-2">Quanto precisa?</h2>
              <p className="text-gray-500">Define a quantidade aproximada</p>
            </header>
            <div className="space-y-4 pb-8 max-w-md mx-auto md:mx-0">
              <div className="grid grid-cols-2 gap-3">
                {QUANTITY_OPTIONS.filter(o => o.value !== QuantityScale.CUSTOM).map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setRequest({ ...request, quantityScale: opt.value as QuantityScale, customQuantity: undefined })}
                    className={`py-6 px-4 rounded-xl border-2 font-bold text-center transition-all ${
                      request.quantityScale === opt.value && !request.customQuantity
                        ? "border-brand-primary bg-brand-primary text-white shadow-lg"
                        : "border-gray-100 bg-white hover:border-gray-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              
              <div className="mt-6">
                <label className="block text-sm font-bold text-gray-700 mb-2">Ou digite a quantidade (ex: 2 cubas)</label>
                <div className="relative">
                  <input
                    type="text"
                    value={request.customQuantity || ""}
                    onChange={(e) => setRequest({ 
                      ...request, 
                      customQuantity: e.target.value,
                      quantityScale: e.target.value ? QuantityScale.CUSTOM : undefined
                    })}
                    placeholder="Ex: 2 bandejas, 1 cuba..."
                    className="w-full p-4 pl-12 rounded-xl border-2 border-gray-100 focus:border-brand-secondary focus:ring-0 transition-all outline-none"
                  />
                  <Plus className="absolute left-4 top-4 text-gray-400" size={20} />
                </div>
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-3xl font-display mb-2">Alguma observação?</h2>
              <p className="text-gray-500">Campo opcional para detalhes extras</p>
            </header>
            <div className="pb-8 max-w-md mx-auto md:mx-0">
              <div className="relative">
                <textarea
                  value={request.observation || ""}
                  onChange={(e) => setRequest({ ...request, observation: e.target.value })}
                  placeholder="Ex: Buffet quase vazio, cliente aguardando..."
                  rows={5}
                  className="w-full p-4 pl-12 rounded-xl border-2 border-gray-100 focus:border-brand-secondary focus:ring-0 transition-all outline-none resize-none"
                />
                <MessageSquare className="absolute left-4 top-4 text-gray-400" size={20} />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Buffet quase vazio", "Cliente aguardando", "Reposição rápida", "Sem cebola"].map(tag => (
                  <button
                    key={tag}
                    onClick={() => setRequest({ ...request, observation: tag })}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-xs font-medium text-gray-600 transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <header>
              <h2 className="text-3xl font-display mb-2">Quem está solicitando?</h2>
              <p className="text-gray-500">Nome do funcionário responsável</p>
            </header>
            <div className="pb-8 max-w-md mx-auto md:mx-0">
              <div className="relative">
                <input
                  type="text"
                  value={request.responsible || ""}
                  onChange={(e) => setRequest({ ...request, responsible: e.target.value })}
                  placeholder="Seu nome"
                  autoFocus
                  className="w-full p-6 pl-14 rounded-xl border-2 border-gray-100 focus:border-brand-secondary focus:ring-0 transition-all text-xl font-display outline-none"
                />
                <User className="absolute left-5 top-6 text-brand-secondary" size={28} />
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  if (appState === AppState.HOME) {
    return (
      <div className="min-h-screen flex flex-col bg-brand-warm p-6 md:p-12">
        <header className="fixed top-6 right-6 flex items-center gap-4 z-10">
           <div className="flex flex-col items-end">
             <span className="text-[10px] font-black uppercase text-gray-400">Usuário</span>
             <span className="font-bold text-gray-700 text-xs">{user.displayName || user.email}</span>
           </div>
           <button 
            onClick={() => auth.signOut()}
            className="p-2 bg-white rounded-lg shadow-md text-gray-400 hover:text-red-500 transition-colors"
           >
             <LogIn size={20} className="rotate-180" />
           </button>
        </header>

        <main className="flex-grow flex flex-col items-center justify-center max-w-6xl mx-auto w-full text-center md:text-left md:flex-row gap-12">
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex p-4 bg-brand-primary rounded-3xl text-white shadow-2xl"
            >
              <UtensilsCrossed size={48} />
            </motion.div>
            
            <div className="space-y-4">
              <h1 className="text-6xl lg:text-9xl font-display leading-[0.85] tracking-tighter">
                Buffet<br /><span className="text-brand-primary">Pro.</span>
              </h1>
              <p className="text-xl text-gray-600 font-medium max-w-md mt-6">
                Sistema profissional para gestão de buffet e comunicação instantânea entre salão e cozinha.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setAppState(AppState.STEPS)}
                className="bg-brand-dark text-white text-xl font-bold py-6 px-8 rounded-3xl shadow-2xl flex flex-col items-center justify-center gap-3 hover:bg-brand-primary transition-all group border-4 border-transparent hover:border-white/20"
              >
                <div className="bg-white/10 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                  <Plus className="text-white" size={24} />
                </div>
                Solicitar
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setAppState(AppState.KITCHEN)}
                className="bg-white text-brand-dark font-bold py-6 px-8 rounded-3xl shadow-xl flex flex-col items-center justify-center gap-3 hover:bg-gray-50 transition-all border-4 border-gray-100 group"
              >
                <div className="bg-brand-primary/10 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                  <Monitor size={24} className="text-brand-primary" />
                </div>
                Cozinha
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setAppState(AppState.ADMIN)}
                className="bg-white text-brand-dark font-bold py-6 px-8 rounded-3xl shadow-xl flex flex-col items-center justify-center gap-3 hover:bg-gray-50 transition-all border-4 border-gray-100 group"
              >
                <div className="bg-orange-100 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                  <LayoutGrid size={24} className="text-orange-600" />
                </div>
                Cardápio
              </motion.button>
            </div>
          </div>

          <div className="flex-1 relative hidden md:block">
            <div className="aspect-square bg-gradient-to-br from-brand-primary to-brand-secondary rounded-[40px] shadow-2xl overflow-hidden relative">
               <div className="absolute inset-0 bg-brand-dark/20 mix-blend-overlay"></div>
               <div className="absolute inset-0 flex items-center justify-center p-12">
                <ChefHat className="text-white relative z-10" size={240} strokeWidth={1} />
              </div>
              
              {/* Decorative Stats */}
              <div className="absolute top-8 right-8 bg-white/20 backdrop-blur-md p-4 rounded-2xl border border-white/30 text-white">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-70">Status</p>
                <p className="text-2xl font-display">Real-time</p>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 flex items-center gap-4">
              <div className="bg-green-100 p-4 rounded-2xl text-green-600">
                <CheckCircle2 size={40} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Kitchen Ready</p>
                <p className="font-bold text-gray-800 text-xl">Cloud Connected</p>
              </div>
            </div>
          </div>
        </main>

        <footer className="mt-12 text-center text-gray-400 text-sm py-4 border-t border-gray-200">
          © 2026 Reposição de Buffet Pro • Gestão Profissional e Instantânea.
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-warm pb-24">
      {/* Header for Steps */}
      <nav className="bg-white sticky top-0 z-30 p-4 border-b border-gray-100 flex items-center shadow-md">
        <button 
          onClick={handleBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex-grow text-center">
          <span className="font-display font-bold text-brand-dark uppercase tracking-tight">Solicitação de Reposição</span>
        </div>
        <div className="w-10"></div> {/* Spacer */}
      </nav>

      <div className="max-w-4xl mx-auto p-6 md:p-12">
        <ProgressBar currentStep={step} totalSteps={totalSteps} />
        
        <div className="flex items-center gap-2 mb-8">
           <div className="bg-brand-dark text-white text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full">
            Etapa {step} de {totalSteps}
          </div>
        </div>

        <section className="min-h-[50vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Footer Navigation */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-xl border-t border-gray-100 flex items-center justify-between gap-4 z-40 md:relative md:bg-transparent md:border-none md:p-0 md:mt-12">
          <button
            type="button"
            onClick={handleBack}
            className="flex-1 md:flex-none md:w-32 py-5 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 border-2 border-gray-100 bg-white hover:bg-gray-50 transition-all text-gray-500 shadow-sm"
          >
            <ChevronLeft size={20} />
            Voltar
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canContinue() || isSubmitting}
            className={`flex-[2] md:flex-none md:w-64 py-5 px-6 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl ${
              canContinue() && !isSubmitting
                ? "bg-brand-primary text-white hover:bg-brand-dark cursor-pointer"
                : "bg-gray-200 text-gray-400 cursor-not-allowed"
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Enviando...
              </div>
            ) : (
              <>
                {step === totalSteps ? "Enviar Pedido" : "Continuar"}
                {step === totalSteps ? <Send size={20} /> : <ChevronRight size={20} />}
              </>
            )}
          </button>
        </div>
      </div>

      <OrderSummary 
        request={request} 
        onEdit={(s) => setStep(s)} 
      />
    </div>
  );
}
