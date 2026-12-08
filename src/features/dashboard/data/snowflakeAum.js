/**
 * AUM data sourced from Snowflake ? NO-domiciled funds.
 * Source: DDS_SAM.HOLDINGS.AUM_FUND joined with DWH_SAM.CONFORMED_DIM.DIM_FUND
 * Last refreshed: 2026-12-08 (live Snowflake query via Copilot MCP)
 * Latest AUM: 2026-12-04; zero-AUM portfolios retain their latest data from 2026-11-07.
 */
export const aumDataDate = '2026-12-04';
export const valuationDate = aumDataDate;
export const lastUpdated = '2026-12-08T10:23:04+01:00';
export const noShareClassCount = 331;

const snowflakeAum = [
  { fundId: 'GLOIDX', name: 'Storebrand Global Indeks', aumMillNok: 70882 },
  { fundId: 'GLOKRE', name: 'Storebrand Global Kreditt IG', aumMillNok: 32158 },
  { fundId: 'SKAGLOBAL', name: 'SKAGEN Global', aumMillNok: 32417 },
  { fundId: 'NOKRE', name: 'Storebrand Norsk Kreditt IG', aumMillNok: 32685 },
  { fundId: 'GLOQNT', name: 'Storebrand Global Multifactor', aumMillNok: 27455 },
  { fundId: 'LIKINS', name: 'Storebrand Likviditet', aumMillNok: 31253 },
  { fundId: 'GLOACX', name: 'Storebrand Indeks - Alle Markeder', aumMillNok: 26786 },
  { fundId: 'NORIDX', name: 'Storebrand Indeks - Norge', aumMillNok: 24766 },
  { fundId: 'SKAKONTIKI', name: 'SKAGEN Kon-Tiki', aumMillNok: 21073 },
  { fundId: 'NORGEI', name: 'Storebrand Norge I', aumMillNok: 23359 },
  { fundId: 'KOKRED', name: 'Storebrand Kort Kreditt IG', aumMillNok: 20202 },
  { fundId: 'GLOESG', name: 'Storebrand Global Optimised', aumMillNok: 19468 },
  { fundId: 'KROKING', name: 'Kron Indeks Global', aumMillNok: 18265 },
  { fundId: 'SKAVEKST', name: 'SKAGEN Vekst', aumMillNok: 15888 },
  { fundId: 'GLOGLT', name: 'Storebrand Global Solutions', aumMillNok: 13164 },
  { fundId: 'RENTESII', name: 'Storebrand Korte Renter SII', aumMillNok: 12134 },
  { fundId: 'GLOEMX', name: 'Storebrand Indeks - Nye Markeder', aumMillNok: 10361 },
  { fundId: 'DVERDE', name: 'Delphi Global', aumMillNok: 8101 },
  { fundId: 'GLOPLU', name: 'Storebrand Global Plus', aumMillNok: 6954 },
  { fundId: 'NRDIDX', name: 'Storebrand Indeks - Norden', aumMillNok: 8044 },
  { fundId: 'GLOIDXVAL', name: 'Storebrand Global Indeks Valutasikret', aumMillNok: 7748 },
  { fundId: 'NOKR20', name: 'Storebrand Norsk Kreditt IG 20', aumMillNok: 7654 },
  { fundId: 'KREDITT', name: 'Storebrand Kreditt', aumMillNok: 6175 },
  { fundId: 'NORDICHY', name: 'Storebrand Nordic High Yield', aumMillNok: 5505 },
  { fundId: 'GLOBLA13', name: 'Storebrand Global Obligasjon 1-3', aumMillNok: 5588 },
  { fundId: 'GLOBLA', name: 'Storebrand Global Obligasjon', aumMillNok: 5768 },
  { fundId: 'NORGE', name: 'Storebrand Norge', aumMillNok: 4122 },
  { fundId: 'SKAFOCUS', name: 'SKAGEN Focus', aumMillNok: 2937 },
  { fundId: 'INNLAN', name: 'Storebrand Aksje Innland', aumMillNok: 3586 },
  { fundId: 'NORPLU', name: 'Storebrand Norge Horisont', aumMillNok: 676 },
  { fundId: 'FREMTID100', name: 'Storebrand Fremtid 100', aumMillNok: 5343 },
  { fundId: 'NORDICIG', name: 'Storebrand Nordic IG Medium Duration', aumMillNok: 5158 },
  { fundId: 'VERDI', name: 'Storebrand Verdi', aumMillNok: 2458 },
  { fundId: 'GLOBAL', name: 'Storebrand Global Value', aumMillNok: 2634 },
  { fundId: 'FORNYBAR', name: 'Storebrand Fornybar Energi', aumMillNok: 1140 },
  { fundId: 'FREMTID50', name: 'Storebrand Fremtid 50', aumMillNok: 2489 },
  { fundId: 'DVERDEVAL', name: 'Delphi Global Valutasikret', aumMillNok: 1217 },
  { fundId: 'FREMTID80', name: 'Storebrand Fremtid 80', aumMillNok: 0 },
  { fundId: 'GLOPLUVAL', name: 'Storebrand Global Plus Valutasikret', aumMillNok: 1176 },
  { fundId: 'GLOQNTVAL', name: 'Storebrand Global Multifaktor Valutasikret', aumMillNok: 1051 },
  { fundId: 'DNORD', name: 'Delphi Nordic', aumMillNok: 1036 },
  { fundId: 'SKASEL100', name: 'SKAGEN Select 100', aumMillNok: 0 },
  { fundId: 'SKAGLOBALII', name: 'SKAGEN Global II', aumMillNok: 1134 },
  { fundId: 'STATA', name: 'Storebrand Stat', aumMillNok: 965 },
  { fundId: 'SKAM2', name: 'SKAGEN m2', aumMillNok: 773 },
  { fundId: 'DNORGE', name: 'Delphi Norge', aumMillNok: 914 },
  { fundId: 'VEKST', name: 'Storebrand Vekst', aumMillNok: 743 },
  { fundId: 'SKAGLOBALIII', name: 'SKAGEN Global III', aumMillNok: 681 },
  { fundId: 'SEBLIQ', name: 'SEB NOK Liquidity Fund', aumMillNok: 729 },
  { fundId: 'DKOMB', name: 'Delphi Kombinasjon', aumMillNok: 496 },
  { fundId: 'SKASEL60', name: 'SKAGEN Select 60', aumMillNok: 0 },
  { fundId: 'SKASEL80', name: 'SKAGEN Select 80', aumMillNok: 0 },
  { fundId: 'FREMTID30', name: 'Storebrand Fremtid 30', aumMillNok: 0 },
  { fundId: 'SKASEL30', name: 'SKAGEN Select 30', aumMillNok: 0 },
  { fundId: 'FREMTID10', name: 'Storebrand Fremtid 10', aumMillNok: 484 },
  { fundId: 'EURIDX', name: 'Storebrand Europe Index', aumMillNok: 262 },
  { fundId: 'SMART', name: 'Storebrand Fremtidens Byer', aumMillNok: 171 },
  { fundId: 'EQUAL', name: 'Storebrand Like Muligheter', aumMillNok: 84 },
  { fundId: 'SKASEL15', name: 'SKAGEN Select 15', aumMillNok: 0 },
];

export default snowflakeAum;
