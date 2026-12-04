/**
 * AUM data for Sweden-domiciled funds sourced from Snowflake.
 * Source: DDS_SAM.HOLDINGS.AUM_FUND joined with DWH_SAM.CONFORMED_DIM.DIM_FUND
 * Last refreshed: 2026-12-04 (live Snowflake query via Copilot MCP)
 */
export const valuationDate = '2026-12-02';
export const lastUpdated = '2026-12-04T10:04:20+01:00';
export const aumSeDataDate = valuationDate;
export const seShareClassCount = 126;

const snowflakeAumSe = [
  { fundId: 'SPPUSX', name: 'Storebrand USA', aumMillSek: 60058 },
  { fundId: 'SPPGLX', name: 'Storebrand Global All Countries', aumMillSek: 55214 },
  { fundId: 'SPP60', name: 'SPP Generation 60-tal', aumMillSek: 54454 },
  { fundId: 'SPPGPL', name: 'Storebrand Global Plus', aumMillSek: 55817 },
  { fundId: 'SPP70', name: 'SPP Generation 70-tal', aumMillSek: 39363 },
  { fundId: 'SPPEUX', name: 'Storebrand Europa', aumMillSek: 37814 },
  { fundId: 'SPPTPL', name: 'Storebrand Emerging Markets Plus', aumMillSek: 34196 },
  { fundId: 'SPPEMX', name: 'Storebrand Emerging Markets', aumMillSek: 27971 },
  { fundId: 'SPPSPL', name: 'Storebrand Sverige Plus', aumMillSek: 22670 },
  { fundId: 'SPPPEM', name: 'Storebrand Kortränta', aumMillSek: 22292 },
  { fundId: 'SPPSVX', name: 'Storebrand Sverige', aumMillSek: 21432 },
  { fundId: 'SPPFOB', name: 'Storebrand FRN Företagsobligation', aumMillSek: 20161 },
  { fundId: 'SPPOBL', name: 'Storebrand Obligation', aumMillSek: 17894 },
  { fundId: 'SPP50', name: 'SPP Generation 50-tal', aumMillSek: 15648 },
  { fundId: 'SPPGRO', name: 'Storebrand Grön Obligation', aumMillSek: 13124 },
  { fundId: 'SPPM80', name: 'SPP Mix 80', aumMillSek: 12262 },
  { fundId: 'SPPHIY', name: 'Storebrand High Yield Företagsobligation', aumMillSek: 8678 },
  { fundId: 'SPPJAX', name: 'Storebrand Japan', aumMillSek: 8807 },
  { fundId: 'SPPGLT', name: 'Storebrand Global Solutions', aumMillSek: 9156 },
  { fundId: 'SPP80', name: 'SPP Generation 80-tal', aumMillSek: 8837 },
  { fundId: 'SPPGFP', name: 'Storebrand Global Corporate Bond IG 4-6Y', aumMillSek: 6403 },
  { fundId: 'SPPBOL', name: 'Storebrand Sverige Småbolag Plus', aumMillSek: 3357 },
  { fundId: 'SPP40', name: 'SPP Generation 40-tal', aumMillSek: 3079 },
  { fundId: 'SPPGOD', name: 'GodFond Sverige & Världen', aumMillSek: 2729 },
  { fundId: 'SPPSTX', name: 'Storebrand Global High Dividend Low Volatility', aumMillSek: 2648 },
  { fundId: 'SPPM20', name: 'SPP Mix 20', aumMillSek: 2090 },
  { fundId: 'SPPGSCB', name: 'Storebrand Global Corporate Bond IG 1-3Y', aumMillSek: 1787 },
  { fundId: 'SPPGMP', name: 'Storebrand Global Multifactor', aumMillSek: 1984 },
  { fundId: 'SPPM50', name: 'SPP Mix 50', aumMillSek: 1414 },
  { fundId: 'SPPM100', name: 'SPP Mix 100', aumMillSek: 1160 },
  { fundId: 'SPPEPL', name: 'Storebrand Europa Plus', aumMillSek: 1091 },
  { fundId: 'SPPM120', name: 'Storebrand Mix 120', aumMillSek: 453 },
  { fundId: 'SPPUPL', name: 'Storebrand USA Plus', aumMillSek: 377 },
  { fundId: 'SPPGDM', name: 'Storebrand Global Developed Markets', aumMillSek: 615 },
];

export default snowflakeAumSe;
