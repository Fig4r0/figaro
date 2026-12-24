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

  // 2. Track Record (MyPortfolio Rankia — TWR al cierre del 23 dic 2026, posiciones a las 12:33 del 24 dic 2026)
  trackRecord: {
    rankiaPublicUrl: "https://myportfolio.rankia.com/portfolios/public/64ae6d6b-8717-4959-add8-2eddeb9287eb?cmp=1&metric=twr&tab=posiciones",
    stats: {
      period: "2 oct 2026 – 23 dic 2026",
      alpha: "+7,11%", // puntos porcentuales frente al ETF en dólares
      alphaBenchmark: "Vanguard S&P 500 ETF (USD, con dividendos)",
      portfolioReturn: "+2,86%",
      benchmarkReturn: "-4,25%",
      mwr: "+2,95%",
      totalValue: "10.548,89 €",
      investedCapital: "9.851,03 € (92,71%)",
      cashWeight: "774,90 € (7,29%)",
      realizedProfit: "+182,32 €",
      openPositionsCount: "16 Posiciones Activas"
    },

    // Rentabilidad acumulada diaria (%): TWR de Rankia y VOO en dólares con dividendos (Yahoo Finance)
    chart: {
      labels: ["2 oct", "5 oct", "6 oct", "7 oct", "8 oct", "9 oct", "12 oct", "13 oct", "14 oct", "15 oct", "16 oct", "19 oct", "20 oct", "21 oct", "22 oct", "23 oct", "26 oct", "27 oct", "28 oct", "29 oct", "30 oct", "2 nov", "3 nov", "4 nov", "5 nov", "6 nov", "9 nov", "10 nov", "11 nov", "12 nov", "13 nov", "16 nov", "17 nov", "18 nov", "19 nov", "20 nov", "23 nov", "24 nov", "25 nov", "26 nov", "27 nov", "30 nov", "1 dic", "2 dic", "3 dic", "4 dic", "7 dic", "8 dic", "9 dic", "10 dic", "11 dic", "14 dic", "15 dic", "16 dic", "17 dic", "18 dic", "21 dic", "22 dic", "23 dic"],
      portfolioData: [0.02, 1.06, 2.11, 0.77, -0.09, 1.76, 2.3, 1.65, 1.07, 1.27, 2.25, 0.67, 0.97, 1.39, -0.62, -1.07, 0.34, 2.54, 1.78, 2.93, 1.67, 4.17, 4.77, 6.89, 5.64, 6.12, 7.89, 7.49, 7.8, 6.85, 6.02, 5.34, 3.72, 1.41, -1.0, -4.01, -1.65, -2.45, -2.67, -1.14, 0.0, -0.04, 0.79, 0.81, -0.01, -0.05, -0.21, -0.41, -0.1, -1.26, -2.24, -2.76, -2.74, -2.96, -0.86, 0.95, 1.23, 1.66, 2.86],
      benchmarkData: [0.0, 0.68, 1.22, 0.96, 0.53, 1.14, 1.07, 1.08, -0.02, 0.27, -0.84, -0.42, -0.1, 0.45, -0.74, -1.27, -0.58, 0.0, 0.33, -0.03, -1.8, -2.29, -1.98, -0.39, -4.74, -4.46, -2.21, -2.55, -1.3, -1.63, -2.0, -3.86, -4.85, -5.12, -7.0, -10.18, -6.17, -6.62, -6.88, -6.88, -5.34, -4.9, -3.99, -4.01, -3.97, -5.39, -6.31, -5.89, -5.86, -8.59, -8.35, -9.4, -10.53, -9.57, -6.58, -5.21, -4.66, -5.03, -4.25]
    },

    // Ventas totales y parciales
    closedPositions: [
      { asset: "Wasko S.A.", ticker: "WAS.WA", returnPct: "+23,83%", profitEur: "+166,81 €", totalIncome: "866,82 €", closeDate: "21/12/2026", thesisId: null, status: "Posición cerrada" },
      { asset: "Forvia SE", ticker: "FRVIA.PA", returnPct: "-5,99%", profitEur: "-41,93 €", totalIncome: "658,07 €", closeDate: "16/12/2026", thesisId: null, status: "Posición cerrada" },
      { asset: "Amper, S.A.", ticker: "AMP.MC", returnPct: "+0,07%", profitEur: "+0,23 €", totalIncome: "340,00 €", closeDate: "01/12/2026", thesisId: "amper", status: "Venta parcial" },
      { asset: "Grenergy Renovables", ticker: "GRE.MC", returnPct: "-29,62%", profitEur: "-33,67 €", totalIncome: "80,00 €", closeDate: "01/12/2026", thesisId: "grenergy-renovables", status: "Venta parcial" },
      { asset: "OKEA Asa", ticker: "OKEA.OL", returnPct: "+7,80%", profitEur: "+5,79 €", totalIncome: "80,00 €", closeDate: "01/12/2026", thesisId: null, status: "Venta parcial" },
      { asset: "Atalaya Mining Plc", ticker: "ATYM.L", returnPct: "-27,18%", profitEur: "-37,32 €", totalIncome: "100,00 €", closeDate: "19/11/2026", thesisId: null, status: "Venta parcial" },
      { asset: "JPMorgan Chase & Co.", ticker: "JPM", returnPct: "-1,07%", profitEur: "-3,01 €", totalIncome: "279,00 €", closeDate: "19/11/2026", thesisId: null, status: "Venta parcial" },
      { asset: "Douglas AG", ticker: "DOU.F", returnPct: "+0,69%", profitEur: "+0,69 €", totalIncome: "100,00 €", closeDate: "19/11/2026", thesisId: "douglas-ag", status: "Venta parcial" },
      { asset: "Acciona, S.A.", ticker: "ANA.MC", returnPct: "-10,35%", profitEur: "-62,08 €", totalIncome: "537,92 €", closeDate: "19/11/2026", thesisId: null, status: "Posición cerrada" },
      { asset: "Wizz Air Holdings", ticker: "WIZZ.L", returnPct: "+6,23%", profitEur: "+11,03 €", totalIncome: "188,00 €", closeDate: "19/11/2026", thesisId: null, status: "Venta parcial" },
      { asset: "Meliá Hotels International", ticker: "MEL.MC", returnPct: "+10,16%", profitEur: "+4,61 €", totalIncome: "50,00 €", closeDate: "19/11/2026", thesisId: null, status: "Venta parcial" },
      { asset: "Electrolux AB", ticker: "ELUX-A.ST", returnPct: "+10,64%", profitEur: "+9,62 €", totalIncome: "100,00 €", closeDate: "19/11/2026", thesisId: null, status: "Venta parcial" },
      { asset: "Burelle S.A.", ticker: "BUR.PA", returnPct: "-11,65%", profitEur: "-75,75 €", totalIncome: "574,25 €", closeDate: "15/10/2026", thesisId: null, status: "Posición cerrada" }
    ],

    // Cartera activa (16 posiciones en MyPortfolio Rankia, precios del 24 de diciembre de 2026, 12:33)
    openPositions: [
      { name: "Amper, S.A.", ticker: "AMP.MC", weight: "7,94%", value: "843,72 €", returnPct: "+28,41%", isThesis: true, thesisId: "amper" },
      { name: "Grenergy Renovables", ticker: "GRE.MC", weight: "6,86%", value: "728,75 €", returnPct: "-20,81%", isThesis: true, thesisId: "grenergy-renovables" },
      { name: "Atalaya Mining Plc", ticker: "ATYM.L", weight: "6,54%", value: "695,42 €", returnPct: "-19,22%", isThesis: false },
      { name: "Pan African Resources PLC", ticker: "PAN.JO", weight: "6,01%", value: "639,09 €", returnPct: "+6,52%", isThesis: false },
      { name: "Meliá Hotels International", ticker: "MEL.MC", weight: "5,97%", value: "634,85 €", returnPct: "+14,47%", isThesis: false },
      { name: "Wizz Air Holdings", ticker: "WIZZ.L", weight: "5,77%", value: "613,10 €", returnPct: "+8,38%", isThesis: false },
      { name: "Caltagirone S.p.A.", ticker: "CALT.MI", weight: "5,72%", value: "607,61 €", returnPct: "+1,27%", isThesis: false },
      { name: "OKEA Asa", ticker: "OKEA.OL", weight: "5,71%", value: "607,21 €", returnPct: "+5,46%", isThesis: false },
      { name: "Electrolux AB", ticker: "ELUX-A.ST", weight: "5,71%", value: "606,45 €", returnPct: "-0,52%", isThesis: false },
      { name: "JPMorgan Chase & Co.", ticker: "JPM", weight: "5,56%", value: "591,14 €", returnPct: "-2,09%", isThesis: false },
      { name: "Grifols, S.A.", ticker: "GRF.MC", weight: "5,38%", value: "571,92 €", returnPct: "+3,99%", isThesis: false },
      { name: "Moody's Corporation", ticker: "MCO", weight: "5,29%", value: "561,95 €", returnPct: "+15,02%", isThesis: false },
      { name: "Douglas AG", ticker: "DOU.F", weight: "5,26%", value: "558,83 €", returnPct: "-4,58%", isThesis: true, thesisId: "douglas-ag" },
      { name: "Slb N.V.", ticker: "SLB", weight: "5,03%", value: "534,18 €", returnPct: "+0,22%", isThesis: false },
      { name: "TransDigm Group", ticker: "TDG", weight: "4,99%", value: "530,30 €", returnPct: "+3,98%", isThesis: false },
      { name: "Colonial SFL SOCIMI", ticker: "COL.MC", weight: "4,95%", value: "526,51 €", returnPct: "+5,30%", isThesis: true, thesisId: "colonial-sfl" }
    ]
  },

  // 3. Catálogo de Tesis de Inversión Reales de Jaime Danús
  theses: [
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
      date: "Octubre 2026",
      updated: "23 de diciembre de 2026",
      currency: "€",
      entryPrice: "73,60 €",
      entryPriceNum: 73.60,
      currentPrice: "57,90 €",
      currentPriceNum: 57.90,
      targetPrice: "90,00 € – 95,00 €",
      targetPriceNum: 92.5,
      upside: "+59,76%",
      horizon: "Medio / Largo Plazo (2-3 años)",
      coverImage: "assets/img/portada-grenergy.webp",
      page: "tesis/grenergy/",
      pdfFile: "documentos/Tesis_05_Grenergy.pdf",
      summary: "Construye baterías gigantes para guardar energía solar y venderla de noche, cuando la electricidad es más cara. La acción ha caído desde octubre por un trimestre flojo, más deuda y varios retrasos. Bajo el precio objetivo, pero mantengo la idea.",
      simplified: {
        whatTheyDo: "Construye y opera grandes parques de energía solar combinados con sistemas masivos de baterías (BESS) capaces de inyectar luz limpia durante las horas nocturnas en Chile, España y otros mercados.",
        theOpportunity: "El mercado se asustó por la deuda utilizada para construir estos proyectos. Sin embargo, el 65% de esa deuda no tiene recurso a la empresa matriz (está garantizada solo por los parques) y el 79% de los ingresos futuros ya está vendido por contrato firmado a 15 años.",
        theTurnaround: "Que los proyectos en construcción entren en funcionamiento a tiempo. La compañía calcula más de 250 M€ de EBITDA anual cuando estén en marcha los que ya opera o construye. Oviedo y Escuderos se han retrasado al tercer trimestre de 2027."
      },
      analysis: {
        pitch: "La deuda neta es de 1.224 M€ y 5,1x EBITDA, pero con la definición de los contratos de deuda el ratio es de 1,8x. En junio, el 65% no tenía recurso a la matriz. El mercado castiga un trimestre sin ventas de proyectos (EBITDA de 14,6 M€, −40,9%), que no cambia el valor de lo que se está construyendo.",
        moats: [
          "Escala pionera en almacenamiento (First-mover BESS): Oasis Atacama es el mayor proyecto BESS de América, con un pipeline de 63 GWh e integración vertical en baterías con CATL y BYD.",
          "Desvinculación de la 'curva de pato' solar: capacidad de inyectar energía nocturna capturando los precios más altos del pool eléctrico.",
          "Contratos tipo peaje y derisking regulatorio: Tollings financieros a 10-12 años y mercados de capacidad (UK a 15 años, Polonia a 17 años) con flujos indexados al IPC.",
          "Track record probado de rotación de activos: 73 proyectos rotados desde 2017 a una media de 1,6x EV/IC, autofinanciando el crecimiento sin diluir al accionista."
        ],
        valuation: "Suma de las Partes con los últimos doce meses (D&C a 8-10x, Energía a 10-13x EV/EBITDA): el negocio actual vale unos 44 €/acción en el caso base y 26 € en el conservador. Al crecimiento le quito un 15% por los retrasos y los tipos. Precio objetivo de 90-95 € (antes, 105-110 €). Precio máximo de compra: 64,75 €.",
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
      updated: "23 de diciembre de 2026",
      currency: "€",
      entryPrice: "5,25 € (0,21 € antes del contrasplit)",
      entryPriceNum: 5.25,
      currentPrice: "5,78 €",
      currentPriceNum: 5.78,
      targetPrice: "7,00 €",
      targetPriceNum: 7.0,
      upside: "+21,11%",
      horizon: "2026 - 2028",
      coverImage: "assets/img/portada-amper.webp",
      page: "tesis/amper/",
      pdfFile: "documentos/Tesis_02_Amper.pdf",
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
        valuation: "Ajuste sobre mi modelo DCF de julio (WACC del 8,12%): valor de empresa de 924,9 M€, menos 236,2 M€ de deuda con Teltronic incluida y 91,2 M€ de minoritarios, entre 98,7 M de acciones. El modelo da 6,05 €. Pongo el objetivo en 7,00 €, que supone pagar 13,6x el EBITDA de 2026 con Teltronic (antes, 7,68 € tras ajustar el contrasplit de 1 por 25). Precio máximo de compra: 4,90 €.",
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
      currentPrice: "5,10 €",
      currentPriceNum: 5.10,
      targetPrice: "6,40 € – 7,10 €",
      targetPriceNum: 6.75,
      upside: "+32,35%",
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
      currentPrice: "6,88 €",
      currentPriceNum: 6.88,
      targetPrice: "12,93 €",
      targetPriceNum: 12.93,
      upside: "+87,94%",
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
    lastUpdated: "23 de diciembre de 2026",
    macro: [
      {
        id: "news-macro-1",
        date: "23 dic 2026",
        source: "El Español / Invertia",
        url: "https://www.elespanol.com/invertia/mercados/20261223/ibex-bolsa-directo-hoy-cotizaciones-noticias-tiempo-real/1003744504869_10.html",
        ticker: "Bolsa España",
        company: "IBEX 35",
        title: "El IBEX 35 sube un 0,85 % y cierra en torno a 19.465 puntos, su quinta sesión seguida al alza",
        summary: "Es la última sesión completa de la semana de Navidad. El martes había subido un 0,84 %, hasta los 19.300 puntos.",
        badge: "Quinta subida",
        badgeType: "positive"
      },
      {
        id: "news-macro-2",
        date: "22 dic 2026",
        source: "CNBC",
        url: "https://www.cnbc.com/2026/12/21/stock-market-today-live-updates.html",
        ticker: "Wall Street",
        company: "S&P 500",
        title: "El S&P 500 cae un 0,42 % (7.318,07) y corta una racha de cuatro subidas por la caída de los fabricantes de chips",
        summary: "El índice de semiconductores perdió un 4,57 % y Nvidia un 4,6 %, tras aprobar el Congreso límites a la venta de chips avanzados a China. Aun así, subieron 309 valores del índice.",
        badge: "Chips −4,57 %",
        badgeType: "neutral"
      },
      {
        id: "news-macro-3",
        date: "17 dic 2026",
        source: "Banco Central Europeo",
        url: "https://www.ecb.europa.eu/press/press_conference/monetary-policy-statement/2026/html/ecb.is261217~6ec8abb070.es.html",
        ticker: "Política Monetaria",
        company: "BCE",
        title: "El BCE sube los tipos 25 p.b. y deja la facilidad de depósito en el 2,75 % por la persistencia del choque energético",
        summary: "El Consejo de Gobierno eleva los tres tipos oficiales en la penúltima reunión de Lagarde y mantiene que decidirá reunión a reunión según los datos. La próxima cita es el 4 de febrero.",
        badge: "Tipos 2,75 %",
        badgeType: "macro"
      }
    ],
    theses: [
      {
        id: "news-theses-1",
        date: "23 dic 2026",
        source: "Bolsamanía",
        url: "https://www.bolsamania.com/noticias/empresas/colonial-alcanza-529-millones-euros-desinversiones-6-encima-objetivo--24499780.html",
        ticker: "BME: COL",
        company: "Colonial SFL",
        title: "Colonial alcanza 529 M€ en desinversiones, un 6 % por encima de su objetivo inicial",
        summary: "Suma el edificio de Josefa Valcárcel 40 bis, en Madrid. Más de 517 M€ están cerrados y 12 M€ comprometidos. La compañía habla de prima sobre tasación, sin dar el porcentaje. El programa ampliado llega a 700 M€.",
        badge: "529 M€ vendidos",
        badgeType: "positive"
      },
      {
        id: "news-theses-2",
        date: "22 dic 2026",
        source: "Bolsamanía",
        url: "https://www.bolsamania.com/noticias/empresas/amper-firma-contratos-por-105-millones-para-el-suministro-de-equipos-al-eurofighter--24493045.html",
        ticker: "BME: AMP",
        company: "Amper",
        title: "Amper firma contratos por 10,5 M€ para suministrar equipos eléctricos al Eurofighter",
        summary: "Incluyen la fabricación en serie de unidades de control de generadores para aviones de tres países. La acción cerró ese día en 5,10 € y el 23 de diciembre en 5,50 €.",
        badge: "10,5 M€",
        badgeType: "positive"
      },
      {
        id: "news-theses-3",
        date: "22 dic 2026",
        source: "BNamericas",
        url: "https://bnamericas.com/es/noticias/grenergy-busca-aprobacion-ambiental-para-hibrido-solar-con-baterias-de-us230-millones-en-chile",
        ticker: "BME: GRE",
        company: "Grenergy Renovables",
        title: "Grenergy pide la aprobación ambiental de Carrizalillo, un proyecto solar con baterías en Atacama",
        summary: "Prevé 188 MW solares y 150 MW / 900 MWh de almacenamiento, con una inversión de unos 227 M$. Es un trámite inicial: el proyecto todavía no está en construcción.",
        badge: "900 MWh en trámite",
        badgeType: "neutral"
      },
      {
        id: "news-theses-4",
        date: "9 dic 2026",
        source: "Douglas Group (comunicado)",
        url: "https://menafn.com/1112090233/DOUGLAS-Group-Closes-FY-202526-In-Line-With-Guidance-E-Commerce-Is-Gaining-Momentum",
        ticker: "XETRA: DOU",
        company: "Douglas AG",
        title: "Douglas cierra el ejercicio 2025/26 dentro de la guía revisada: ventas de 4.600 M€ (+0,6 %) y flujo de caja libre de 474,6 M€ (+3,0 %)",
        summary: "El EBITDA ajustado cae un 9,6 % hasta 694,8 M€ (margen del 15,1 % frente al 16,8 %) y el apalancamiento queda en 3,1x. Para 2026/27 prevé un margen EBIT ajustado del 3,5 % al 6,0 %, frente al 6,6 % de este año.",
        badge: "Resultados FY 25/26",
        badgeType: "neutral"
      }
    ]
  },

  quotesUpdatedAt: "2026-12-24T11:35:25+00:00",

  marketTicker: [
    {
      id: "ibex35",
      symbol: "^IBEX",
      name: "IBEX 35",
      type: "index",
      badge: "ÍNDICE",
      price: "19.523,60 pts",
      priceNum: 19523.60,
      changePct: "+0,30%",
      isPositive: true,
      currency: "pts"
    },
    {
      id: "sp500",
      symbol: "^GSPC",
      name: "S&P 500",
      type: "index",
      badge: "ÍNDICE",
      price: "7.378,44 pts",
      priceNum: 7378.44,
      changePct: "+0,40%",
      isPositive: true,
      currency: "pts"
    },
    {
      id: "stoxx50",
      symbol: "^STOXX50E",
      name: "Euro Stoxx 50",
      type: "index",
      badge: "ÍNDICE",
      price: "6.241,50 pts",
      priceNum: 6241.50,
      changePct: "+1,11%",
      isPositive: true,
      currency: "pts"
    },
    {
      id: "nasdaq100",
      symbol: "^NDX",
      name: "Nasdaq 100",
      type: "index",
      badge: "ÍNDICE",
      price: "27.865,04 pts",
      priceNum: 27865.04,
      changePct: "+1,22%",
      isPositive: true,
      currency: "pts"
    },
    {
      id: "grenergy",
      symbol: "GRE.MC",
      name: "Grenergy ($GRE)",
      type: "thesis",
      badge: "TESIS",
      thesisId: "grenergy",
      price: "57,90 €",
      priceNum: 57.90,
      changePct: "+0,35%",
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
      price: "5,78 €",
      priceNum: 5.78,
      changePct: "+5,09%",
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
      price: "5,10 €",
      priceNum: 5.10,
      changePct: "+0,39%",
      isPositive: true,
      currency: "€"
    },
    {
      id: "douglas",
      symbol: "DOU.F",
      name: "Douglas ($DOU)",
      type: "thesis",
      badge: "TESIS",
      thesisId: "douglas",
      price: "6,88 €",
      priceNum: 6.88,
      changePct: "-0,58%",
      isPositive: false,
      currency: "€"
    }
  ]
};
