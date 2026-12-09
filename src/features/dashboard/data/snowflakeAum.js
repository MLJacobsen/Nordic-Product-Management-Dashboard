/**
 * AUM data sourced from Snowflake ? NO-domiciled funds.
 * Source: DDS_SAM.HOLDINGS.AUM_FUND joined with DWH_SAM.CONFORMED_DIM.DIM_FUND
 * Last refreshed: 2026-12-09 (live Snowflake query via Copilot MCP)
 * Latest AUM: 2026-12-07; seven portfolios last reported zero on 2026-11-07.
 */
export const aumDataDate = '2026-12-07';
export const valuationDate = aumDataDate;
export const lastUpdated = '2026-12-09T10:05:28+01:00';
export const noShareClassCount = 331;

const snowflakeAum = [
  { fundId: 'GLOIDX', name: 'Storebrand Global Indeks', aumMillNok: 70737 },
  { fundId: 'GLOKRE', name: 'Storebrand Global Kreditt IG', aumMillNok: 32157 },
  { fundId: 'SKAGLOBAL', name: 'SKAGEN Global', aumMillNok: 32349 },
  { fundId: 'NOKRE', name: 'Storebrand Norsk Kreditt IG', aumMillNok: 32659 },
  { fundId: 'GLOQNT', name: 'Storebrand Global Multifactor', aumMillNok: 27069 },
  { fundId: 'LIKINS', name: 'Storebrand Likviditet', aumMillNok: 31296 },
  { fundId: 'GLOACX', name: 'Storebrand Indeks - Alle Markeder', aumMillNok: 26439 },
  { fundId: 'NORIDX', name: 'Storebrand Indeks - Norge', aumMillNok: 24943 },
  { fundId: 'SKAKONTIKI', name: 'SKAGEN Kon-Tiki', aumMillNok: 20983 },
  { fundId: 'NORGEI', name: 'Storebrand Norge I', aumMillNok: 23499 },
  { fundId: 'KOKRED', name: 'Storebrand Kort Kreditt IG', aumMillNok: 20205 },
  { fundId: 'GLOESG', name: 'Storebrand Global Optimised', aumMillNok: 19256 },
  { fundId: 'KROKING', name: 'Kron Indeks Global', aumMillNok: 18079 },
  { fundId: 'SKAVEKST', name: 'SKAGEN Vekst', aumMillNok: 15876 },
  { fundId: 'GLOGLT', name: 'Storebrand Global Solutions', aumMillNok: 12923 },
  { fundId: 'RENTESII', name: 'Storebrand Korte Renter SII', aumMillNok: 12139 },
  { fundId: 'GLOEMX', name: 'Storebrand Indeks - Nye Markeder', aumMillNok: 10212 },
  { fundId: 'DVERDE', name: 'Delphi Global', aumMillNok: 7971 },
  { fundId: 'GLOPLU', name: 'Storebrand Global Plus', aumMillNok: 6892 },
  { fundId: 'NRDIDX', name: 'Storebrand Indeks - Norden', aumMillNok: 7999 },
  { fundId: 'GLOIDXVAL', name: 'Storebrand Global Indeks Valutasikret', aumMillNok: 7684 },
  { fundId: 'NOKR20', name: 'Storebrand Norsk Kreditt IG 20', aumMillNok: 7654 },
  { fundId: 'KREDITT', name: 'Storebrand Kreditt', aumMillNok: 6182 },
  { fundId: 'NORDICHY', name: 'Storebrand Nordic High Yield', aumMillNok: 5506 },
  { fundId: 'GLOBLA13', name: 'Storebrand Global Obligasjon 1-3', aumMillNok: 5590 },
  { fundId: 'GLOBLA', name: 'Storebrand Global Obligasjon', aumMillNok: 6025 },
  { fundId: 'NORGE', name: 'Storebrand Norge', aumMillNok: 4178 },
  { fundId: 'SKAFOCUS', name: 'SKAGEN Focus', aumMillNok: 2922 },
  { fundId: 'INNLAN', name: 'Storebrand Aksje Innland', aumMillNok: 3610 },
  { fundId: 'NORPLU', name: 'Storebrand Norge Horisont', aumMillNok: 679 },
  { fundId: 'FREMTID100', name: 'Storebrand Fremtid 100', aumMillNok: 5297 },
  { fundId: 'NORDICIG', name: 'Storebrand Nordic IG Medium Duration', aumMillNok: 5182 },
  { fundId: 'VERDI', name: 'Storebrand Verdi', aumMillNok: 2478 },
  { fundId: 'GLOBAL', name: 'Storebrand Global Value', aumMillNok: 2587 },
  { fundId: 'FORNYBAR', name: 'Storebrand Fornybar Energi', aumMillNok: 1118 },
  { fundId: 'FREMTID50', name: 'Storebrand Fremtid 50', aumMillNok: 2476 },
  { fundId: 'DVERDEVAL', name: 'Delphi Global Valutasikret', aumMillNok: 1197 },
  { fundId: 'FREMTID80', name: 'Storebrand Fremtid 80', aumMillNok: 0 },
  { fundId: 'GLOPLUVAL', name: 'Storebrand Global Plus Valutasikret', aumMillNok: 1165 },
  { fundId: 'GLOQNTVAL', name: 'Storebrand Global Multifaktor Valutasikret', aumMillNok: 1040 },
  { fundId: 'DNORD', name: 'Delphi Nordic', aumMillNok: 1035 },
  { fundId: 'SKASEL100', name: 'SKAGEN Select 100', aumMillNok: 0 },
  { fundId: 'SKAGLOBALII', name: 'SKAGEN Global II', aumMillNok: 1134 },
  { fundId: 'STATA', name: 'Storebrand Stat', aumMillNok: 968 },
  { fundId: 'SKAM2', name: 'SKAGEN m2', aumMillNok: 758 },
  { fundId: 'DNORGE', name: 'Delphi Norge', aumMillNok: 919 },
  { fundId: 'VEKST', name: 'Storebrand Vekst', aumMillNok: 748 },
  { fundId: 'SKAGLOBALIII', name: 'SKAGEN Global III', aumMillNok: 681 },
  { fundId: 'SEBLIQ', name: 'SEB NOK Liquidity Fund', aumMillNok: 729 },
  { fundId: 'DKOMB', name: 'Delphi Kombinasjon', aumMillNok: 496 },
  { fundId: 'SKASEL60', name: 'SKAGEN Select 60', aumMillNok: 0 },
  { fundId: 'SKASEL80', name: 'SKAGEN Select 80', aumMillNok: 0 },
  { fundId: 'FREMTID30', name: 'Storebrand Fremtid 30', aumMillNok: 0 },
  { fundId: 'SKASEL30', name: 'SKAGEN Select 30', aumMillNok: 0 },
  { fundId: 'FREMTID10', name: 'Storebrand Fremtid 10', aumMillNok: 484 },
  { fundId: 'EURIDX', name: 'Storebrand Europe Index', aumMillNok: 264 },
  { fundId: 'SMART', name: 'Storebrand Fremtidens Byer', aumMillNok: 168 },
  { fundId: 'EQUAL', name: 'Storebrand Like Muligheter', aumMillNok: 83 },
  { fundId: 'SKASEL15', name: 'SKAGEN Select 15', aumMillNok: 0 },
];

export default snowflakeAum;
