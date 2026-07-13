import { RawPromotion, CleanPromotion } from '../models/types';
import { adaptPromotion } from '../adapters/adapter';

export function processPipeline(rawData: RawPromotion[]): void {
  const validPromotions: CleanPromotion[] = [];
  const invalidRecords: { id: string; errors: string[] }[] = [];

  for (const raw of rawData) {
    const result = adaptPromotion(raw);
    
    if (result.success) {
      validPromotions.push(result.data);
    } else {
      invalidRecords.push({
        id: raw.promo_id,
        errors: result.errors
      });
    }
  }

  // Impresión de reporte en consola
  console.log('\n=== REPORTE DE PROCESAMIENTO DE PROMOCIONES ===\n');
  
  console.log(`✅ PROMOCIONES VÁLIDAS (${validPromotions.length}):`);
  validPromotions.forEach(p => {
    console.log(` - [${p.id}] ${p.name} (${p.discountType}: ${p.discountValue})`);
  });

  console.log(`\n❌ PROMOCIONES CON ERRORES (${invalidRecords.length}):`);
  invalidRecords.forEach(record => {
    console.log(` - [${record.id}]:`);
    record.errors.forEach(err => console.log(`    • ${err}`));
  });
  console.log('\n=================================================\n');
}