import { RawPromotion } from '../models/types';

export const rawExternalData: RawPromotion[] = [
  { promo_id: 'PROMO-001', name: 'Verano 2025', discount_type: 'percentage', discount_value: '15', applicable_rooms: 'simple,doble,suite', valid_from: '2025-06-01', valid_until: '2025-08-31', min_nights: '3', max_uses: '100', current_uses: '45', is_active: 'true', created_by: 'admin@hotel.com', stackable: 'false' },
  { promo_id: 'PROMO-002', name: '', discount_type: 'FIXED', discount_value: 'descuento_malo', applicable_rooms: 'suite', valid_from: '2025-09-15', valid_until: '2025-09-10', min_nights: '0', max_uses: '50', current_uses: '60', is_active: 'true', created_by: 'no-es-email', stackable: 'true' },
  { promo_id: 'PROMO-003', name: 'Black Friday', discount_type: 'percentage', discount_value: '110', applicable_rooms: '', valid_from: '2025-11-28', valid_until: '2025-11-30', min_nights: '1', max_uses: '200', current_uses: '0', is_active: 'false', created_by: 'marketing@hotel.com', stackable: 'true' },
  { promo_id: 'PROMO-004', name: 'Luna de Miel', discount_type: 'percentage', discount_value: '20', applicable_rooms: 'suite,penthouse', valid_from: '2025-01-01', valid_until: '2025-12-31', min_nights: '2', max_uses: '-1', current_uses: '0', is_active: 'true', created_by: 'admin@hotel.com', stackable: 'false' }
];