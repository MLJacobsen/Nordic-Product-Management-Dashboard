/**
 * Swedish fund NAV data ? sourced from Snowflake (DWH_SAM.FUND_ADMIN.FACT_SH_HISTORIC_NAV).
 * Valuation date: 2026-12-09
 * Last updated: 2026-12-09T10:05:28+01:00
 */
const seNavData = {
  valuationDate: '2026-12-09',
  lastUpdated: '2026-12-09T10:05:28+01:00',
  dataSource: 'Snowflake',

  funds: [
    { name: 'GodFond Sverige & Världen', nav: 627.16, isin: 'SE0002800276' },
    { name: 'SPP Generation 40-tal', nav: 331.37, isin: 'SE0001095845' },
    { name: 'SPP Generation 50-tal', nav: 533.53, isin: 'SE0001095852' },
    { name: 'SPP Generation 60-tal', nav: 1038.58, isin: 'SE0001095860' },
    { name: 'SPP Generation 70-tal', nav: 561.69, isin: 'SE0001095878' },
    { name: 'SPP Generation 80-tal', nav: 300.40, isin: 'SE0000619355' },
    { name: 'SPP Mix 100', nav: 326.36, isin: 'SE0007279781' },
    { name: 'SPP Mix 20', nav: 148.25, isin: 'SE0007279757' },
    { name: 'SPP Mix 50', nav: 204.50, isin: 'SE0007279765' },
    { name: 'SPP Mix 80', nav: 287.36, isin: 'SE0007279773' },
    { name: 'Storebrand Emerging Markets', nav: 276.25, isin: 'SE0003455658' },
    { name: 'Storebrand Emerging Markets Plus', nav: 300.13, isin: 'SE0008129969' },
    { name: 'Storebrand Europa', nav: 318.43, isin: 'SE0000531881' },
    { name: 'Storebrand Europa Plus', nav: 235.49, isin: 'SE0010714113' },
    { name: 'Storebrand FRN Företagsobligation', nav: 136.53, isin: 'SE0004807097' },
    { name: 'Storebrand Global All Countries', nav: 349.02, isin: 'SE0000671919' },
    { name: 'Storebrand Global Corporate Bond IG 1-3Y', nav: 108.09, isin: 'SE0020844801' },
    { name: 'Storebrand Global Corporate Bond IG 4-6Y', nav: 105.95, isin: 'SE0010831578' },
    { name: 'Storebrand Global Developed Markets', nav: 120.82, isin: 'SE0026577900' },
    { name: 'Storebrand Global High Dividend Low Volatility', nav: 406.04, isin: 'SE0005224078' },
    { name: 'Storebrand Global Multifactor', nav: 251.37, isin: 'SE0011642958' },
    { name: 'Storebrand Global Plus', nav: 396.83, isin: 'SE0008129985' },
    { name: 'Storebrand Global Solutions', nav: 614.30, isin: 'SE0004576452' },
    { name: 'Storebrand Grön Obligation', nav: 115.52, isin: 'SE0006763967' },
    { name: 'Storebrand High Yield Företagsobligation', nav: 139.00, isin: 'SE0013877263' },
    { name: 'Storebrand Japan', nav: 187.76, isin: 'SE0000621393' },
    { name: 'Storebrand Kortränta', nav: 134.36, isin: 'SE0000522500' },
    { name: 'Storebrand Mix 120', nav: 120.11, isin: 'SE0026577736' },
    { name: 'Storebrand Obligation', nav: 154.60, isin: 'SE0000522518' },
    { name: 'Storebrand Sverige', nav: 687.76, isin: 'SE0000529992' },
    { name: 'Storebrand Sverige All Cap', nav: 111.99, isin: 'SE0026876831' },
    { name: 'Storebrand Sverige Plus', nav: 288.51, isin: 'SE0008964407' },
    { name: 'Storebrand Sverige Småbolag Plus', nav: 128.28, isin: 'SE0014808382' },
    { name: 'Storebrand USA', nav: 744.84, isin: 'SE0000594111' },
    { name: 'Storebrand USA Plus', nav: 178.40, isin: 'SE0017485360' },
  ]
};

export default seNavData;
