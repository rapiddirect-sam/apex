export const SITE_PHONES = [
  { display: "+1 206 769 0571", number: "+12067690571" },
  { display: "+86 13302480516", number: "+8613302480516" },
] as const;

export const SITE_PHONE_TEXT = SITE_PHONES.map(({ display }) => display).join(" or ");

const US_PHONE_PATTERN = /(?<!\d)\+1[\s.-]*206[\s.-]*769[\s.-]*0571(?!\d)/;
const CN_PHONE_PATTERN = /(?<!\d)(?:(?:\(\s*\+?86\s*\)|\+?86)[\s.-]*)?133[\s.-]*0248[\s.-]*0516(?!\d)/;

export function normalizeSitePhoneText(value: string): string {
  if (US_PHONE_PATTERN.test(value)) {
    return CN_PHONE_PATTERN.test(value) ? value : value.replace(US_PHONE_PATTERN, SITE_PHONE_TEXT);
  }
  return value.replace(CN_PHONE_PATTERN, SITE_PHONE_TEXT);
}
