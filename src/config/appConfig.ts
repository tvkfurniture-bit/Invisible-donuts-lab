import { PublicSettings } from '../types';

function getStaticEnv(getter: () => string | undefined): string {
  try {
    return String(getter() || '').trim();
  } catch {
    return '';
  }
}

export const GAS_WEBAPP_URL = getStaticEnv(() => import.meta.env.VITE_GAS_WEBAPP_URL);

export function isBackendConfigured(): boolean {
  return (
    Boolean(GAS_WEBAPP_URL) &&
    GAS_WEBAPP_URL.startsWith('https://script.google.com/') &&
    !GAS_WEBAPP_URL.includes('REPLACE_WITH_YOUR_DEPLOYMENT_ID')
  );
}

export const BRAND_CONFIG = {
  name: 'Invisible Donuts Lab',
  shortName: 'IDL',
  location: 'Boalia, Garia, Kolkata, West Bengal',
  facilityModel: 'Zoned Kitchen (Fresh Yeast Mini Donuts & B2B Supply)',
  shift1Label: 'Morning B2B Wholesale Donut Drops (6:30 AM – 9:30 AM)',
  middayQaLabel: 'Sanitation & Filtered Sweet Oil QA Gate',
  shift2Label: 'Afternoon/Evening B2C 6-Pc Donut Packs (2:00 PM – 8:00 PM)',
  ofs01CapacityPerHour: 180,
  capitalCapInr: 40000,
  b2bMinDailyQty: 12, // 12-piece mixed starter crate for tea stalls & canteens
  b2bDefaultCutoffHourIst: 20, // 8:00 PM IST
  auditedUnitEconomics: {
    meduVadaCogsInr: 6.38,
    meduVadaWholesaleDefaultInr: 14.5, // Default single-piece B2B wholesale rate (₹20 MRP)
    meduVadaBatterGramsPerPc: 40,
    meduVadaWetBatterKgPerKgDal: 1.74,
    miniDonutUnitCogsInr: 3.91,
    box12PackagingInr: 21.0,
    box12TotalCogsInr: 68.16,
    box12DirectRetailInr: 189.0,
    aggregatorDefaultCommissionPct: 28,
    localDeliveryFeeInr: 35,
    freeDeliveryThresholdInr: 350,
  },
} as const;

export const DEFAULT_PUBLIC_SETTINGS: PublicSettings = {
  business_name: BRAND_CONFIG.name,
  facility_address: BRAND_CONFIG.location,
  upi_vpa: '',
  whatsapp_number: getStaticEnv(() => import.meta.env.VITE_BUSINESS_WHATSAPP) || '919875450661',
  zomato_url: getStaticEnv(() => import.meta.env.VITE_ZOMATO_URL),
  swiggy_url: getStaticEnv(() => import.meta.env.VITE_SWIGGY_URL),
  gbp_url: getStaticEnv(() => import.meta.env.VITE_GBP_URL),
  local_delivery_fee_inr: BRAND_CONFIG.auditedUnitEconomics.localDeliveryFeeInr,
  free_delivery_threshold_inr: BRAND_CONFIG.auditedUnitEconomics.freeDeliveryThresholdInr,
  viral_offer_text: 'Pool ₹350+ with friends for FREE Garia delivery & share your invite link!',
  b2b_cutoff_hour_ist: BRAND_CONFIG.b2bDefaultCutoffHourIst,
  b2b_default_unit_price_inr: BRAND_CONFIG.auditedUnitEconomics.meduVadaWholesaleDefaultInr,
};

export const CONFIGURABLE_SOCIAL_LINKS = [
  { key: 'instagram', label: 'Instagram', url: 'https://instagram.com/' },
  { key: 'facebook', label: 'Facebook', url: 'https://facebook.com/' },
  { key: 'whatsapp', label: 'WhatsApp', url: '' },
  { key: 'gbp', label: 'Google Business Profile', url: '' },
];

export const PRELAUNCH_STAGE_LABELS: Array<{ key: string; title: string; detail: string }> = [
  { key: 'stage0_b2b_pitch_3_vendors', title: 'Day 1: Kitchen Clean & 5-Zone Prep', detail: 'Sanitize Dough/Proofing, Frying, Glaze/Pack & Dispatch zones.' },
  { key: 'stage1_2bhk_5zone_clean', title: 'Day 2: 12" Exhaust & Pest Mesh', detail: 'Mount kitchen window exhaust fan & install velcro insect mesh on all vents.' },
  { key: 'stage2_16a_socket_exhaust', title: 'Day 3: FSSAI Basic & Safety Kit', detail: 'Apply FoSCoS Basic Reg (₹100/yr) & mount 2kg ABC dry powder extinguisher.' },
  { key: 'stage3_wholesale_procurement', title: 'Day 4: Kneader & Stock (~₹22.2k)', detail: 'Procure Stand Dough Kneader, probe thermometer, cutters, 6-pc boxes & Posta stock.' },
  { key: 'stage4_fssai_basic_reg', title: 'Day 5: Scratch Batch & Cost Lock', detail: 'Knead 1 batch, fry at 175–180°C, count exact yield & save Per-SKU Cost in Admin.' },
  { key: 'stage5_ofs01_boil_test', title: 'Day 6: Shoot & Link Real Photos', detail: 'Photograph all glazed 6-pc packs & link via ./images/ or Drive in SKU Manager.' },
  { key: 'stage6_batter_90min_changeover', title: 'Day 7: Sync Google Business Profile', detail: 'Add website URL, 2:00–8:00 PM hours & 6-pc menu on your live GBP listing.' },
  { key: 'stage7_shift1_b2b_pilot', title: 'Launch: Direct & Free-Delivery Drop', detail: 'Broadcast ₹350+ Free Garia Delivery group-buy offer on WhatsApp & GBP.' },
  { key: 'stage8_shift2_gbp_launch', title: 'Scale: B2B Counter Supply', detail: 'Supply stamped single-piece pouches to tea stalls, railway counters & canteens.' },
];

