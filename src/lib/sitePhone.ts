export const SITE_PHONE = "+1 206 769 0571";
export const SITE_PHONE_NUMBER = "+12067690571";
export const SITE_PHONE_HREF = `tel:${SITE_PHONE_NUMBER}`;

export function normalizeSitePhone(value: string): string {
  return value.replace(
    /(?<!\d)(?:(tel:)|(Phone\s*\/\s*WhatsApp\s*:\s*))?(?:(?:\(\s*\+?86\s*\)|\+?86)[\s.-]*)?133[\s.-]*0248[\s.-]*0516(?!\d)/gi,
    (_match, telPrefix?: string, phoneLabel?: string) => {
      if (telPrefix) return SITE_PHONE_HREF;
      return phoneLabel ? `Phone: ${SITE_PHONE}` : SITE_PHONE;
    }
  );
}
