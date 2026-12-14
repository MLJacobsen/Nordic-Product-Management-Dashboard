/**
 * AUM data sourced from Snowflake ? NO-domiciled funds.
 * Source: DDS_SAM.HOLDINGS.AUM_FUND joined with DWH_SAM.CONFORMED_DIM.DIM_FUND
 * Seven portfolios have latest AUM of zero on 2026-11-07; their dates are retained below.
 * Last refreshed: 2026-12-14 (live Snowflake query via Copilot MCP)
 */
export const aumDataDate = '2026-12-10';
export const valuationDate = '2026-12-10';
export const lastUpdated = '2026-12-14T10:06:20+01:00';
export const noShareClassCount = 331;

const snowflakeAum = [
  { fundId: 'GLOIDX', name: 'Storebrand Global Indeks', aumMillNok: 70166 },
  { fundId: 'GLOKRE', name: 'Storebrand Global Kreditt IG', aumMillNok: 32209 },
  { fundId: 'SKAGLOBAL', name: 'SKAGEN Global', aumMillNok: 31814 },
  { fundId: 'NOKRE', name: 'Storebrand Norsk Kreditt IG', aumMillNok: 32654 },
  { fundId: 'GLOQNT', name: 'Storebrand Global Multifactor', aumMillNok: 26615 },
  { fundId: 'LIKINS', name: 'Storebrand Likviditet', aumMillNok: 31561 },
  { fundId: 'GLOACX', name: 'Storebrand Indeks - Alle Markeder', aumMillNok: 25904 },
  { fundId: 'NORIDX', name: 'Storebrand Indeks - Norge', aumMillNok: 24879 },
  { fundId: 'SKAKONTIKI', name: 'SKAGEN Kon-Tiki', aumMillNok: 21013 },
  { fundId: 'NORGEI', name: 'Storebrand Norge I', aumMillNok: 23374 },
  { fundId: 'KOKRED', name: 'Storebrand Kort Kreditt IG', aumMillNok: 20720 },
  { fundId: 'GLOESG', name: 'Storebrand Global Optimised', aumMillNok: 18969 },
  { fundId: 'KROKING', name: 'Kron Indeks Global', aumMillNok: 17759 },
  { fundId: 'SKAVEKST', name: 'SKAGEN Vekst', aumMillNok: 15763 },
  { fundId: 'GLOGLT', name: 'Storebrand Global Solutions', aumMillNok: 12676 },
  { fundId: 'RENTESII', name: 'Storebrand Korte Renter SII', aumMillNok: 12095 },
  { fundId: 'GLOEMX', name: 'Storebrand Indeks - Nye Markeder', aumMillNok: 10538 },
  { fundId: 'DVERDE', name: 'Delphi Global', aumMillNok: 7748 },
  { fundId: 'GLOPLU', name: 'Storebrand Global Plus', aumMillNok: 6690 },
  { fundId: 'NRDIDX', name: 'Storebrand Indeks - Norden', aumMillNok: 7892 },
  { fundId: 'GLOIDXVAL', name: 'Storebrand Global Indeks Valutasikret', aumMillNok: 7523 },
  { fundId: 'NOKR20', name: 'Storebrand Norsk Kreditt IG 20', aumMillNok: 7683 },
  { fundId: 'KREDITT', name: 'Storebrand Kreditt', aumMillNok: 6211 },
  { fundId: 'NORDICHY', name: 'Storebrand Nordic High Yield', aumMillNok: 5554 },
  { fundId: 'GLOBLA13', name: 'Storebrand Global Obligasjon 1-3', aumMillNok: 5593 },
  { fundId: 'GLOBLA', name: 'Storebrand Global Obligasjon', aumMillNok: 6051 },
  { fundId: 'NORGE', name: 'Storebrand Norge', aumMillNok: 4152 },
  { fundId: 'SKAFOCUS', name: 'SKAGEN Focus', aumMillNok: 2862 },
  { fundId: 'INNLAN', name: 'Storebrand Aksje Innland', aumMillNok: 3587 },
  { fundId: 'NORPLU', name: 'Storebrand Norge Horisont', aumMillNok: 672 },
  { fundId: 'FREMTID100', name: 'Storebrand Fremtid 100', aumMillNok: 5204 },
  { fundId: 'NORDICIG', name: 'Storebrand Nordic IG Medium Duration', aumMillNok: 5194 },
  { fundId: 'VERDI', name: 'Storebrand Verdi', aumMillNok: 2454 },
  { fundId: 'GLOBAL', name: 'Storebrand Global Value', aumMillNok: 2530 },
  { fundId: 'FORNYBAR', name: 'Storebrand Fornybar Energi', aumMillNok: 1100 },
  { fundId: 'FREMTID50', name: 'Storebrand Fremtid 50', aumMillNok: 2455 },
  { fundId: 'DVERDEVAL', name: 'Delphi Global Valutasikret', aumMillNok: 1128 },
  { fundId: 'FREMTID80', name: 'Storebrand Fremtid 80', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'GLOPLUVAL', name: 'Storebrand Global Plus Valutasikret', aumMillNok: 1140 },
  { fundId: 'GLOQNTVAL', name: 'Storebrand Global Multifaktor Valutasikret', aumMillNok: 1015 },
  { fundId: 'DNORD', name: 'Delphi Nordic', aumMillNok: 1026 },
  { fundId: 'SKASEL100', name: 'SKAGEN Select 100', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'SKAGLOBALII', name: 'SKAGEN Global II', aumMillNok: 1116 },
  { fundId: 'STATA', name: 'Storebrand Stat', aumMillNok: 972 },
  { fundId: 'SKAM2', name: 'SKAGEN m2', aumMillNok: 714 },
  { fundId: 'DNORGE', name: 'Delphi Norge', aumMillNok: 920 },
  { fundId: 'VEKST', name: 'Storebrand Vekst', aumMillNok: 747 },
  { fundId: 'SKAGLOBALIII', name: 'SKAGEN Global III', aumMillNok: 670 },
  { fundId: 'SEBLIQ', name: 'SEB NOK Liquidity Fund', aumMillNok: 729 },
  { fundId: 'DKOMB', name: 'Delphi Kombinasjon', aumMillNok: 494 },
  { fundId: 'SKASEL60', name: 'SKAGEN Select 60', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'SKASEL80', name: 'SKAGEN Select 80', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'FREMTID30', name: 'Storebrand Fremtid 30', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'SKASEL30', name: 'SKAGEN Select 30', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'FREMTID10', name: 'Storebrand Fremtid 10', aumMillNok: 487 },
  { fundId: 'EURIDX', name: 'Storebrand Europe Index', aumMillNok: 266 },
  { fundId: 'SMART', name: 'Storebrand Fremtidens Byer', aumMillNok: 164 },
  { fundId: 'EQUAL', name: 'Storebrand Like Muligheter', aumMillNok: 86 },
  { fundId: 'SKASEL15', name: 'SKAGEN Select 15', aumMillNok: 0, valuationDate: '2026-11-07' },
];

export default snowflakeAum;
