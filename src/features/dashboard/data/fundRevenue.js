/**
 * Revenue estimation for NO-domiciled funds.
 * Revenue = AUM (MNOK) x Ongoing Charge per year.
 * AUM from Snowflake (live data as of 2026-12-10).
 * Seven zero-AUM portfolios last reported 2026-11-07.
 */
export const revenueNoDataDate = '2026-12-10';
export const valuationDate = revenueNoDataDate;
export const lastUpdated = '2026-12-11T10:05:00+01:00';

const fundRevenue = [
  { fundId: 'GLOIDX', name: 'Storebrand Global Indeks', aumMillNok: 70166, terPct: 0.25 },
  { fundId: 'GLOKRE', name: 'Storebrand Global Kreditt IG', aumMillNok: 32209, terPct: 0.50 },
  { fundId: 'SKAGLOBAL', name: 'SKAGEN Global', aumMillNok: 31814, terPct: 1.00 },
  { fundId: 'NOKRE', name: 'Storebrand Norsk Kreditt IG', aumMillNok: 32654, terPct: 0.40 },
  { fundId: 'GLOQNT', name: 'Storebrand Global Multifactor', aumMillNok: 26615, terPct: 0.75 },
  { fundId: 'LIKINS', name: 'Storebrand Likviditet', aumMillNok: 31561, terPct: 0.20 },
  { fundId: 'GLOACX', name: 'Storebrand Indeks - Alle Markeder', aumMillNok: 25904, terPct: 0.30 },
  { fundId: 'NORIDX', name: 'Storebrand Indeks - Norge', aumMillNok: 24879, terPct: 0.20 },
  { fundId: 'SKAKONTIKI', name: 'SKAGEN Kon-Tiki', aumMillNok: 21013, terPct: 2.00 },
  { fundId: 'NORGEI', name: 'Storebrand Norge I', aumMillNok: 23374, terPct: 0.75 },
  { fundId: 'KOKRED', name: 'Storebrand Kort Kreditt IG', aumMillNok: 20720, terPct: 0.25 },
  { fundId: 'GLOESG', name: 'Storebrand Global Optimised', aumMillNok: 18969, terPct: 0.40 },
  { fundId: 'KROKING', name: 'Kron Indeks Global', aumMillNok: 17759, terPct: 0.15 },
  { fundId: 'SKAVEKST', name: 'SKAGEN Vekst', aumMillNok: 15763, terPct: 1.00 },
  { fundId: 'GLOGLT', name: 'Storebrand Global Solutions', aumMillNok: 12676, terPct: 0.75 },
  { fundId: 'RENTESII', name: 'Storebrand Korte Renter SII', aumMillNok: 12095, terPct: 0.15 },
  { fundId: 'GLOEMX', name: 'Storebrand Indeks - Nye Markeder', aumMillNok: 10538, terPct: 0.40 },
  { fundId: 'DVERDE', name: 'Delphi Global', aumMillNok: 7748, terPct: 1.50 },
  { fundId: 'GLOPLU', name: 'Storebrand Global Plus', aumMillNok: 6690, terPct: 0.40 },
  { fundId: 'NRDIDX', name: 'Storebrand Indeks - Norden', aumMillNok: 7892, terPct: 0.20 },
  { fundId: 'GLOIDXVAL', name: 'Storebrand Global Indeks Valutasikret', aumMillNok: 7523, terPct: 0.30 },
  { fundId: 'NOKR20', name: 'Storebrand Norsk Kreditt IG 20', aumMillNok: 7683, terPct: 0.30 },
  { fundId: 'KREDITT', name: 'Storebrand Kreditt', aumMillNok: 6211, terPct: 0.40 },
  { fundId: 'NORDICHY', name: 'Storebrand Nordic High Yield', aumMillNok: 5554, terPct: 0.75 },
  { fundId: 'GLOBLA13', name: 'Storebrand Global Obligasjon 1-3', aumMillNok: 5593, terPct: 0.40 },
  { fundId: 'GLOBLA', name: 'Storebrand Global Obligasjon', aumMillNok: 6051, terPct: 0.40 },
  { fundId: 'NORGE', name: 'Storebrand Norge', aumMillNok: 4152, terPct: 1.50 },
  { fundId: 'SKAFOCUS', name: 'SKAGEN Focus', aumMillNok: 2862, terPct: 1.60 },
  { fundId: 'INNLAN', name: 'Storebrand Aksje Innland', aumMillNok: 3587, terPct: 1.20 },
  { fundId: 'NORPLU', name: 'Storebrand Norge Horisont', aumMillNok: 672, terPct: 1.50 },
  { fundId: 'FREMTID100', name: 'Storebrand Fremtid 100', aumMillNok: 5204, terPct: 1.21 },
  { fundId: 'NORDICIG', name: 'Storebrand Nordic IG Medium Duration', aumMillNok: 5194, terPct: 0.35 },
  { fundId: 'VERDI', name: 'Storebrand Verdi', aumMillNok: 2454, terPct: 1.50 },
  { fundId: 'GLOBAL', name: 'Storebrand Global Value', aumMillNok: 2530, terPct: 0.75 },
  { fundId: 'FORNYBAR', name: 'Storebrand Fornybar Energi', aumMillNok: 1100, terPct: 1.05 },
  { fundId: 'FREMTID50', name: 'Storebrand Fremtid 50', aumMillNok: 2455, terPct: 0.96 },
  { fundId: 'DVERDEVAL', name: 'Delphi Global Valutasikret', aumMillNok: 1128, terPct: 1.55 },
  { fundId: 'FREMTID80', name: 'Storebrand Fremtid 80', aumMillNok: 0, terPct: 1.11 },
  { fundId: 'GLOPLUVAL', name: 'Storebrand Global Plus Valutasikret', aumMillNok: 1140, terPct: 0.45 },
  { fundId: 'GLOQNTVAL', name: 'Storebrand Global Multifaktor Valutasikret', aumMillNok: 1015, terPct: 0.80 },
  { fundId: 'DNORD', name: 'Delphi Nordic', aumMillNok: 1026, terPct: 1.50 },
  { fundId: 'SKASEL100', name: 'SKAGEN Select 100', aumMillNok: 0, terPct: 1.50 },
  { fundId: 'SKAGLOBALII', name: 'SKAGEN Global II', aumMillNok: 1116, terPct: 0.80 },
  { fundId: 'STATA', name: 'Storebrand Stat', aumMillNok: 972, terPct: 0.15 },
  { fundId: 'SKAM2', name: 'SKAGEN m2', aumMillNok: 714, terPct: 1.50 },
  { fundId: 'DNORGE', name: 'Delphi Norge', aumMillNok: 920, terPct: 1.50 },
  { fundId: 'VEKST', name: 'Storebrand Vekst', aumMillNok: 747, terPct: 1.50 },
  { fundId: 'SKAGLOBALIII', name: 'SKAGEN Global III', aumMillNok: 670, terPct: 0.60 },
  { fundId: 'DKOMB', name: 'Delphi Kombinasjon', aumMillNok: 494, terPct: 1.00 },
  { fundId: 'SKASEL60', name: 'SKAGEN Select 60', aumMillNok: 0, terPct: 0.98 },
  { fundId: 'SKASEL80', name: 'SKAGEN Select 80', aumMillNok: 0, terPct: 0.80 },
  { fundId: 'FREMTID30', name: 'Storebrand Fremtid 30', aumMillNok: 0, terPct: 0.80 },
  { fundId: 'SKASEL30', name: 'SKAGEN Select 30', aumMillNok: 0, terPct: 0.67 },
  { fundId: 'FREMTID10', name: 'Storebrand Fremtid 10', aumMillNok: 487, terPct: 0.60 },
  { fundId: 'EURIDX', name: 'Storebrand Europe Index', aumMillNok: 266, terPct: 0.20 },
  { fundId: 'SMART', name: 'Storebrand Fremtidens Byer', aumMillNok: 164, terPct: 1.05 },
  { fundId: 'EQUAL', name: 'Storebrand Like Muligheter', aumMillNok: 86, terPct: 1.05 },
  { fundId: 'SKASEL15', name: 'SKAGEN Select 15', aumMillNok: 0, terPct: 0.53 },
];

export default fundRevenue.map((fund) => ({
  ...fund,
  estRevenueMillNok: (fund.aumMillNok * fund.terPct) / 100,
}));
