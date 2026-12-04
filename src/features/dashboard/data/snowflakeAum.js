/**
 * AUM data sourced from Snowflake ? NO-domiciled funds.
 * Source: DDS_SAM.HOLDINGS.AUM_FUND joined with DWH_SAM.CONFORMED_DIM.DIM_FUND
 * Last refreshed: 2026-12-04 (live Snowflake query via Copilot MCP)
 * Zero-AUM portfolios have their last available valuation on 2026-11-07.
 */
export const valuationDate = '2026-12-02';
export const lastUpdated = '2026-12-04T10:04:20+01:00';
export const aumDataDate = valuationDate;
export const noShareClassCount = 331;

const snowflakeAum = [
  { fundId: 'GLOIDX', name: 'Storebrand Global Indeks', aumMillNok: 70301 },
  { fundId: 'GLOKRE', name: 'Storebrand Global Kreditt IG', aumMillNok: 32066 },
  { fundId: 'SKAGLOBAL', name: 'SKAGEN Global', aumMillNok: 32275 },
  { fundId: 'NOKRE', name: 'Storebrand Norsk Kreditt IG', aumMillNok: 32670 },
  { fundId: 'GLOQNT', name: 'Storebrand Global Multifactor', aumMillNok: 27397 },
  { fundId: 'LIKINS', name: 'Storebrand Likviditet', aumMillNok: 30032 },
  { fundId: 'GLOACX', name: 'Storebrand Indeks - Alle Markeder', aumMillNok: 26686 },
  { fundId: 'NORIDX', name: 'Storebrand Indeks - Norge', aumMillNok: 24850 },
  { fundId: 'SKAKONTIKI', name: 'SKAGEN Kon-Tiki', aumMillNok: 21207 },
  { fundId: 'NORGEI', name: 'Storebrand Norge I', aumMillNok: 23448 },
  { fundId: 'KOKRED', name: 'Storebrand Kort Kreditt IG', aumMillNok: 20173 },
  { fundId: 'GLOESG', name: 'Storebrand Global Optimised', aumMillNok: 19473 },
  { fundId: 'KROKING', name: 'Kron Indeks Global', aumMillNok: 18238 },
  { fundId: 'SKAVEKST', name: 'SKAGEN Vekst', aumMillNok: 15786 },
  { fundId: 'GLOGLT', name: 'Storebrand Global Solutions', aumMillNok: 12960 },
  { fundId: 'RENTESII', name: 'Storebrand Korte Renter SII', aumMillNok: 12251 },
  { fundId: 'GLOEMX', name: 'Storebrand Indeks - Nye Markeder', aumMillNok: 10411 },
  { fundId: 'DVERDE', name: 'Delphi Global', aumMillNok: 8066 },
  { fundId: 'GLOPLU', name: 'Storebrand Global Plus', aumMillNok: 6942 },
  { fundId: 'NRDIDX', name: 'Storebrand Indeks - Norden', aumMillNok: 7915 },
  { fundId: 'GLOIDXVAL', name: 'Storebrand Global Indeks Valutasikret', aumMillNok: 7820 },
  { fundId: 'NOKR20', name: 'Storebrand Norsk Kreditt IG 20', aumMillNok: 7665 },
  { fundId: 'KREDITT', name: 'Storebrand Kreditt', aumMillNok: 6185 },
  { fundId: 'NORDICHY', name: 'Storebrand Nordic High Yield', aumMillNok: 5504 },
  { fundId: 'GLOBLA13', name: 'Storebrand Global Obligasjon 1-3', aumMillNok: 5582 },
  { fundId: 'GLOBLA', name: 'Storebrand Global Obligasjon', aumMillNok: 5348 },
  { fundId: 'NORGE', name: 'Storebrand Norge', aumMillNok: 4122 },
  { fundId: 'SKAFOCUS', name: 'SKAGEN Focus', aumMillNok: 2939 },
  { fundId: 'INNLAN', name: 'Storebrand Aksje Innland', aumMillNok: 3640 },
  { fundId: 'NORPLU', name: 'Storebrand Norge Horisont', aumMillNok: 671 },
  { fundId: 'FREMTID100', name: 'Storebrand Fremtid 100', aumMillNok: 5332 },
  { fundId: 'NORDICIG', name: 'Storebrand Nordic IG Medium Duration', aumMillNok: 5147 },
  { fundId: 'VERDI', name: 'Storebrand Verdi', aumMillNok: 2466 },
  { fundId: 'GLOBAL', name: 'Storebrand Global Value', aumMillNok: 2609 },
  { fundId: 'FORNYBAR', name: 'Storebrand Fornybar Energi', aumMillNok: 1132 },
  { fundId: 'FREMTID50', name: 'Storebrand Fremtid 50', aumMillNok: 2483 },
  { fundId: 'DVERDEVAL', name: 'Delphi Global Valutasikret', aumMillNok: 1225 },
  { fundId: 'FREMTID80', name: 'Storebrand Fremtid 80', aumMillNok: 0 },
  { fundId: 'GLOPLUVAL', name: 'Storebrand Global Plus Valutasikret', aumMillNok: 1185 },
  { fundId: 'GLOQNTVAL', name: 'Storebrand Global Multifaktor Valutasikret', aumMillNok: 1056 },
  { fundId: 'DNORD', name: 'Delphi Nordic', aumMillNok: 1028 },
  { fundId: 'SKASEL100', name: 'SKAGEN Select 100', aumMillNok: 0 },
  { fundId: 'SKAGLOBALII', name: 'SKAGEN Global II', aumMillNok: 1128 },
  { fundId: 'STATA', name: 'Storebrand Stat', aumMillNok: 964 },
  { fundId: 'SKAM2', name: 'SKAGEN m2', aumMillNok: 770 },
  { fundId: 'DNORGE', name: 'Delphi Norge', aumMillNok: 911 },
  { fundId: 'VEKST', name: 'Storebrand Vekst', aumMillNok: 739 },
  { fundId: 'SKAGLOBALIII', name: 'SKAGEN Global III', aumMillNok: 678 },
  { fundId: 'SEBLIQ', name: 'SEB NOK Liquidity Fund', aumMillNok: 729 },
  { fundId: 'DKOMB', name: 'Delphi Kombinasjon', aumMillNok: 493 },
  { fundId: 'SKASEL60', name: 'SKAGEN Select 60', aumMillNok: 0 },
  { fundId: 'SKASEL80', name: 'SKAGEN Select 80', aumMillNok: 0 },
  { fundId: 'FREMTID30', name: 'Storebrand Fremtid 30', aumMillNok: 0 },
  { fundId: 'SKASEL30', name: 'SKAGEN Select 30', aumMillNok: 0 },
  { fundId: 'FREMTID10', name: 'Storebrand Fremtid 10', aumMillNok: 478 },
  { fundId: 'EURIDX', name: 'Storebrand Europe Index', aumMillNok: 259 },
  { fundId: 'SMART', name: 'Storebrand Fremtidens Byer', aumMillNok: 169 },
  { fundId: 'EQUAL', name: 'Storebrand Like Muligheter', aumMillNok: 82 },
  { fundId: 'SKASEL15', name: 'SKAGEN Select 15', aumMillNok: 0 },
];

export default snowflakeAum;
