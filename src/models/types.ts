// Enum para normalizar el tipo de descuento
export enum DiscountType {
  PERCENTAGE = 'percentage',
  FIXED = 'fixed',
}

// Enum para normalizar las habitaciones aplicables
export enum ApplicableRoom {
  SIMPLE = 'simple',
  DOBLE = 'doble',
  SUITE = 'suite',
  PENTHOUSE = 'penthouse',
}

// Interfaz que refleja EXACTAMENTE la suciedad del sistema legado
export interface RawPromotion {
  promo_id: string;
  name: string;
  discount_type: string;
  discount_value: string;
  applicable_rooms: string;
  valid_from: string;
  valid_until: string;
  min_nights: string;
  max_uses: string;
  current_uses: string;
  is_active: string;
  created_by: string;
  stackable: string;
}

// Interfaz del dominio limpio y estrictamente tipado
export interface CleanPromotion {
  id: string;
  name: string;
  discountType: DiscountType;
  discountValue: number;
  applicableRooms: ApplicableRoom[];
  validFrom: Date;
  validUntil: Date;
  minNights: number;
  maxUses: number; // -1 representa "Sin límite" por convención
  currentUses: number;
  isActive: boolean;
  createdBy: string;
  isStackable: boolean;
}

// Genérico: Resultado de la operación de adaptación.
export type Result<T> = 
  | { success: true; data: T }
  | { success: false; errors: string[] };