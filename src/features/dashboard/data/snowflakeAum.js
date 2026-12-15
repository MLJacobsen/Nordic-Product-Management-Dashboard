/**
 * AUM data sourced from Snowflake ? NO-domiciled funds.
 * Source: DDS_SAM.HOLDINGS.AUM_FUND joined with DWH_SAM.CONFORMED_DIM.DIM_FUND
 * Last refreshed: 2026-12-15 (live Snowflake query via Copilot MCP)
 * Latest AUM: 2026-12-11; discontinued portfolios retain their latest zero AUM from 2026-11-07.
 */
export const aumDataDate = '2026-12-11';
export const valuationDate = aumDataDate;
export const lastUpdated = '2026-12-15T10:06:02+01:00';
export const noShareClassCount = 331;

const snowflakeAum = [
  { fundId: 'GLOIDX', name: 'Storebrand Global Indeks', aumMillNok: 70439 },
  { fundId: 'GLOKRE', name: 'Storebrand Global Kreditt IG', aumMillNok: 32228 },
  { fundId: 'SKAGLOBAL', name: 'SKAGEN Global', aumMillNok: 31721 },
  { fundId: 'NOKRE', name: 'Storebrand Norsk Kreditt IG', aumMillNok: 32581 },
  { fundId: 'GLOQNT', name: 'Storebrand Global Multifactor', aumMillNok: 26629 },
  { fundId: 'LIKINS', name: 'Storebrand Likviditet', aumMillNok: 31635 },
  { fundId: 'GLOACX', name: 'Storebrand Indeks - Alle Markeder', aumMillNok: 25940 },
  { fundId: 'NORIDX', name: 'Storebrand Indeks - Norge', aumMillNok: 24050 },
  { fundId: 'SKAKONTIKI', name: 'SKAGEN Kon-Tiki', aumMillNok: 20674 },
  { fundId: 'NORGEI', name: 'Storebrand Norge I', aumMillNok: 22741 },
  { fundId: 'KOKRED', name: 'Storebrand Kort Kreditt IG', aumMillNok: 20707 },
  { fundId: 'GLOESG', name: 'Storebrand Global Optimised', aumMillNok: 19069 },
  { fundId: 'KROKING', name: 'Kron Indeks Global', aumMillNok: 17854 },
  { fundId: 'SKAVEKST', name: 'SKAGEN Vekst', aumMillNok: 15643 },
  { fundId: 'GLOGLT', name: 'Storebrand Global Solutions', aumMillNok: 12709 },
  { fundId: 'RENTESII', name: 'Storebrand Korte Renter SII', aumMillNok: 12099 },
  { fundId: 'GLOEMX', name: 'Storebrand Indeks - Nye Markeder', aumMillNok: 10302 },
  { fundId: 'DVERDE', name: 'Delphi Global', aumMillNok: 7767 },
  { fundId: 'GLOPLU', name: 'Storebrand Global Plus', aumMillNok: 6734 },
  { fundId: 'NRDIDX', name: 'Storebrand Indeks - Norden', aumMillNok: 7849 },
  { fundId: 'GLOIDXVAL', name: 'Storebrand Global Indeks Valutasikret', aumMillNok: 7514 },
  { fundId: 'NOKR20', name: 'Storebrand Norsk Kreditt IG 20', aumMillNok: 7693 },
  { fundId: 'KREDITT', name: 'Storebrand Kreditt', aumMillNok: 6523 },
  { fundId: 'NORDICHY', name: 'Storebrand Nordic High Yield', aumMillNok: 5549 },
  { fundId: 'GLOBLA13', name: 'Storebrand Global Obligasjon 1-3', aumMillNok: 5594 },
  { fundId: 'GLOBLA', name: 'Storebrand Global Obligasjon', aumMillNok: 6068 },
  { fundId: 'NORGE', name: 'Storebrand Norge', aumMillNok: 4059 },
  { fundId: 'SKAFOCUS', name: 'SKAGEN Focus', aumMillNok: 2839 },
  { fundId: 'INNLAN', name: 'Storebrand Aksje Innland', aumMillNok: 3488 },
  { fundId: 'NORPLU', name: 'Storebrand Norge Horisont', aumMillNok: 663 },
  { fundId: 'FREMTID100', name: 'Storebrand Fremtid 100', aumMillNok: 5176 },
  { fundId: 'NORDICIG', name: 'Storebrand Nordic IG Medium Duration', aumMillNok: 5226 },
  { fundId: 'VERDI', name: 'Storebrand Verdi', aumMillNok: 2389 },
  { fundId: 'GLOBAL', name: 'Storebrand Global Value', aumMillNok: 2530 },
  { fundId: 'FORNYBAR', name: 'Storebrand Fornybar Energi', aumMillNok: 1092 },
  { fundId: 'FREMTID50', name: 'Storebrand Fremtid 50', aumMillNok: 2449 },
  { fundId: 'DVERDEVAL', name: 'Delphi Global Valutasikret', aumMillNok: 1118 },
  { fundId: 'FREMTID80', name: 'Storebrand Fremtid 80', aumMillNok: 0 },
  { fundId: 'GLOPLUVAL', name: 'Storebrand Global Plus Valutasikret', aumMillNok: 1141 },
  { fundId: 'GLOQNTVAL', name: 'Storebrand Global Multifaktor Valutasikret', aumMillNok: 1004 },
  { fundId: 'DNORD', name: 'Delphi Nordic', aumMillNok: 1017 },
  { fundId: 'SKASEL100', name: 'SKAGEN Select 100', aumMillNok: 0 },
  { fundId: 'SKAGLOBALII', name: 'SKAGEN Global II', aumMillNok: 1114 },
  { fundId: 'STATA', name: 'Storebrand Stat', aumMillNok: 973 },
  { fundId: 'SKAM2', name: 'SKAGEN m2', aumMillNok: 723 },
  { fundId: 'DNORGE', name: 'Delphi Norge', aumMillNok: 895 },
  { fundId: 'VEKST', name: 'Storebrand Vekst', aumMillNok: 727 },
  { fundId: 'SKAGLOBALIII', name: 'SKAGEN Global III', aumMillNok: 668 },
  { fundId: 'SEBLIQ', name: 'SEB NOK Liquidity Fund', aumMillNok: 730 },
  { fundId: 'DKOMB', name: 'Delphi Kombinasjon', aumMillNok: 491 },
  { fundId: 'SKASEL60', name: 'SKAGEN Select 60', aumMillNok: 0 },
  { fundId: 'SKASEL80', name: 'SKAGEN Select 80', aumMillNok: 0 },
  { fundId: 'FREMTID30', name: 'Storebrand Fremtid 30', aumMillNok: 0 },
  { fundId: 'SKASEL30', name: 'SKAGEN Select 30', aumMillNok: 0 },
  { fundId: 'FREMTID10', name: 'Storebrand Fremtid 10', aumMillNok: 487 },
  { fundId: 'EURIDX', name: 'Storebrand Europe Index', aumMillNok: 266 },
  { fundId: 'SMART', name: 'Storebrand Fremtidens Byer', aumMillNok: 166 },
  { fundId: 'EQUAL', name: 'Storebrand Like Muligheter', aumMillNok: 87 },
  { fundId: 'SKASEL15', name: 'SKAGEN Select 15', aumMillNok: 0 },
];

export default snowflakeAum;