export function getIstDateString(offsetDays = 0): string {
  const now = new Date();
  const shifted = new Date(now.getTime() + offsetDays * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(shifted);
}

export function roundCurrency(value: number): number {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

export function formatInr(amount: number, showDecimals = true): string {
  const num = Number(amount || 0);
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(num);
}

export function calculateBatterRequirements(totalVadas: number) {
  const pcs = Math.max(0, Math.floor(Number(totalVadas) || 0));
  const rawBatterKg = roundCurrency(
    (pcs * BRAND_CONFIG.auditedUnitEconomics.meduVadaBatterGramsPerPc) / 1000
  );
  const dryUradDalKg = roundCurrency(
    rawBatterKg / BRAND_CONFIG.auditedUnitEconomics.meduVadaWetBatterKgPerKgDal
  );
  const ofsHours = roundCurrency(pcs / BRAND_CONFIG.ofs01CapacityPerHour);
  const cogsInr = roundCurrency(pcs * BRAND_CONFIG.auditedUnitEconomics.meduVadaCogsInr);
  return { pcs, rawBatterKg, dryUradDalKg, ofsHours, cogsInr };
}

export function calculateB2BVendorEconomics(
  dailyQty: number,
  wholesalePriceInr = 14.5,
  vendorRetailPricePerPcInr = 20.0
) {
  const qty = Math.max(0, Math.floor(Number(dailyQty) || 0));
  const dailyWholesaleCost = roundCurrency(qty * wholesalePriceInr);
  const dailyVendorRevenue = roundCurrency(qty * vendorRetailPricePerPcInr);
  const dailyVendorGrossProfit = roundCurrency(dailyVendorRevenue - dailyWholesaleCost);
  const monthlyVendorGrossProfit = roundCurrency(dailyVendorGrossProfit * 26);
  const vendorMarginPct =
    dailyVendorRevenue > 0 ? roundCurrency((dailyVendorGrossProfit / dailyVendorRevenue) * 100) : 0;

  return {
    qty,
    dailyWholesaleCost,
    dailyVendorRevenue,
    dailyVendorGrossProfit,
    monthlyVendorGrossProfit,
    vendorMarginPct,
  };
}

export function calculateB2CChannelEconomics(
  grossPriceInr: number,
  discountInr: number,
  commissionPct: number,
  gstInr: number,
  cogsInr: number
) {
  const gross = Math.max(0, Number(grossPriceInr) || 0);
  const discount = Math.max(0, Math.min(gross, Number(discountInr) || 0));
  const netOrderValue = roundCurrency(gross - discount);
  const commissionInr = roundCurrency((netOrderValue * Math.max(0, Number(commissionPct) || 0)) / 100);
  const gst = Math.max(0, Number(gstInr) || 0);
  const netCashRealized = roundCurrency(Math.max(0, netOrderValue - commissionInr - gst));
  const netContribution = roundCurrency(netCashRealized - Math.max(0, Number(cogsInr) || 0));
  const marginPct = gross > 0 ? roundCurrency((netContribution / gross) * 100) : 0;

  return {
    gross,
    discount,
    netOrderValue,
    commissionInr,
    gst,
    netCashRealized,
    netContribution,
    marginPct,
  };
}

export function calculateDirectDeliveryFee(
  subtotalInr: number,
  fulfillmentType: 'PICKUP_GARIA' | 'LOCAL_DELIVERY',
  configuredFeeInr = 35,
  freeThresholdInr = 350
) {
  const subtotal = Math.max(0, Number(subtotalInr) || 0);
  if (fulfillmentType === 'PICKUP_GARIA') {
    return {
      deliveryFeeInr: 0,
      freeThresholdDeficit: 0,
      isFreeDelivery: true,
      freeThresholdInr,
    };
  }

  const isFreeDelivery = subtotal >= freeThresholdInr;
  const deliveryFeeInr = isFreeDelivery ? 0 : Math.max(0, Number(configuredFeeInr) || 0);
  const freeThresholdDeficit = isFreeDelivery ? 0 : roundCurrency(freeThresholdInr - subtotal);

  return {
    deliveryFeeInr,
    freeThresholdDeficit,
    isFreeDelivery,
    freeThresholdInr,
  };
}

export function buildWhatsAppUrl(phoneWithCode: string, message: string): string {
  const digits = String(phoneWithCode || '').replace(/\D/g, '');
  const cleanPhone = digits.length === 10 ? '91' + digits : digits;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildViralInviteUrl(
  referralCode: string,
  targetPath = '/menu',
  customBase?: string
): string {
  const base =
    customBase ||
    (typeof window !== 'undefined'
      ? window.location.origin + window.location.pathname
      : '');
  return `${base}#${targetPath}?ref=${encodeURIComponent(referralCode)}`;
}

export function buildUpiIntentUri(
  vpa: string,
  payeeName: string,
  amountInr: number,
  note: string
): string {
  if (!vpa || vpa.includes('CONFIGURE_UPI')) return '';
  const params = new URLSearchParams({
    pa: vpa,
    pn: payeeName,
    am: roundCurrency(amountInr).toFixed(2),
    cu: 'INR',
    tn: note.slice(0, 50),
  });
  return `upi://pay?${params.toString()}`;
}
