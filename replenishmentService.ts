import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { ReplenishmentRequest } from "../types";

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden mb-6">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="h-full bg-brand-primary"
      />
    </div>
  );
}

interface SummaryProps {
  request: ReplenishmentRequest;
  onEdit: (step: number) => void;
}

export function OrderSummary({ request, onEdit }: SummaryProps) {
  const { category, item, urgency, quantityScale, customQuantity } = request;

  if (!category && !item && !urgency) return null;

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-20 left-0 right-0 p-4 z-50 pointer-events-none"
    >
      <div className="max-w-md mx-auto bg-brand-dark text-white rounded-2xl shadow-2xl p-4 pointer-events-auto border border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex-grow overflow-hidden">
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Resumo do Pedido</p>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
              {category && (
                <span className="bg-white/10 px-2 py-0.5 rounded text-xs whitespace-nowrap">
                  {category.name}
                </span>
              )}
              {item && (
                <ChevronRight size={12} className="text-gray-500 shrink-0" />
              )}
              {item && (
                <span className="bg-white/10 px-2 py-0.5 rounded text-xs whitespace-nowrap">
                  {item}
                </span>
              )}
              {urgency && (
                 <span className={`px-2 py-0.5 rounded text-[10px] font-bold whitespace-nowrap ${
                  urgency === 'URGENTE' ? 'bg-red-500' : urgency === 'MÉDIO' ? 'bg-orange-500' : 'bg-green-500'
                }`}>
                  {urgency}
                </span>
              )}
            </div>
          </div>
          <button 
            onClick={() => onEdit(1)}
            className="ml-4 px-4 py-2 bg-brand-secondary rounded-lg text-sm font-bold hover:bg-brand-secondary/90 transition-colors"
          >
            Editar
          </button>
        </div>
      </div>
    </motion.div>
  );
}
