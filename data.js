/**
 * DATOS REALES DE LAS TESIS DE INVERSIÓN Y TRACK RECORD DE JAIME DANÚS
 */

const INVESTOR_DATA = {
  // 1. Perfil Académico & Profesional
  profile: {
    name: "Jaime Danús",
    role: "Estudiante de Economía (Itinerario Bilingüe) | Inversor Fundamental",
    tagline: "Filosofía: Value Investing y Turnarounds atractivos. Análisis fundamental riguroso y búsqueda de asimetrías de rentabilidad.",
    education: "Grado en Economía (Itinerario Bilingüe) — Universidad de Cantabria",
    languages: "Inglés C1 Certificado por el British Council · Itinerario Bilingüe",
    careerGoal: "Buy-Side Equity Research & Value Investing",
    focus: "Value Investing clásico, turnarounds atractivos, situaciones especiales y desajustes precio-valor.",
    linkedin: "https://www.linkedin.com/in/jaime-danus-bontempini"
  },

  // 2. Track Record (MyPortfolio Rankia — TWR y posiciones al cierre del 31 dic 2026)
  trackRecord: {
    rankiaPublicUrl: "https://myportfolio.rankia.com/portfolios/public/64ae6d6b-8717-4959-add8-2eddeb9287eb?cmp=1&metric=twr&tab=posiciones",
    stats: {
      period: "2 oct 2026 – 31 dic 2026",
      alpha: "0,00%", // puntos porcentuales frente a Europa
      alphaBenchmark: "Europa: iShares STOXX Europe 600 (con dividendos)",
      portfolioReturn: "+5,12%",
      benchmarkReturn: "+5,12%",
      secondaryBenchmark: "S&P 500: Vanguard ETF (en euros, con dividendos)",
      secondaryReturn: "+0,73%",
      mwr: "+5,25%",
      totalValue: "10.780,33 €",
      investedCapital: "10.007,00 € (92,81%)",
      cashWeight: "774,90 € (7,19%)",
      realizedProfit: "+182,32 €",
      openPositionsCount: "16 Posiciones Activas"
    },

    // Rentabilidad acumulada diaria (%): TWR de Rankia; Europa, EXSA.DE con dividendos (Xetra no abrió el 31 dic: se repite el precio del 30); S&P 500, VOO con dividendos pasado a euros con el cambio al cierre de Nueva York (Yahoo Finance)
    chart: {
      labels: ["2 oct", "5 oct", "6 oct", "7 oct", "8 oct", "9 oct", "12 oct", "13 oct", "14 oct", "15 oct", "16 oct", "19 oct", "20 oct", "21 oct", "22 oct", "23 oct", "26 oct", "27 oct", "28 oct", "29 oct", "30 oct", "2 nov", "3 nov", "4 nov", "5 nov", "6 nov", "9 nov", "10 nov", "11 nov", "12 nov", "13 nov", "16 nov", "17 nov", "18 nov", "19 nov", "20 nov", "23 nov", "24 nov", "25 nov", "26 nov", "27 nov", "30 nov", "1 dic", "2 dic", "3 dic", "4 dic", "7 dic", "8 dic", "9 dic", "10 dic", "11 dic", "14 dic", "15 dic", "16 dic", "17 dic", "18 dic", "21 dic", "22 dic", "23 dic", "24 dic", "28 dic", "29 dic", "30 dic", "31 dic"],
      portfolioData: [0.02, 1.06, 2.11, 0.77, -0.09, 1.76, 2.3, 1.69, 1.11, 1.31, 2.29, 0.7, 1.0, 1.43, -0.58, -1.03, 0.37, 2.58, 1.82, 2.98, 1.72, 4.2, 4.81, 6.94, 5.68, 6.18, 7.93, 7.53, 7.84, 6.9, 6.06, 5.38, 3.77, 1.45, -0.96, -3.97, -1.62, -2.42, -2.63, -1.11, 0.04, 0.0, 0.83, 0.84, 0.02, -0.01, -0.18, -0.38, -0.07, -1.23, -2.2, -2.72, -2.71, -2.93, -0.82, 0.99, 1.29, 1.72, 2.85, 3.8, 4.06, 4.8, 4.86, 5.12],
      europeData: [0.0, 0.3, 0.77, -0.18, -0.99, 0.06, 0.62, 0.58, 0.98, 1.44, 2.16, 1.29, 1.26, 2.14, 0.99, 0.64, 1.37, 1.92, 2.06, 2.85, 2.45, 2.91, 2.29, 4.24, 4.0, 2.7, 4.06, 4.25, 5.12, 5.23, 5.28, 5.0, 3.1, 2.03, 1.25, -0.9, 1.07, 0.43, -0.66, 1.17, 2.24, 2.3, 3.13, 4.25, 4.33, 4.36, 3.98, 3.76, 4.16, 2.89, 2.25, 1.9, 0.77, -0.02, 1.11, 1.11, 2.89, 3.43, 4.39, 4.39, 5.31, 5.13, 5.12, 5.12],
      benchmarkData: [0.0, 1.03, 1.21, 1.52, 0.92, 1.66, 2.02, 1.63, 0.91, 0.66, -0.66, 0.0, 0.1, 0.66, -0.37, -0.71, 0.13, 1.09, 1.26, 0.82, -1.0, -1.73, -1.39, -0.14, -4.41, -3.47, -1.91, -1.72, 0.21, 0.15, 0.08, -1.56, -2.68, -2.68, -4.61, -7.78, -3.09, -4.13, -4.49, -4.42, -2.55, -1.64, -0.46, -0.29, -0.01, -1.66, -2.98, -2.5, -2.69, -4.34, -4.31, -5.07, -6.45, -4.56, -1.97, 0.08, 0.33, -0.09, 0.97, 1.44, 1.63, 1.66, 1.04, 0.73]
    },

    // Posiciones cerradas: vendidas por completo
    closedPositions: [
      { asset: "Wasko S.A.", ticker: "WAS.WA", returnPct: "+23,83%", profitEur: "+166,81 €", totalIncome: "866,82 €", openDate: "30/11/2026", closeDate: "21/12/2026" },
      { asset: "Forvia SE", ticker: "FRVIA.PA", returnPct: "-5,99%", profitEur: "-41,93 €", totalIncome: "658,07 €", openDate: "14/10/2026", closeDate: "16/12/2026" },
      { asset: "Acciona, S.A.", ticker: "ANA.MC", returnPct: "-10,35%", profitEur: "-62,08 €", totalIncome: "537,92 €", openDate: "02/10/2026", closeDate: "19/11/2026" },
      { asset: "Burelle S.A.", ticker: "BUR.PA", returnPct: "-11,65%", profitEur: "-75,75 €", totalIncome: "574,25 €", openDate: "02/10/2026", closeDate: "15/10/2026" },
      { asset: "XP Inc.", ticker: "XP", returnPct: "+44,52%", profitEur: "+237,30 €", totalIncome: "770,28 €", openDate: "02/10/2026", closeDate: "13/10/2026" }
    ],

    // Ajustes de peso: ventas parciales de valores que siguen en la cartera (en Rankia, «Aún en cartera»)
    trimmedPositions: [
      { asset: "Amper, S.A.", ticker: "AMP.MC", returnPct: "+0,07%", profitEur: "+0,23 €", totalIncome: "340,00 €", saleDate: "01/12/2026", thesisId: "amper" },
      { asset: "Grenergy Renovables", ticker: "GRE.MC", returnPct: "-29,62%", profitEur: "-33,67 €", totalIncome: "80,00 €", saleDate: "01/12/2026", thesisId: "grenergy-renovables" },
      { asset: "OKEA Asa", ticker: "OKEA.OL", returnPct: "+7,80%", profitEur: "+5,79 €", totalIncome: "80,00 €", saleDate: "01/12/2026", thesisId: null },
      { asset: "Atalaya Mining Plc", ticker: "ATYM.L", returnPct: "-27,18%", profitEur: "-37,32 €", totalIncome: "100,00 €", saleDate: "19/11/2026", thesisId: null },
      { asset: "JPMorgan Chase & Co.", ticker: "JPM", returnPct: "-1,07%", profitEur: "-3,01 €", totalIncome: "279,00 €", saleDate: "19/11/2026", thesisId: null },
      { asset: "Douglas AG", ticker: "DOU.F", returnPct: "+0,69%", profitEur: "+0,69 €", totalIncome: "100,00 €", saleDate: "19/11/2026", thesisId: "douglas-ag" },
      { asset: "Wizz Air Holdings", ticker: "WIZZ.L", returnPct: "+6,23%", profitEur: "+11,03 €", totalIncome: "188,00 €", saleDate: "19/11/2026", thesisId: null },
      { asset: "Meliá Hotels International", ticker: "MEL.MC", returnPct: "+10,16%", profitEur: "+4,61 €", totalIncome: "50,00 €", saleDate: "19/11/2026", thesisId: null },
      { asset: "Electrolux AB", ticker: "ELUX-A.ST", returnPct: "+10,64%", profitEur: "+9,62 €", totalIncome: "100,00 €", saleDate: "19/11/2026", thesisId: null }
    ],

    // Cartera activa (16 posiciones en MyPortfolio Rankia, precios del 31 de diciembre de 2026)
    openPositions: [
      { name: "Amper, S.A.", ticker: "AMP.MC", weight: "8,33%", value: "898,11 €", returnPct: "+36,69%", isThesis: true, thesisId: "amper" },
      { name: "Atalaya Mining Plc", ticker: "ATYM.L", weight: "6,85%", value: "738,73 €", returnPct: "-14,19%", isThesis: false },
      { name: "Grenergy Renovables", ticker: "GRE.MC", weight: "6,82%", value: "735,04 €", returnPct: "-20,13%", isThesis: true, thesisId: "grenergy-renovables" },
      { name: "OKEA Asa", ticker: "OKEA.OL", weight: "5,94%", value: "640,70 €", returnPct: "+11,27%", isThesis: false },
      { name: "Caltagirone S.p.A.", ticker: "CALT.MI", weight: "5,84%", value: "629,81 €", returnPct: "+4,97%", isThesis: false },
      { name: "Meliá Hotels International", ticker: "MEL.MC", weight: "5,81%", value: "626,72 €", returnPct: "+13,00%", isThesis: false },
      { name: "Pan African Resources PLC", ticker: "PAN.JO", weight: "5,70%", value: "614,56 €", returnPct: "+2,43%", isThesis: true, thesisId: "pan-african-resources" },
      { name: "Wizz Air Holdings", ticker: "WIZZ.L", weight: "5,63%", value: "607,34 €", returnPct: "+7,36%", isThesis: false },
      { name: "Electrolux AB", ticker: "ELUX-A.ST", weight: "5,62%", value: "606,29 €", returnPct: "-0,55%", isThesis: false },
      { name: "Grifols, S.A.", ticker: "GRF.MC", weight: "5,53%", value: "595,92 €", returnPct: "+8,35%", isThesis: false },
      { name: "JPMorgan Chase & Co.", ticker: "JPM", weight: "5,49%", value: "592,06 €", returnPct: "-1,94%", isThesis: false },
      { name: "Douglas AG", ticker: "DOU.F", weight: "5,26%", value: "566,96 €", returnPct: "-3,19%", isThesis: true, thesisId: "douglas-ag" },
      { name: "Moody's Corporation", ticker: "MCO", weight: "5,20%", value: "560,66 €", returnPct: "+14,76%", isThesis: false },
      { name: "Slb N.V.", ticker: "SLB", weight: "5,05%", value: "544,64 €", returnPct: "+2,19%", isThesis: false },
      { name: "TransDigm Group", ticker: "TDG", weight: "4,87%", value: "525,56 €", returnPct: "+3,05%", isThesis: false },
      { name: "Colonial SFL SOCIMI", ticker: "COL.MC", weight: "4,86%", value: "523,93 €", returnPct: "+4,79%", isThesis: true, thesisId: "colonial-sfl" }
    ]
  },

  // 3. Catálogo de Tesis de Inversión Reales de Jaime Danús
  theses: [
    {
      id: "pan-african-resources",
      ticker: "LSE: PAF",
      symbol: "PAF.L",
      company: "Pan African Resources",
      sector: "Materiales / Minería de oro en Sudáfrica y Australia",
      category: "materiales",
      status: "active",
      statusLabel: "COMPRA",
      ratingBadge: "Convicción Media",
      date: "29 de diciembre de 2026",
      updated: "27 de diciembre de 2026",
      currency: "p",
      entryPrice: "98,70 p",
      entryPriceNum: 98.7,
      currentPrice: "95,40 p",
      currentPriceNum: 95.40,
      targetPrice: "143,00 p",
      targetPriceNum: 143,
      upside: "+49,90%",
      horizon: "3 años",
      coverImage: "assets/img/portada-pan-african.webp?v=3",
      coverAlt: "Corte de roca con vetas doradas",
      page: "tesis/pan-african/",
      pdfFile: "documentos/Tesis_06_PanAfrican.pdf",
      summary: "Minera de oro que saca casi la mitad de sus onzas de volver a tratar residuos de minas antiguas. Cuesta menos que cinco de sus seis rivales con el oro al mismo precio. Con el oro de hoy el margen es escaso: compro hasta 100 peniques.",
      simplified: {
        whatTheyDo: "Saca oro en Sudáfrica y Australia de dos formas: excavando en minas y volviendo a tratar los residuos que dejaron minas antiguas, que es más barato.",
        theOpportunity: "El mercado trata a todas las mineras como una apuesta por el oro. Pan African cuesta 5,7 veces su margen previsto y la mediana de seis rivales es 7,5. También hay motivos para el descuento: mucha inversión pendiente y un proceso penal abierto por permisos en Barberton.",
        theTurnaround: "Que el oro no baje de 3.600 $ la onza, que las obras no se pasen de presupuesto y que reponga las reservas que gasta. El primer examen son las cuentas de febrero."
      },
      analysis: {
        pitch: "Ya no tiene deuda neta, saca el 45% de sus onzas de residuos a unos 1.334 $ y se paga menos que casi todas sus rivales. El punto débil es la inversión: la caja libre bajará de 400 a unos 137 M$ este ejercicio.",
        moats: [
          "Residuos: no hay que bajar a una mina, y ha puesto en marcha cuatro plantas desde 2013.",
          "Es un foso estrecho: cubre la mitad del negocio y los residuos baratos se acaban hacia 2034.",
          "No puede subir precios: el del oro se lo dan."
        ],
        valuation: "Flujos de caja con el oro a 4.108 $ desde julio de 2027, una tasa del 8% sin inflación y reservas que se reponen: 143 peniques. Con el oro a 3.640 $ serían 100, y si además no repone reservas, 63. Al múltiplo de sus rivales, 127. Precio máximo de compra: 100 peniques.",
        risks: [
          "Que el oro siga bajando: por debajo de 3.600 $ no queda margen.",
          "Que las obras cuesten más de lo previsto o produzca menos.",
          "El proceso penal de Barberton por permisos ambientales, todavía abierto.",
          "Permisos mineros: el de Mogale vence en 2029."
        ],
        charts: []
      }
    },
    {
      id: "grenergy-renovables",
      ticker: "BME: GRE",
      symbol: "GRE.MC",
      company: "Grenergy Renovables",
      sector: "Energía / Baterías Gigantes BESS & Parques Solares",
      category: "energia",
      status: "active",
      statusLabel: "COMPRA",
      ratingBadge: "Convicción Media-Alta",
      date: "3 de octubre de 2026",
      updated: "23 de diciembre de 2026",
      currency: "€",
      entryPrice: "73,60 €",
      entryPriceNum: 73.60,
      currentPrice: "58,10 €",
      currentPriceNum: 58.10,
      originalTarget: "105–110 €",
      targetPrice: "90,00 € – 95,00 €",
      targetPriceNum: 92.5,
      upside: "+59,21%",
      horizon: "Medio / Largo Plazo (2-3 años)",
      coverImage: "assets/img/portada-grenergy.webp",
      page: "tesis/grenergy/",
      pdfFile: "documentos/Tesis_05_Grenergy.pdf",
      calcFile: "documentos/Calculo_Grenergy.pdf", // explicación del cálculo, 6 páginas
      summary: "Construye baterías gigantes para guardar energía solar y venderla de noche, cuando la electricidad es más cara. La acción ha caído desde octubre por un trimestre flojo, más deuda y varios retrasos. Bajo el precio objetivo, pero mantengo la idea.",
      simplified: {
        whatTheyDo: "Construye y opera grandes parques de energía solar combinados con sistemas masivos de baterías (BESS) capaces de inyectar luz limpia durante las horas nocturnas en Chile, España y otros mercados.",
        theOpportunity: "El mercado se asustó por la deuda utilizada para construir estos proyectos. Sin embargo, el 65% de esa deuda no tiene recurso a la empresa matriz (está garantizada solo por los parques) y el 79% de los ingresos futuros ya está vendido por contrato firmado a 15 años.",
        theTurnaround: "Que los proyectos en construcción entren en funcionamiento a tiempo. La compañía calcula más de 250 M€ de EBITDA anual cuando estén en marcha los que ya opera o construye. Oviedo y Escuderos se han retrasado al tercer trimestre de 2027."
      },
      analysis: {
        pitch: "La deuda neta es de 1.224 M€ y 5,3x EBITDA de los últimos doce meses, pero con la definición de los contratos de deuda el ratio es de 1,8x. En junio, el 65% no tenía recurso a la matriz. El mercado castiga un trimestre sin ventas de proyectos (EBITDA de 14,6 M€, −40,9%), que no cambia el valor de lo que se está construyendo.",
        moats: [
          "Escala pionera en almacenamiento (First-mover BESS): Oasis Atacama es el mayor proyecto BESS de América, con un pipeline de 60 GWh e integración vertical en baterías con CATL y BYD.",
          "Desvinculación de la 'curva de pato' solar: capacidad de inyectar energía nocturna capturando los precios más altos del pool eléctrico.",
          "Contratos tipo peaje y derisking regulatorio: Tollings financieros a 10-12 años y mercados de capacidad (UK a 15 años, Polonia a 17 años) con flujos indexados al IPC.",
          "Track record probado de rotación de activos: 73 proyectos rotados desde 2017 a una media de 1,6x EV/IC, autofinanciando el crecimiento sin diluir al accionista."
        ],
        valuation: "Suma de las Partes con los últimos doce meses (D&C a 8-10x, Energía a 10-13x EV/EBITDA): el negocio actual vale unos 44 €/acción en el caso base y 26 € en el conservador. Al crecimiento le quito un 15% por los retrasos y los tipos. Precio objetivo de 90-95 € (antes, 105-110 €), hacia 2029 y si la compañía cumple su plan; traído a hoy serían unos 70 €. Precio máximo de compra: 64,75 €.",
        risks: [
          "Cuellos de botella logísticos o disrupción en la cadena asiática de contenedores de baterías.",
          "Refinanciación de la deuda corporativa (35% restante con bono verde al 5,0%).",
          "Retrasos o fallos en el calendario de rotación de proyectos maduros."
        ],
        charts: [
          { src: "assets/img/grenergy-renovables_image2.png", caption: "EBITDA 1H26 por división: el 93% procede de Desarrollo & Construcción" },
          { src: "assets/img/grenergy-renovables_image3.png", caption: "Múltiplos de rotación histórica de activos (media 1,6x EV/IC)" }
        ]
      }
    },
    {
      id: "amper",
      ticker: "BME: AMP",
      symbol: "AMP.MC",
      company: "Amper, S.A.",
      sector: "Defensa, Seguridad Nacional & Tecnologías de Uso Dual",
      category: "defensa",
      status: "active",
      statusLabel: "MANTENER",
      ratingBadge: "Convicción Media",
      date: "17 de julio de 2026",
      updated: "30 de diciembre de 2026",
      currency: "€",
      entryPrice: "5,25 € (0,21 € antes del contrasplit)",
      entryPriceNum: 5.25,
      currentPrice: "6,17 €",
      currentPriceNum: 6.17,
      targetPrice: "7,68 €",
      targetPriceNum: 7.68,
      upside: "+24,47%",
      horizon: "2026 - 2028",
      coverImage: "assets/img/portada-amper.webp",
      page: "tesis/amper/",
      pdfFile: "documentos/Tesis_02_Amper.pdf",
      calcFile: "documentos/Calculo_DCF_Amper.pdf", // explicación del DCF, 6 páginas
      summary: "Compañía tecnológica e industrial española en transformación hacia la defensa y las comunicaciones críticas. Ya ha cerrado la compra de Teltronic. El negocio va mejor de lo que esperaba, pero la acción está cerca de máximos y la deuda, en el límite. Mantengo.",
      simplified: {
        whatTheyDo: "Diseña y fabrica redes de telecomunicaciones seguras para cuerpos policiales, emergencias y defensa nacional, junto con grandes estructuras metálicas para parques de energía eólica marina.",
        theOpportunity: "Arrastra el castigo bursátil de su reestructuración de hace una década, mientras que sus competidores europeos de defensa se han revalorizado con fuerza y cotizan a valoraciones que triplican a las de Amper.",
        theTurnaround: "Teltronic ya es de Amper desde el 30 de octubre. Falta demostrar que la suma genera caja: las cuentas de 2026 serán las primeras con Teltronic en el balance."
      },
      analysis: {
        pitch: "Amper arrastraba el descuento de su reestructuración de 2014 y una parte ya se ha cerrado. La directiva cumplió en 2025 (EBITDA de 46 M€ frente a 41 M€ prometidos) y espera cumplir en 2026. Con Teltronic entera, el EBITDA de 2026 rondaría los 75 M€, un año por delante de mi modelo.",
        moats: [
          "Arbitraje de múltiplos disciplinado: adquisición de Teltronic a <9x EBITDA 2025 cuando pares cotizados (Rheinmetall, Thales) cotizan a 17x-27x.",
          "Cartera de pedidos visible: 676,2 M€ en junio de 2026, un 18,2% más que un año antes.",
          "Posicionamiento único en tecnologías de uso dual: comunicaciones de misión crítica (TETRA/LTE/5G) y estructuras para eólica marina / offshore (Navacel).",
          "Financiación mixta de las compras: efectivo, acciones nuevas y un coinversor (COFIDES, con 50 M€)."
        ],
        valuation: "Mi modelo DCF actualizado (WACC del 8,9%) da 7,68 €: 1.111 M€ de valor de empresa con Teltronic, menos 236 M€ de deuda y 117 M€ de otros socios y pagos pendientes, entre 98,7 M de acciones. Supone que Amper cumple su plan de 2028 y que en 2031 cotiza a 11,7x EBITDA. Si los dos supuestos fallan, baja a 5,65 €. Precio máximo de compra: 5,38 €.",
        risks: [
          "Deuda en el límite: unas 2,95x EBITDA con Teltronic, según mi cálculo, frente a un máximo de 3,0x.",
          "Riesgo de dilución accionarial por pagos mixtos en adquisiciones.",
          "Concentración del 87% del Enterprise Value en el valor terminal."
        ],
        charts: [
          { src: "assets/img/amper_image2.png", caption: "Trayectoria de Ingresos y EBITDA: 2025A reportado vs. proyección de mi modelo de julio de 2026" }
        ]
      }
    },
    {
      id: "colonial-sfl",
      ticker: "BME: COL",
      symbol: "COL.MC",
      company: "Colonial SFL, SOCIMI, S.A.",
      sector: "Inmobiliario / Oficinas Prime en Centros Financieros",
      category: "inmobiliario",
      status: "active",
      statusLabel: "COMPRA",
      ratingBadge: "Convicción Media",
      date: "4 de septiembre de 2026",
      updated: "23 de diciembre de 2026",
      currency: "€",
      entryPrice: "5,30 €",
      entryPriceNum: 5.30,
      currentPrice: "5,07 €",
      currentPriceNum: 5.07,
      originalTarget: "6,80–7,50 €",
      targetPrice: "6,40 € – 7,10 €",
      targetPriceNum: 6.75,
      upside: "+33,14%",
      horizon: "12 - 18 meses",
      coverImage: "assets/img/portada-colonial.webp",
      page: "tesis/colonial/",
      pdfFile: "documentos/Tesis_03_Colonial.pdf",
      summary: "Dueña de edificios de oficinas en el centro de París, Madrid y Barcelona. Las rentas suben, la ocupación es del 94% y vende edificios por encima de tasación, pero los tipos más altos encarecen su deuda. Cotiza un 48% por debajo de su valor neto.",
      simplified: {
        whatTheyDo: "Es una sociedad inmobiliaria (SOCIMI) propietaria de torres de oficinas de máxima categoría ubicadas exclusivamente en las mejores calles y distritos financieros de París, Madrid y Barcelona.",
        theOpportunity: "El miedo indiscriminado al teletrabajo hizo que la bolsa castigara a todas las oficinas por igual. Sin embargo, las grandes empresas están abandonando los polígonos lejanos para mudarse justo a los edificios céntricos y modernos de Colonial.",
        theTurnaround: "Las ventas de edificios (529 M€, por encima de tasación) demuestran que el valor es real. El BCE ha subido los tipos en vez de bajarlos, así que el descuento puede tardar más en cerrarse. Mientras tanto, el dividendo da cerca de un 6%."
      },
      analysis: {
        pitch: "El mercado trata como oficinas genéricas una cartera que está en el centro de tres capitales. Rentas de 311 M€ hasta septiembre (+5%) y beneficio previsto de 0,39-0,41 € por acción en 2028, mantenido pese a la deuda más cara. Los edificios tendrían que bajar un 24% para que la deuda llegara al 50% de su valor.",
        moats: [
          "Localizaciones insustituibles en centros financieros europeos (CBD) con escasez estructural de suelo.",
          "Inquilinos de máxima solvencia: aceleración de demanda tecnológica e IA (representa el 30% de los nuevos contratos en 1S26).",
          "Poder de fijación de precios (Pricing Power): los contratos nuevos suben un 7% en el grupo y un 16% en París.",
          "Asignación de capital pro-accionista: desinversiones cerradas por encima de tasación (529 M€ con prima), recompra de 48 M€ y dividendo de 0,32 € (~6%)."
        ],
        valuation: "Valor neto (EPRA NTA) de 9,82 €/acción en junio de 2026. Aplico un descuento del 28-35%, cinco puntos más que en septiembre, por el coste y el nivel de la deuda. Rango objetivo de 6,40-7,10 € (antes, 6,80-7,50 €). Precio máximo de compra: 5,06 €.",
        risks: [
          "Refinanciación más cara: la deuda cuesta hoy un 2,0% y la compañía espera un 3,2% en 2028.",
          "Riesgo de ejecución en la nueva expansión en el CBD de Berlín.",
          "Persistencia temporal de vacantes en entregas recientes (Madnum, Haussmann)."
        ],
        charts: [
          { src: "assets/img/colonial-sfl_image2.png", caption: "Análisis de Sensibilidad de Covenants: margen del 26,6% calculado en septiembre; con datos de noviembre es del 24%" }
        ]
      }
    },
    {
      id: "douglas-ag",
      ticker: "XETRA: DOU",
      symbol: "DOU.F",
      company: "Douglas AG",
      sector: "Consumo / Retail Especializado Belleza Premium",
      category: "consumo",
      status: "active",
      statusLabel: "COMPRA",
      ratingBadge: "Convicción Media",
      date: "21 de septiembre de 2026",
      updated: "23 de diciembre de 2026",
      currency: "€",
      entryPrice: "7,04 €",
      entryPriceNum: 7.04,
      currentPrice: "6,98 €",
      currentPriceNum: 6.98,
      originalTarget: "16,08 €",
      targetPrice: "12,93 €",
      targetPriceNum: 12.93,
      upside: "+85,24%",
      horizon: "2 - 3 años",
      coverImage: "assets/img/portada-douglas.webp",
      page: "tesis/douglas/",
      pdfFile: "documentos/Tesis_04_Douglas.pdf",
      summary: "La mayor cadena de perfumerías premium de Europa (23% de cuota, 1.979 tiendas y 64 millones de socios). Cerró el año dentro de su guía rebajada, pero prevé ganar menos margen en 2026/27. Bajo el precio objetivo y la convicción; mantengo la compra.",
      simplified: {
        whatTheyDo: "Venta de fragancias, cosmética y cuidado personal premium a través de 1.979 perfumerías en 22 países de Europa y de una tienda online que ya supone un tercio de las ventas.",
        theOpportunity: "El margen bruto ha caído hasta el 43,2% por la competencia y las promociones, y la guía para 2026/27 quedó por debajo de lo que esperaba el mercado. La acción tocó 5,65 € el 9 de diciembre.",
        theTurnaround: "Que el margen deje de caer. La inversión ya ha bajado a unos 130 M€ y la deuda está en 3,1x EBITDA. El nuevo consejero delegado presenta su estrategia entre abril y junio de 2027."
      },
      analysis: {
        pitch: "Se paga algo más de 4x EBITDA por el líder europeo de la perfumería premium. El mercado trata la caída del margen como permanente. Yo la descuento entera durante cinco años y supongo que después se recupera la mitad; si no se recupera nada, mi valor es de 11,37 €.",
        moats: [
          "Liderazgo absoluto de escala: 23% de cuota en el mercado continental europeo (frente al 12% de su principal rival Sephora).",
          "Activo de datos masivo con Beauty Card: más de 64 millones de socios fidelizados con algoritmos de compra y personalización irreplicables para competidores pequeños.",
          "Escala omnicanal: 1.979 tiendas físicas en 22 países combinadas con una potente plataforma e-commerce.",
          "Generación de caja: 123 M€ para el accionista en 2025/26, de los que 39 M€ vienen de financiar más a proveedores."
        ],
        valuation: "Ajuste sobre mi modelo DCF de septiembre (WACC del 9,22%) con el punto medio de la guía 2026/27: valor de empresa de 3.590 M€ menos 2.185 M€ de deuda con alquileres y minoritarios. Precio objetivo de 12,93 € (antes, 16,08 €). Con un 30% menos de caja serían 3,02 €. Precio máximo de compra: 9,05 €.",
        risks: [
          "Que la compañía rebaje la guía de 2026/27 o que la deuda pase de 3,5x EBITDA.",
          "Competencia con el balance de un gigante de lujo (Sephora / LVMH).",
          "Posible venta del 57,7% en manos del fondo de private equity CVC Capital Partners."
        ],
        charts: [
          { src: "assets/img/douglas-ag_image2.png", caption: "Mapa competitivo de distribuidores de belleza en Europa" },
          { src: "assets/img/douglas-ag_image3.png", caption: "Trayectoria del ratio de apalancamiento: previsión de septiembre de 2026" },
          { src: "assets/img/douglas-ag_image4.png", caption: "Ventas, EBITDA y evolución del margen operativo 2024A-2028e (previsión de septiembre de 2026)" }
        ]
      }
    }
  ],

  // 4. Actualidad & Cobertura de Mercado (Actualidad Económica & Noticias Tesis)
  marketNews: {
    lastUpdated: "31 de diciembre de 2026",
    macro: [
      {
        id: "news-macro-1",
        date: "30 dic 2026",
        source: "Europa Press / Infobae",
        url: "https://www.infobae.com/america/agencias/2026/12/30/el-ibex-35-fia-los-19600-puntos-a-la-ultima-jornada-del-ano-con-el-crudo-en-87-dolares-el-barril/",
        ticker: "Bolsa España",
        company: "IBEX 35",
        title: "El IBEX 35 cierra en 19.568,1 puntos (+0,08 %) y suma nueve sesiones seguidas al alza",
        summary: "A falta de la última sesión del año, sube un 13,06 % en 2026, sin contar dividendos. El Brent baja un 2,53 %, hasta 87,1 dólares por barril.",
        badge: "Novena subida",
        badgeType: "positive"
      },
      {
        id: "news-macro-2",
        date: "30 dic 2026",
        source: "CNBC",
        url: "https://www.cnbc.com/2026/12/29/stock-market-today-live-updates.html",
        ticker: "Wall Street",
        company: "S&P 500",
        title: "El S&P 500 cae un 0,84 % (7.331,44) en su tercera bajada seguida, por las tecnológicas",
        summary: "El Nasdaq Composite baja un 0,83 % y el Dow Jones, un 0,98 %. Las actas de la Reserva Federal, publicadas ese día, muestran que casi todos sus miembros ven riesgo de más inflación.",
        badge: "S&P −0,84 %",
        badgeType: "neutral"
      },
      {
        id: "news-macro-3",
        date: "30 dic 2026",
        source: "INE",
        url: "https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176802&menu=ultiDatos&idp=1254735976607",
        ticker: "Inflación",
        company: "España",
        title: "La inflación baja al 3,5 % en diciembre, cinco décimas menos que en noviembre",
        summary: "Es el dato adelantado del INE. La subyacente, que no cuenta la energía ni los alimentos frescos, se mantiene en el 2,6 %.",
        badge: "IPC 3,5 %",
        badgeType: "macro"
      }
    ],
    theses: [
      {
        id: "news-theses-1",
        date: "30 dic 2026",
        source: "Empresa Exterior",
        url: "https://empresaexterior.com/amper-se-adjudica-un-contrato-de-28-75-millones-de-euros-para-mantener-las-comunicaciones-del-transporte-de-nu/",
        ticker: "BME: AMP",
        company: "Amper",
        title: "Amper mantendrá las comunicaciones de los autobuses de Nueva York por 28,75 M€",
        summary: "Son cinco años de mantenimiento, hasta 2032, a cargo de PowerTrunk, la filial de Teltronic en Estados Unidos. Un día antes se conoció otro contrato de Teltronic en Omán, de 6 M€.",
        badge: "28,75 M€",
        badgeType: "positive"
      },
      {
        id: "news-theses-2",
        date: "30 dic 2026",
        source: "Redimin",
        url: "https://redimin.cl/parque-solar-gran-teno-arriesga-multas-de-10-483-millones-por-cuatro-infracciones-ambientales",
        ticker: "BME: GRE",
        company: "Grenergy Renovables",
        title: "Chile abre un expediente ambiental al parque solar Gran Teno, de Grenergy, con cuatro cargos",
        summary: "La multa máxima sería de 10.483 millones de pesos chilenos, unos 9,9 M€. No es una sanción firme: la empresa puede presentar un plan de cumplimiento o alegaciones. El expediente no obliga por sí solo a parar el parque.",
        badge: "Expediente abierto",
        badgeType: "neutral"
      },
      {
        id: "news-theses-3",
        date: "28 dic 2026",
        source: "El Inmobiliario mes a mes",
        url: "https://elinmobiliariomesames.com/oficinas/banca-march-compra-a-colonial-sfl-la-sede-del-grupo-vocento-en-madrid/",
        ticker: "BME: COL",
        company: "Colonial SFL",
        title: "Banca March es el comprador del edificio de Colonial en Josefa Valcárcel 40 bis, la sede de Vocento en Madrid",
        summary: "Son más de 8.800 m² sobre rasante. Es la venta comunicada el 23 de diciembre, con la que Colonial alcanzó 529 M€ en desinversiones.",
        badge: "529 M€ vendidos",
        badgeType: "positive"
      },
      {
        id: "news-theses-4",
        date: "28 dic 2026",
        source: "wallstreet-online",
        url: "https://www.wallstreet-online.de/nachricht/21892572-news-ueberblick-douglas-aktie-steckt-juengsten-schlagzeilen",
        ticker: "XETRA: DOU",
        company: "Douglas AG",
        title: "Una sociedad vinculada al consejero de vigilancia Henning Kreke sigue comprando acciones de Douglas",
        summary: "Lobelia Lux compró 34.535,82 € el 22 de diciembre, a 6,91 € por acción, tras otras compras ese mes. Son importes pequeños para la compañía. La acción pierde alrededor de un 45 % en el año.",
        badge: "Compra de un consejero",
        badgeType: "neutral"
      }
    ]
  },

  quotesUpdatedAt: "2026-12-31T10:04:14+00:00",

  marketTicker: [
    {
      id: "ibex35",
      symbol: "^IBEX",
      name: "IBEX 35",
      type: "index",
      badge: "ÍNDICE",
      price: "19.463,50 pts",
      priceNum: 19463.50,
      changePct: "-0,53%",
      isPositive: false,
      currency: "pts"
    },
    {
      id: "sp500",
      symbol: "^GSPC",
      name: "S&P 500",
      type: "index",
      badge: "ÍNDICE",
      price: "7.331,44 pts",
      priceNum: 7331.44,
      changePct: "-0,84%",
      isPositive: false,
      currency: "pts"
    },
    {
      id: "stoxx50",
      symbol: "^STOXX50E",
      name: "Euro Stoxx 50",
      type: "index",
      badge: "ÍNDICE",
      price: "6.311,32 pts",
      priceNum: 6311.32,
      changePct: "+0,23%",
      isPositive: true,
      currency: "pts"
    },
    {
      id: "nasdaq100",
      symbol: "^NDX",
      name: "Nasdaq 100",
      type: "index",
      badge: "ÍNDICE",
      price: "27.555,18 pts",
      priceNum: 27555.18,
      changePct: "-0,72%",
      isPositive: false,
      currency: "pts"
    },
    {
      id: "grenergy",
      symbol: "GRE.MC",
      name: "Grenergy ($GRE)",
      type: "thesis",
      badge: "TESIS",
      thesisId: "grenergy",
      price: "58,10 €",
      priceNum: 58.10,
      changePct: "+0,00%",
      isPositive: true,
      currency: "€"
    },
    {
      id: "amper",
      symbol: "AMP.MC",
      name: "Amper ($AMP)",
      type: "thesis",
      badge: "TESIS",
      thesisId: "amper",
      price: "6,17 €",
      priceNum: 6.17,
      changePct: "+1,31%",
      isPositive: true,
      currency: "€"
    },
    {
      id: "colonial",
      symbol: "COL.MC",
      name: "Colonial ($COL)",
      type: "thesis",
      badge: "TESIS",
      thesisId: "colonial",
      price: "5,07 €",
      priceNum: 5.07,
      changePct: "-0,98%",
      isPositive: false,
      currency: "€"
    },
    {
      id: "douglas",
      symbol: "DOU.F",
      name: "Douglas ($DOU)",
      type: "thesis",
      badge: "TESIS",
      thesisId: "douglas",
      price: "6,98 €",
      priceNum: 6.98,
      changePct: "+1,01%",
      isPositive: true,
      currency: "€"
    },
    {
      id: "pan-african",
      symbol: "PAF.L",
      name: "Pan African ($PAF)",
      type: "thesis",
      badge: "TESIS",
      thesisId: "pan-african-resources",
      price: "95,40 p",
      priceNum: 95.40,
      changePct: "+0,00%",
      isPositive: true,
      currency: "p"
    }
  ]
};
