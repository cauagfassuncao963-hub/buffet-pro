export interface Category {
  id: string;
  name: string;
  icon: string;
  order?: number;
}

export interface Item {
  id: string;
  categoryId: string;
  name: string;
  description?: string;
  available: boolean;
  imageUrl?: string;
  defaultPriority?: Urgency;
}

export enum Urgency {
  URGENT = "URGENTE",
  MEDIUM = "MÉDIO",
  LOW = "BAIXO",
}

export enum QuantityScale {
  SMALL = "POUCO",
  MEDIUM = "MÉDIO",
  LARGE = "MUITO",
  CUSTOM = "PERSONALIZADO",
}

export enum ReplenishmentStatus {
  PENDING = "PENDING",
  PREPARING = "PREPARING",
  DELIVERED = "DELIVERED",
}

export interface ReplenishmentRequest {
  id?: string;
  category?: Category;
  item?: string;
  urgency?: Urgency;
  quantityScale?: QuantityScale;
  customQuantity?: string;
  observation?: string;
  responsible?: string;
  status?: ReplenishmentStatus;
  createdAt?: any;
  updatedAt?: any;
}
