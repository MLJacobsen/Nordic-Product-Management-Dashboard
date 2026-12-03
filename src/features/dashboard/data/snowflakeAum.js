/**
 * AUM data sourced from Snowflake ? NO-domiciled funds.
 * Source: DDS_SAM.HOLDINGS.AUM_FUND joined with DWH_SAM.CONFORMED_DIM.DIM_FUND
 * Last refreshed: 2026-12-03 (live Snowflake query via Copilot MCP)
 * Latest available values per portfolio; earlier valuation dates are noted below.
 */
export const aumDataDate = '2026-12-01';
export const valuationDate = aumDataDate;
export const lastUpdated = '2026-12-03';
export const noShareClassCount = 331;

const snowflakeAum = [
  { fundId: 'GLOIDX', name: 'Storebrand Global Indeks', aumMillNok: 70185 },
  { fundId: 'GLOKRE', name: 'Storebrand Global Kreditt IG', aumMillNok: 32051 },
  { fundId: 'SKAGLOBAL', name: 'SKAGEN Global', aumMillNok: 31972 },
  { fundId: 'NOKRE', name: 'Storebrand Norsk Kreditt IG', aumMillNok: 32700 },
  { fundId: 'GLOQNT', name: 'Storebrand Global Multifactor', aumMillNok: 27364 },
  { fundId: 'LIKINS', name: 'Storebrand Likviditet', aumMillNok: 30032 },
  { fundId: 'GLOACX', name: 'Storebrand Indeks - Alle Markeder', aumMillNok: 26566 },
  { fundId: 'NORIDX', name: 'Storebrand Indeks - Norge', aumMillNok: 24514 },
  { fundId: 'SKAKONTIKI', name: 'SKAGEN Kon-Tiki', aumMillNok: 21253 },
  { fundId: 'NORGEI', name: 'Storebrand Norge I', aumMillNok: 23145 },
  { fundId: 'KOKRED', name: 'Storebrand Kort Kreditt IG', aumMillNok: 20172 },
  { fundId: 'GLOESG', name: 'Storebrand Global Optimised', aumMillNok: 19406 },
  { fundId: 'KROKING', name: 'Kron Indeks Global', aumMillNok: 18151 },
  { fundId: 'SKAVEKST', name: 'SKAGEN Vekst', aumMillNok: 15723 },
  { fundId: 'GLOGLT', name: 'Storebrand Global Solutions', aumMillNok: 12936 },
  { fundId: 'RENTESII', name: 'Storebrand Korte Renter SII', aumMillNok: 12251 },
  { fundId: 'GLOEMX', name: 'Storebrand Indeks - Nye Markeder', aumMillNok: 10424 },
  { fundId: 'DVERDE', name: 'Delphi Global', aumMillNok: 8010 },
  { fundId: 'GLOPLU', name: 'Storebrand Global Plus', aumMillNok: 6921 },
  { fundId: 'NRDIDX', name: 'Storebrand Indeks - Norden', aumMillNok: 7833 },
  { fundId: 'GLOIDXVAL', name: 'Storebrand Global Indeks Valutasikret', aumMillNok: 7791 },
  { fundId: 'NOKR20', name: 'Storebrand Norsk Kreditt IG 20', aumMillNok: 7676 },
  { fundId: 'KREDITT', name: 'Storebrand Kreditt', aumMillNok: 6194 },
  { fundId: 'NORDICHY', name: 'Storebrand Nordic High Yield', aumMillNok: 5501 },
  { fundId: 'GLOBLA13', name: 'Storebrand Global Obligasjon 1-3', aumMillNok: 5582 },
  { fundId: 'GLOBLA', name: 'Storebrand Global Obligasjon', aumMillNok: 5347 },
  { fundId: 'NORGE', name: 'Storebrand Norge', aumMillNok: 4070 },
  { fundId: 'SKAFOCUS', name: 'SKAGEN Focus', aumMillNok: 2944 },
  { fundId: 'INNLAN', name: 'Storebrand Aksje Innland', aumMillNok: 3591 },
  { fundId: 'NORPLU', name: 'Storebrand Norge Horisont', aumMillNok: 662 },
  { fundId: 'FREMTID100', name: 'Storebrand Fremtid 100', aumMillNok: 5304 },
  { fundId: 'NORDICIG', name: 'Storebrand Nordic IG Medium Duration', aumMillNok: 5248 },
  { fundId: 'VERDI', name: 'Storebrand Verdi', aumMillNok: 2440 },
  { fundId: 'GLOBAL', name: 'Storebrand Global Value', aumMillNok: 2502 },
  { fundId: 'FORNYBAR', name: 'Storebrand Fornybar Energi', aumMillNok: 1127 },
  { fundId: 'FREMTID50', name: 'Storebrand Fremtid 50', aumMillNok: 2475 },
  { fundId: 'DVERDEVAL', name: 'Delphi Global Valutasikret', aumMillNok: 1218 },
  { fundId: 'FREMTID80', name: 'Storebrand Fremtid 80', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'GLOPLUVAL', name: 'Storebrand Global Plus Valutasikret', aumMillNok: 1182 },
  { fundId: 'GLOQNTVAL', name: 'Storebrand Global Multifaktor Valutasikret', aumMillNok: 1060 },
  { fundId: 'DNORD', name: 'Delphi Nordic', aumMillNok: 1022 },
  { fundId: 'SKASEL100', name: 'SKAGEN Select 100', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'SKAGLOBALII', name: 'SKAGEN Global II', aumMillNok: 1116 },
  { fundId: 'STATA', name: 'Storebrand Stat', aumMillNok: 974 },
  { fundId: 'SKAM2', name: 'SKAGEN m2', aumMillNok: 766 },
  { fundId: 'DNORGE', name: 'Delphi Norge', aumMillNok: 902 },
  { fundId: 'VEKST', name: 'Storebrand Vekst', aumMillNok: 731 },
  { fundId: 'SKAGLOBALIII', name: 'SKAGEN Global III', aumMillNok: 770 },
  { fundId: 'SEBLIQ', name: 'SEB NOK Liquidity Fund', aumMillNok: 729 },
  { fundId: 'DKOMB', name: 'Delphi Kombinasjon', aumMillNok: 492 },
  { fundId: 'SKASEL60', name: 'SKAGEN Select 60', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'SKASEL80', name: 'SKAGEN Select 80', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'FREMTID30', name: 'Storebrand Fremtid 30', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'SKASEL30', name: 'SKAGEN Select 30', aumMillNok: 0, valuationDate: '2026-11-07' },
  { fundId: 'FREMTID10', name: 'Storebrand Fremtid 10', aumMillNok: 478 },
  { fundId: 'EURIDX', name: 'Storebrand Europe Index', aumMillNok: 255 },
  { fundId: 'SMART', name: 'Storebrand Fremtidens Byer', aumMillNok: 168 },
  { fundId: 'EQUAL', name: 'Storebrand Like Muligheter', aumMillNok: 81 },
  { fundId: 'SKASEL15', name: 'SKAGEN Select 15', aumMillNok: 0, valuationDate: '2026-11-07' },
];

export default snowflakeAum;
