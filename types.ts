import { Category, Item, Urgency, QuantityScale } from "./types";

export const CATEGORIES: Category[] = [
  { id: "arroz", name: "Arroz", icon: "Rice" },
  { id: "feijao", name: "Feijão", icon: "Soup" },
  { id: "carnes", name: "Carnes", icon: "Beef" },
  { id: "massas", name: "Massas", icon: "Utensils" },
  { id: "saladas", name: "Saladas", icon: "Leaf" },
  { id: "guarnicoes", name: "Guarnições", icon: "Salad" },
  { id: "sobremesas", name: "Sobremesas", icon: "Cake" },
  { id: "bebidas", name: "Bebidas", icon: "Beer" },
];

export const ITEMS: any[] = [
  // Arroz
  { id: "arroz-branco", categoryId: "arroz", name: "Arroz Branco", available: true },
  { id: "arroz-integral", categoryId: "arroz", name: "Arroz Integral", available: true },
  { id: "arroz-grega", categoryId: "arroz", name: "Arroz à Grega", available: true },
  
  // Feijão
  { id: "feijao-carioca", categoryId: "feijao", name: "Feijão Carioca", available: true },
  { id: "feijao-preto", categoryId: "feijao", name: "Feijão Preto", available: true },
  { id: "tutu", categoryId: "feijao", name: "Tutu de Feijão", available: true },

  // Carnes
  { id: "frango-grelhado", categoryId: "carnes", name: "Frango Grelhado", available: true },
  { id: "bisteca", categoryId: "carnes", name: "Bisteca", available: true },
  { id: "carne-assada", categoryId: "carnes", name: "Carne Assada", available: true },
  { id: "linguica", categoryId: "carnes", name: "Linguiça", available: true },
  { id: "cupim", categoryId: "carnes", name: "Cupim Assado", available: true },

  // Massas
  { id: "macarrao-alho-oleo", categoryId: "massas", name: "Macarrão Alho e Óleo", available: true },
  { id: "lasanha", categoryId: "massas", name: "Lasanha", available: true },
  { id: "espaguete", categoryId: "massas", name: "Espaguete", available: true },
  { id: "nhoque", categoryId: "massas", name: "Nhoque ao Sugo", available: true },

  // Saladas
  { id: "alface", categoryId: "saladas", name: "Alface", available: true },
  { id: "tomate", categoryId: "saladas", name: "Tomate", available: true },
  { id: "vinagrete", categoryId: "saladas", name: "Vinagrete", available: true },
  { id: "maionese", categoryId: "saladas", name: "Maionese", available: true },

  // Guarnições
  { id: "batata-frita", categoryId: "guarnicoes", name: "Batata Frita", available: true },
  { id: "farofa", categoryId: "guarnicoes", name: "Farofa", available: true },
  { id: "pure-batata", categoryId: "guarnicoes", name: "Purê de Batata", available: true },
  { id: "ovo-frito", categoryId: "guarnicoes", name: "Ovo Frito", available: true },

  // Sobremesas
  { id: "pudim", categoryId: "sobremesas", name: "Pudim", available: true },
  { id: "frutas", categoryId: "sobremesas", name: "Frutas da Estação", available: true },
  { id: "mousse", categoryId: "sobremesas", name: "Mousse de Chocolate", available: true },

  // Bebidas
  { id: "suco-laranja", categoryId: "bebidas", name: "Suco de Laranja", available: true },
  { id: "refrigerante", categoryId: "bebidas", name: "Refrigerante", available: true },
  { id: "agua", categoryId: "bebidas", name: "Água Mineral", available: true },
];

export const URGENCY_LEVELS = [
  { value: Urgency.URGENT, label: "Urgente", color: "bg-red-600", borderColor: "border-red-600", icon: "AlertTriangle" },
  { value: Urgency.MEDIUM, label: "Médio", color: "bg-orange-500", borderColor: "border-orange-500", icon: "Clock" },
  { value: Urgency.LOW, label: "Baixo", color: "bg-green-600", borderColor: "border-green-600", icon: "CheckCircle" },
];

export const QUANTITY_OPTIONS = [
  { value: QuantityScale.SMALL, label: "Pouco" },
  { value: QuantityScale.MEDIUM, label: "Médio" },
  { value: QuantityScale.LARGE, label: "Muito" },
  { value: QuantityScale.CUSTOM, label: "Personalizado" },
];
