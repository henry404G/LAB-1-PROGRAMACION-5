import { RawPromotion, CleanPromotion, Result, DiscountType, ApplicableRoom } from '../models/promotion.types';
import { isValidEmail } from '../utils/validators';

export function adaptPromotion(raw: RawPromotion): Result<CleanPromotion> {
  const errors: string[] = [];

  // 1. Parseo seguro de tipos (Transformación)
  const discountValue = Number(raw.discount_value);
  const minNights = Number(raw.min_nights);
  const maxUses = Number(raw.max_uses);
  const currentUses = Number(raw.current_uses);

  const validFrom = new Date(raw.valid_from);
  const validUntil = new Date(raw.valid_until);

  const isActive = raw.is_active.toLowerCase().trim() === 'true';
  const isStackable = raw.stackable.toLowerCase().trim() === 'true';

  // 2. Normalización de Enums y Arrays
  let discountType: DiscountType | null = null;
  const rawType = raw.discount_type.toLowerCase().trim();
  if (rawType === DiscountType.PERCENTAGE) discountType = DiscountType.PERCENTAGE;
  if (rawType === DiscountType.FIXED) discountType = DiscountType.FIXED;

  let applicableRooms: ApplicableRoom[] = [];
  if (raw.applicable_rooms.trim() !== '') {
    const roomsArr = raw.applicable_rooms.toLowerCase().split(',').map(r => r.trim());
    for (const room of roomsArr) {
      if (Object.values(ApplicableRoom).includes(room as ApplicableRoom)) {
        applicableRooms.push(room as ApplicableRoom);
      } else {
        errors.push(`Habitación desconocida: '${room}'`);
      }
    }
  }

  // 3. Validaciones de Negocio
  if (isNaN(discountValue)) errors.push('discount_value no es un número válido.');
  if (discountValue <= 0) errors.push('discount_value debe ser mayor a cero.');
  
  if (discountType === DiscountType.PERCENTAGE && discountValue > 100) {
    errors.push('Un descuento de porcentaje no puede ser mayor a 100.');
  }

  if (!discountType) errors.push('discount_type no es un valor reconocido.');
  
  if (applicableRooms.length === 0 && raw.applicable_rooms.trim() !== '') {
    // Error ya capturado en el bucle de arriba
  } else if (raw.applicable_rooms.trim() === '') {
    errors.push('applicable_rooms no puede estar vacío.');
  }

  if (raw.name.trim() === '') errors.push('name no puede estar vacío.');
  if (!isValidEmail(raw.created_by)) errors.push('created_by no tiene formato de email válido.');
  
  if (isNaN(minNights) || minNights <= 0) errors.push('min_nights debe ser un número mayor a cero.');
  if (isNaN(maxUses)) errors.push('max_uses no es un número válido.');
  if (isNaN(currentUses)) errors.push('current_uses no es un número válido.');

  if (validFrom.toString() === 'Invalid Date') errors.push('valid_from no es una fecha válida.');
  if (validUntil.toString() === 'Invalid Date') errors.push('valid_until no es una fecha válida.');

  if (validFrom.toString() !== 'Invalid Date' && validUntil.toString() !== 'Invalid Date') {
    if (validUntil < validFrom) {
      errors.push('valid_until no puede ser anterior a valid_from.');
    }
  }

  // Decisión de diseño: -1 en max_uses significa "Sin límite".
  if (!isNaN(maxUses) && !isNaN(currentUses) && maxUses !== -1) {
    if (currentUses > maxUses) {
      errors.push('current_uses no puede ser mayor a max_uses.');
    }
  }

  // Retorno de error
  if (errors.length > 0) {
    return { success: false, errors };
  }

  // Retorno del objeto limpio
  return {
    success: true,
    data: {
      id: raw.promo_id,
      name: raw.name.trim(),
      discountType: discountType!,
      discountValue,
      applicableRooms,
      validFrom,
      validUntil,
      minNights,
      maxUses,
      currentUses,
      isActive,
      createdBy: raw.created_by,
      isStackable,
    }
  };
}