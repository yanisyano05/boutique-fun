/**
 * Formatage monétaire à partir d'unités mineures (centimes), comme le reste du
 * projet : `8900` → `89,00 €`.
 */
export function formatMoney(
  amount: number,
  currency = 'EUR',
  locale = 'fr-FR',
): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(
    amount / 100,
  );
}
