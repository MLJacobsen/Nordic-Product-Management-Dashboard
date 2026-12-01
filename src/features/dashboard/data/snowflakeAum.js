/**
 * AUM data sourced from Snowflake ? NO-domiciled funds.
 * Source: DDS_SAM.HOLDINGS.AUM_FUND joined with DWH_SAM.CONFORMED_DIM.DIM_FUND
 * Last refreshed: 2026-12-01 (live Snowflake query via Copilot MCP)
 * Zero balances for FREMTID30, FREMTID80 and SKASEL portfolios are dated 2026-11-07.
 */
export const aumDataDate = '2026-11-27';
export const valuationDate = aumDataDate;
export const lastUpdated = '2026-12-01T10:03:23+01:00';
export const noShareClassCount = 331;

const snowflakeAum = [
  { fundId: 'GLOIDX', name: 'Storebrand Global Indeks', aumMillNok: 69179 },
  { fundId: 'GLOKRE', name: 'Storebrand Global Kreditt IG', aumMillNok: 32120 },
  { fundId: 'SKAGLOBAL', name: 'SKAGEN Global', aumMillNok: 32138 },
  { fundId: 'NOKRE', name: 'Storebrand Norsk Kreditt IG', aumMillNok: 32767 },
  { fundId: 'GLOQNT', name: 'Storebrand Global Multifactor', aumMillNok: 26910 },
  { fundId: 'LIKINS', name: 'Storebrand Likviditet', aumMillNok: 29973 },
  { fundId: 'GLOACX', name: 'Storebrand Indeks - Alle Markeder', aumMillNok: 26029 },
  { fundId: 'NORIDX', name: 'Storebrand Indeks - Norge', aumMillNok: 23839 },
  { fundId: 'SKAKONTIKI', name: 'SKAGEN Kon-Tiki', aumMillNok: 20694 },
  { fundId: 'NORGEI', name: 'Storebrand Norge I', aumMillNok: 22827 },
  { fundId: 'KOKRED', name: 'Storebrand Kort Kreditt IG', aumMillNok: 20041 },
  { fundId: 'GLOESG', name: 'Storebrand Global Optimised', aumMillNok: 19100 },
  { fundId: 'KROKING', name: 'Kron Indeks Global', aumMillNok: 17861 },
  { fundId: 'SKAVEKST', name: 'SKAGEN Vekst', aumMillNok: 15579 },
  { fundId: 'GLOGLT', name: 'Storebrand Global Solutions', aumMillNok: 12654 },
  { fundId: 'RENTESII', name: 'Storebrand Korte Renter SII', aumMillNok: 12247 },
  { fundId: 'GLOEMX', name: 'Storebrand Indeks - Nye Markeder', aumMillNok: 10030 },
  { fundId: 'DVERDE', name: 'Delphi Global', aumMillNok: 7855 },
  { fundId: 'GLOPLU', name: 'Storebrand Global Plus', aumMillNok: 6857 },
  { fundId: 'NRDIDX', name: 'Storebrand Indeks - Norden', aumMillNok: 7788 },
  { fundId: 'GLOIDXVAL', name: 'Storebrand Global Indeks Valutasikret', aumMillNok: 7639 },
  { fundId: 'NOKR20', name: 'Storebrand Norsk Kreditt IG 20', aumMillNok: 7677 },
  { fundId: 'KREDITT', name: 'Storebrand Kreditt', aumMillNok: 6163 },
  { fundId: 'NORDICHY', name: 'Storebrand Nordic High Yield', aumMillNok: 5520 },
  { fundId: 'GLOBLA13', name: 'Storebrand Global Obligasjon 1-3', aumMillNok: 5594 },
  { fundId: 'GLOBLA', name: 'Storebrand Global Obligasjon', aumMillNok: 5217 },
  { fundId: 'NORGE', name: 'Storebrand Norge', aumMillNok: 4024 },
  { fundId: 'SKAFOCUS', name: 'SKAGEN Focus', aumMillNok: 2922 },
  { fundId: 'INNLAN', name: 'Storebrand Aksje Innland', aumMillNok: 3538 },
  { fundId: 'NORPLU', name: 'Storebrand Norge Horisont', aumMillNok: 664 },
  { fundId: 'FREMTID100', name: 'Storebrand Fremtid 100', aumMillNok: 5226 },
  { fundId: 'NORDICIG', name: 'Storebrand Nordic IG Medium Duration', aumMillNok: 4971 },
  { fundId: 'VERDI', name: 'Storebrand Verdi', aumMillNok: 2394 },
  { fundId: 'GLOBAL', name: 'Storebrand Global Value', aumMillNok: 2474 },
  { fundId: 'FORNYBAR', name: 'Storebrand Fornybar Energi', aumMillNok: 1087 },
  { fundId: 'FREMTID50', name: 'Storebrand Fremtid 50', aumMillNok: 2420 },
  { fundId: 'DVERDEVAL', name: 'Delphi Global Valutasikret', aumMillNok: 1208 },
  { fundId: 'FREMTID80', name: 'Storebrand Fremtid 80', aumMillNok: 0 },
  { fundId: 'GLOPLUVAL', name: 'Storebrand Global Plus Valutasikret', aumMillNok: 1164 },
  { fundId: 'GLOQNTVAL', name: 'Storebrand Global Multifaktor Valutasikret', aumMillNok: 1038 },
  { fundId: 'DNORD', name: 'Delphi Nordic', aumMillNok: 1022 },
  { fundId: 'SKASEL100', name: 'SKAGEN Select 100', aumMillNok: 0 },
  { fundId: 'SKAGLOBALII', name: 'SKAGEN Global II', aumMillNok: 1120 },
  { fundId: 'STATA', name: 'Storebrand Stat', aumMillNok: 976 },
  { fundId: 'SKAM2', name: 'SKAGEN m2', aumMillNok: 772 },
  { fundId: 'DNORGE', name: 'Delphi Norge', aumMillNok: 889 },
  { fundId: 'VEKST', name: 'Storebrand Vekst', aumMillNok: 720 },
  { fundId: 'SKAGLOBALIII', name: 'SKAGEN Global III', aumMillNok: 773 },
  { fundId: 'SEBLIQ', name: 'SEB NOK Liquidity Fund', aumMillNok: 728 },
  { fundId: 'DKOMB', name: 'Delphi Kombinasjon', aumMillNok: 488 },
  { fundId: 'SKASEL60', name: 'SKAGEN Select 60', aumMillNok: 0 },
  { fundId: 'SKASEL80', name: 'SKAGEN Select 80', aumMillNok: 0 },
  { fundId: 'FREMTID30', name: 'Storebrand Fremtid 30', aumMillNok: 0 },
  { fundId: 'SKASEL30', name: 'SKAGEN Select 30', aumMillNok: 0 },
  { fundId: 'FREMTID10', name: 'Storebrand Fremtid 10', aumMillNok: 481 },
  { fundId: 'EURIDX', name: 'Storebrand Europe Index', aumMillNok: 254 },
  { fundId: 'SMART', name: 'Storebrand Fremtidens Byer', aumMillNok: 168 },
  { fundId: 'EQUAL', name: 'Storebrand Like Muligheter', aumMillNok: 82 },
  { fundId: 'SKASEL15', name: 'SKAGEN Select 15', aumMillNok: 0 },
];

export default snowflakeAum;
