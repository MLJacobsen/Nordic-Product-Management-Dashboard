/**
 * AUM data for Sweden-domiciled funds sourced from Snowflake.
 * Source: DDS_SAM.HOLDINGS.AUM_FUND joined with DWH_SAM.CONFORMED_DIM.DIM_FUND
 * Last refreshed: 2026-12-08 (live Snowflake query via Copilot MCP)
 */
export const aumSeDataDate = '2026-12-04';
export const valuationDate = aumSeDataDate;
export const lastUpdated = '2026-12-08T10:23:04+01:00';
export const seShareClassCount = 126;

const snowflakeAumSe = [
  { fundId: 'SPPUSX', name: 'Storebrand USA', aumMillSek: 59513 },
  { fundId: 'SPPGLX', name: 'Storebrand Global All Countries', aumMillSek: 54903 },
  { fundId: 'SPP60', name: 'SPP Generation 60-tal', aumMillSek: 54394 },
  { fundId: 'SPPGPL', name: 'Storebrand Global Plus', aumMillSek: 55622 },
  { fundId: 'SPP70', name: 'SPP Generation 70-tal', aumMillSek: 39302 },
  { fundId: 'SPPEUX', name: 'Storebrand Europa', aumMillSek: 37975 },
  { fundId: 'SPPTPL', name: 'Storebrand Emerging Markets Plus', aumMillSek: 34022 },
  { fundId: 'SPPEMX', name: 'Storebrand Emerging Markets', aumMillSek: 27777 },
  { fundId: 'SPPSPL', name: 'Storebrand Sverige Plus', aumMillSek: 22766 },
  { fundId: 'SPPPEM', name: 'Storebrand Kortränta', aumMillSek: 22380 },
  { fundId: 'SPPSVX', name: 'Storebrand Sverige', aumMillSek: 21714 },
  { fundId: 'SPPFOB', name: 'Storebrand FRN Företagsobligation', aumMillSek: 20276 },
  { fundId: 'SPPOBL', name: 'Storebrand Obligation', aumMillSek: 17964 },
  { fundId: 'SPP50', name: 'SPP Generation 50-tal', aumMillSek: 15646 },
  { fundId: 'SPPGRO', name: 'Storebrand Grön Obligation', aumMillSek: 13198 },
  { fundId: 'SPPM80', name: 'SPP Mix 80', aumMillSek: 12243 },
  { fundId: 'SPPHIY', name: 'Storebrand High Yield Företagsobligation', aumMillSek: 8747 },
  { fundId: 'SPPJAX', name: 'Storebrand Japan', aumMillSek: 8869 },
  { fundId: 'SPPGLT', name: 'Storebrand Global Solutions', aumMillSek: 9289 },
  { fundId: 'SPP80', name: 'SPP Generation 80-tal', aumMillSek: 8822 },
  { fundId: 'SPPGFP', name: 'Storebrand Global Corporate Bond IG 4-6Y', aumMillSek: 6459 },
  { fundId: 'SPPBOL', name: 'Storebrand Sverige Småbolag Plus', aumMillSek: 3374 },
  { fundId: 'SPP40', name: 'SPP Generation 40-tal', aumMillSek: 3078 },
  { fundId: 'SPPGOD', name: 'GodFond Sverige & Världen', aumMillSek: 2732 },
  { fundId: 'SPPSTX', name: 'Storebrand Global High Dividend Low Volatility', aumMillSek: 2690 },
  { fundId: 'SPPM20', name: 'SPP Mix 20', aumMillSek: 2095 },
  { fundId: 'SPPGSCB', name: 'Storebrand Global Corporate Bond IG 1-3Y', aumMillSek: 1793 },
  { fundId: 'SPPGMP', name: 'Storebrand Global Multifactor', aumMillSek: 2003 },
  { fundId: 'SPPM50', name: 'SPP Mix 50', aumMillSek: 1416 },
  { fundId: 'SPPM100', name: 'SPP Mix 100', aumMillSek: 1159 },
  { fundId: 'SPPEPL', name: 'Storebrand Europa Plus', aumMillSek: 1100 },
  { fundId: 'SPPM120', name: 'Storebrand Mix 120', aumMillSek: 453 },
  { fundId: 'SPPUPL', name: 'Storebrand USA Plus', aumMillSek: 376 },
  { fundId: 'SPPGDM', name: 'Storebrand Global Developed Markets', aumMillSek: 604 },
];

export default snowflakeAumSe;
