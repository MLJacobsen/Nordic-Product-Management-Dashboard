/**
 * Swedish fund NAV data ? sourced from Snowflake (DWH_SAM.FUND_ADMIN.FACT_SH_HISTORIC_NAV).
 * Valuation date: 2026-12-04
 * Last updated: 2026-12-04T10:04:20+01:00
 */
const seNavData = {
  valuationDate: '2026-12-04',
  lastUpdated: '2026-12-04T10:04:20+01:00',
  dataSource: 'Snowflake',

  funds: [
    { name: 'GodFond Sverige & Världen', nav: 631.45, isin: 'SE0002800276' },
    { name: 'SPP Generation 40-tal', nav: 331.71, isin: 'SE0001095845' },
    { name: 'SPP Generation 50-tal', nav: 534.40, isin: 'SE0001095852' },
    { name: 'SPP Generation 60-tal', nav: 1043.73, isin: 'SE0001095860' },
    { name: 'SPP Generation 70-tal', nav: 566.76, isin: 'SE0001095878' },
    { name: 'SPP Generation 80-tal', nav: 303.36, isin: 'SE0000619355' },
    { name: 'SPP Mix 100', nav: 330.26, isin: 'SE0007279781' },
    { name: 'SPP Mix 20', nav: 148.45, isin: 'SE0007279757' },
    { name: 'SPP Mix 50', nav: 205.58, isin: 'SE0007279765' },
    { name: 'SPP Mix 80', nav: 290.02, isin: 'SE0007279773' },
    { name: 'Storebrand Emerging Markets', nav: 282.39, isin: 'SE0003455658' },
    { name: 'Storebrand Emerging Markets Plus', nav: 307.06, isin: 'SE0008129969' },
    { name: 'Storebrand Europa', nav: 317.81, isin: 'SE0000531881' },
    { name: 'Storebrand Europa Plus', nav: 235.25, isin: 'SE0010714113' },
    { name: 'Storebrand FRN Företagsobligation', nav: 136.44, isin: 'SE0004807097' },
    { name: 'Storebrand Global All Countries', nav: 355.58, isin: 'SE0000671919' },
    { name: 'Storebrand Global Corporate Bond IG 1-3Y', nav: 107.96, isin: 'SE0020844801' },
    { name: 'Storebrand Global Corporate Bond IG 4-6Y', nav: 105.69, isin: 'SE0010831578' },
    { name: 'Storebrand Global Developed Markets', nav: 122.88, isin: 'SE0026577900' },
    { name: 'Storebrand Global High Dividend Low Volatility', nav: 405.36, isin: 'SE0005224078' },
    { name: 'Storebrand Global Multifactor', nav: 255.16, isin: 'SE0011642958' },
    { name: 'Storebrand Global Plus', nav: 403.07, isin: 'SE0008129985' },
    { name: 'Storebrand Global Solutions', nav: 618.41, isin: 'SE0004576452' },
    { name: 'Storebrand Grön Obligation', nav: 115.33, isin: 'SE0006763967' },
    { name: 'Storebrand High Yield Företagsobligation', nav: 138.87, isin: 'SE0013877263' },
    { name: 'Storebrand Japan', nav: 189.00, isin: 'SE0000621393' },
    { name: 'Storebrand Kortränta', nav: 134.31, isin: 'SE0000522500' },
    { name: 'Storebrand Mix 120', nav: 121.90, isin: 'SE0026577736' },
    { name: 'Storebrand Obligation', nav: 154.18, isin: 'SE0000522518' },
    { name: 'Storebrand Sverige', nav: 684.36, isin: 'SE0000529992' },
    { name: 'Storebrand Sverige All Cap', nav: 111.44, isin: 'SE0026876831' },
    { name: 'Storebrand Sverige Plus', nav: 287.32, isin: 'SE0008964407' },
    { name: 'Storebrand Sverige Småbolag Plus', nav: 127.48, isin: 'SE0014808382' },
    { name: 'Storebrand USA', nav: 761.34, isin: 'SE0000594111' },
    { name: 'Storebrand USA Plus', nav: 182.13, isin: 'SE0017485360' },
  ]
};

export default seNavData;
