import React from "react";
import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
import { type LucideIcon } from "lucide-react";

interface CategoryCardProps {
  id: string;
  name: string;
  iconName: string;
  isSelected: boolean;
  onClick: () => void;
  key?: React.Key;
}

export function CategoryCard({ name, iconName, isSelected, onClick }: CategoryCardProps) {
  // @ts-ignore
  const Icon = LucideIcons[iconName] as LucideIcon;

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type="button"
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300 ${
        isSelected
          ? "border-brand-primary bg-brand-primary/5 shadow-md"
          : "border-gray-100 bg-white hover:border-brand-secondary/30 shadow-sm"
      }`}
    >
      <div className={`p-4 rounded-full mb-3 ${isSelected ? "bg-brand-primary text-white" : "bg-brand-warm text-brand-secondary"}`}>
        {Icon && <Icon size={32} />}
      </div>
      <span className={`text-lg font-semibold ${isSelected ? "text-brand-primary" : "text-gray-700"}`}>
        {name}
      </span>
      
      {isSelected && (
        <motion.div
          layoutId="selection-check"
          className="absolute top-2 right-2 text-brand-primary"
        >
          <LucideIcons.CheckCircle size={20} fill="currentColor" className="text-brand-primary" />
        </motion.div>
      )}
    </motion.button>
  );
}

interface OptionCardProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
  colorClass?: string;
  iconName?: string;
  key?: React.Key;
}

export function OptionCard({ label, isSelected, onClick, colorClass, iconName }: OptionCardProps) {
  // @ts-ignore
  const Icon = iconName ? (LucideIcons[iconName] as LucideIcon) : null;

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={`flex items-center p-5 rounded-xl border-2 transition-all duration-300 w-full text-left ${
        isSelected
          ? `${colorClass || "border-brand-primary bg-brand-primary/5"} shadow-md`
          : "border-gray-100 bg-white hover:border-gray-200 shadow-sm"
      }`}
    >
      {Icon && (
        <div className={`p-2 rounded-lg mr-4 ${isSelected ? "bg-white/20" : "bg-gray-50 text-gray-400"}`}>
          <Icon size={20} />
        </div>
      )}
      <span className={`text-lg font-medium flex-grow ${isSelected ? "font-bold" : "text-gray-700"}`}>
        {label}
      </span>
      {isSelected && (
        <LucideIcons.CheckCircle size={22} className={colorClass ? "text-white" : "text-brand-primary"} />
      )}
    </motion.button>
  );
}
