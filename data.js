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

  // 2. Track Record Real (MyPortfolio Rankia — actualizado 18 diciembre 2026)
  trackRecord: {
    rankiaPublicUrl: "https://myportfolio.rankia.com/portfolios/public/64ae6d6b-8717-4959-add8-2eddeb9287eb?cmp=1&metric=twr&tab=posiciones",
    stats: {
      period: "2 oct 2026 – 18 dic 2026",
      alpha: "+6,14%", // +6,1 p.p. vs benchmark (-5,21%)
      alphaBenchmark: "Vanguard S&P 500 ETF (con dividendos)",
      portfolioReturn: "+0,93%",
      benchmarkReturn: "-5,21%",
      mwr: "+1,00%",
      totalValue: "10.356,57 €",
      initialCapital: "10.000,00 €",
      investedCapital: "9.848,50 € (95,09%)",
      cashWeight: "508,07 € (4,91%)",
      realizedProfit: "+83,13 €",
      bestRealizedTrade: "+44,52% (XP Inc.)",
      openPositionsCount: "16 Posiciones Activas"
    },
    
    // Evolución de rentabilidad acumulada (%) del 2 de octubre al 18 de diciembre de 2026 (Datos Oficiales MyPortfolio Rankia)
    chart: {
      labels: ["2 oct", "5 oct", "8 oct", "12 oct", "15 oct", "16 oct", "19 oct", "21 oct", "23 oct", "26 oct", "28 oct", "30 oct", "2 nov", "4 nov", "6 nov", "9 nov", "11 nov", "13 nov", "16 nov", "18 nov", "20 nov", "24 nov", "26 nov", "27 nov", "30 nov", "18 dic"],
      portfolioData: [0.0, 1.06, -0.09, 2.30, 1.27, 2.25, 0.67, 1.39, -1.07, 0.34, 1.78, 2.95, 4.19, 6.75, 5.62, 6.12, 7.15, 6.86, 4.80, 0.60, -3.41, -1.55, -2.15, -0.45, -0.01, 0.93],
      benchmarkData: [0.0, 0.06, -1.79, -0.60, -1.13, -1.10, -1.50, -0.50, -2.73, -1.96, -1.85, -0.33, -2.29, -0.45, -4.68, -4.46, -2.15, -2.01, -3.90, -5.20, -9.51, -6.80, -7.10, -5.55, -4.90, -5.21]
    },

    // Posiciones cerradas (Track Record monetizado)
    closedPositions: [
      {
        asset: "XP Inc.",
        ticker: "NASDAQ: XP",
        returnPct: "+44,52%",
        profitEur: "+237,30 €",
        totalIncome: "770,28 €",
        closeDate: "13/10/2026",
        thesisId: "xp-inc",
        status: "Tesis Monetizada con Éxito"
      },
      {
        asset: "Burelle S.A.",
        ticker: "EPA: BUR",
        returnPct: "-11,65%",
        profitEur: "-75,75 €",
        totalIncome: "574,25 €",
        closeDate: "15/10/2026",
        thesisId: null,
        status: "Stop Loss / Salida Disciplinada"
      }
    ],

    // Cartera activa (16 posiciones en MyPortfolio Rankia, cotización 18 de diciembre de 2026)
    openPositions: [
      { name: "Wasko S.A.", ticker: "WAS.WA", weight: "8,75%", value: "905,90 €", returnPct: "+29,41%", isThesis: false },
      { name: "Amper, S.A.", ticker: "AMP.MC", weight: "6,83%", value: "707,02 €", returnPct: "+7,61%", isThesis: true, thesisId: "amper" },
      { name: "Grenergy Renovables", ticker: "GRE.MC", weight: "6,78%", value: "702,31 €", returnPct: "-23,68%", isThesis: true, thesisId: "grenergy-renovables" },
      { name: "Atalaya Mining Plc", ticker: "ATYM.L", weight: "6,50%", value: "673,59 €", returnPct: "-21,75%", isThesis: false },
      { name: "Meliá Hotels International", ticker: "MEL.MC", weight: "6,01%", value: "622,92 €", returnPct: "+12,32%", isThesis: false },
      { name: "Electrolux AB", ticker: "ELUX-A.ST", weight: "5,98%", value: "618,94 €", returnPct: "+1,53%", isThesis: false },
      { name: "Wizz Air Holdings", ticker: "WIZZ.L", weight: "5,82%", value: "602,76 €", returnPct: "+6,55%", isThesis: false },
      { name: "OKEA Asa", ticker: "OKEA.OL", weight: "5,79%", value: "599,97 €", returnPct: "+4,20%", isThesis: false },
      { name: "Caltagirone S.p.A.", ticker: "CALT.MI", weight: "5,76%", value: "596,19 €", returnPct: "-0,63%", isThesis: false },
      { name: "JPMorgan Chase & Co.", ticker: "JPM", weight: "5,63%", value: "583,10 €", returnPct: "-3,42%", isThesis: false },
      { name: "Douglas AG", ticker: "DOU.F", weight: "5,59%", value: "579,14 €", returnPct: "-1,11%", isThesis: true, thesisId: "douglas-ag" },
      { name: "Grifols, S.A.", ticker: "GRF.MC", weight: "5,33%", value: "551,73 €", returnPct: "+0,31%", isThesis: false },
      { name: "Moody's Corporation", ticker: "MCO", weight: "5,32%", value: "550,58 €", returnPct: "+12,69%", isThesis: false },
      { name: "TransDigm Group", ticker: "TDG", weight: "5,04%", value: "521,52 €", returnPct: "+2,26%", isThesis: false },
      { name: "Slb N.V.", ticker: "SLB", weight: "4,99%", value: "517,15 €", returnPct: "-2,97%", isThesis: false },
      { name: "Colonial SFL SOCIMI", ticker: "COL.MC", weight: "4,98%", value: "515,68 €", returnPct: "+3,14%", isThesis: true, thesisId: "colonial-sfl" }
    ]  },

  // 3. Catálogo de Tesis de Inversión Reales de Jaime Danús
  theses: [
    {
      id: "grenergy-renovables",
      ticker: "BME: GREG",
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
      currentPrice: "57,70 €",
      currentPriceNum: 57.70,
      targetPrice: "90,00 € – 95,00 €",
      targetPriceNum: 92.5,
      upside: "+60,31%",
      horizon: "Medio / Largo Plazo (2-3 años)",
      coverImage: "assets/img/grenergy-renovables_image1.jpeg",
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
      currentPrice: "5,50 €",
      currentPriceNum: 5.50,
      targetPrice: "6,05 €",
      targetPriceNum: 6.05,
      upside: "+10,00%",
      horizon: "2026 - 2028",
      coverImage: "assets/img/amper_image1.jpeg",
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
        valuation: "Ajuste sobre mi modelo DCF de julio (WACC del 8,12%): valor de empresa de 924,9 M€, menos 236,2 M€ de deuda con Teltronic incluida y 91,2 M€ de minoritarios, entre 98,7 M de acciones. Precio objetivo de 6,05 € (antes, 7,68 € tras ajustar el contrasplit de 1 por 25). Precio máximo de compra: 4,24 €.",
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
      id: "xp-inc",
      ticker: "NASDAQ: XP",
      symbol: "XP",
      company: "XP Inc.",
      sector: "Fintech / Plataforma de Inversión Tecnológica",
      category: "fintech",
      status: "active",
      statusLabel: "VIGILAR",
      ratingBadge: "Posición Cerrada · +44,52%",
      date: "27 de junio de 2026",
      updated: "23 de diciembre de 2026",
      currency: "$",
      entryPrice: "16,13 $",
      entryPriceNum: 16.13,
      currentPrice: "16,52 $",
      currentPriceNum: 16.52,
      targetPrice: "20,25 $",
      targetPriceNum: 20.25,
      upside: "+22,58%",
      horizon: "3 años",
      coverImage: "assets/img/xp-inc_image1.jpeg",
      pdfFile: "documentos/Tesis_01_XP.pdf",
      summary: "La mayor plataforma de inversión independiente de Brasil. Cerré la posición el 13 de octubre con un +44,52%. Trece días después, tras las elecciones, la acción perdió cerca de la mitad de su valor. El negocio aguanta, pero al precio actual no tiene el margen que pido.",
      simplified: {
        whatTheyDo: "Es la plataforma digital que conecta a 4,8 millones de clientes con más de 800 productos financieros de terceros a través de una red de 18.400 asesores.",
        theOpportunity: "La victoria de Lula en la segunda vuelta del 26 de octubre disparó el riesgo país. La acción cayó cerca de un 50% en una sesión, mientras el beneficio por acción del tercer trimestre subió un 9%.",
        theTurnaround: "La tesis de junio está cerrada con un +44,52% de ganancia realizada. Ahora la vigilo: volvería a mirarla para comprar por debajo de 14,17 $."
      },
      analysis: {
        pitch: "El mercado confunde el riesgo de Brasil con un deterioro del negocio. XP vive de comisiones (take rate del 1,25%), con una rentabilidad sobre el capital del 21,7%. En contra: entra un 26% menos de dinero nuevo y el crédito crece un 28%.",
        moats: [
          "Red de asesores financieros independientes (18.400): red de dos caras altamente cautiva, donde el asesor perdería su cartera de clientes si abandona XP.",
          "Plataforma abierta con más de 800 productos financieros de terceros agregados, frente a la oferta cerrada de los bancos tradicionales (Itaú, Bradesco).",
          "Ventaja de estructura de costes: margen neto del 27,8% sin el lastre de agencias bancarias físicas ni nóminas fijas de sucursales.",
          "Devuelve capital: recompra de R$1.500 M y dividendo de R$1.300 M en 2026."
        ],
        valuation: "Tres escenarios para 2027 con el real a 5,65 por dólar: pesimista 9,44 $, base 20,35 $ y optimista 33,46 $. Media ponderada de 20,25 $ (antes, 23,63 $). Dejo de usar la suma de partes, porque contaba como caja propia dinero que puede ser de los clientes.",
        risks: [
          "Volatilidad macroeconómica y depreciación adicional del tipo de cambio BRL/USD.",
          "Presión de compresión sobre el take rate si desciende sostenidamente por debajo del 1,0%.",
          "Expansión en el segmento de crédito que requiere validarse en un ciclo económico completo."
        ],
        charts: [
          { src: "assets/img/xp-inc_image2.png", caption: "Evolución histórica y proyección del tipo de cambio BRL/USD" },
          { src: "assets/img/xp-inc_image3.png", caption: "Ventas, Tesorería Neta, Flujo Libre y Desapalancamiento (2021-2028)" },
          { src: "assets/img/xp-inc_image4.png", caption: "Evolución de la cuenta de resultados y márgenes operativos de XP Inc." }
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
      currentPrice: "5,08 €",
      currentPriceNum: 5.08,
      targetPrice: "6,40 € – 7,10 €",
      targetPriceNum: 6.75,
      upside: "+32,87%",
      horizon: "12 - 18 meses",
      coverImage: "assets/img/colonial-sfl_image1.png",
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
      symbol: "DOU.DE",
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
      coverImage: "assets/img/douglas-ag_image1.jpeg",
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
    lastUpdated: "19 de diciembre de 2026",
    macro: [
      {
        id: "news-macro-1",
        date: "17 dic 2026",
        source: "Banco Central Europeo",
        url: "https://www.ecb.europa.eu/press/press_conference/monetary-policy-statement/2026/html/ecb.is261217~6ec8abb070.es.html",
        ticker: "Política Monetaria",
        company: "BCE",
        title: "El BCE sube los tipos 25 p.b. y deja la facilidad de depósito en el 2,75 % por la persistencia del choque energético",
        summary: "El Consejo de Gobierno eleva los tres tipos oficiales en la penúltima reunión de Lagarde y mantiene que decidirá reunión a reunión según los datos. La próxima cita es el 4 de febrero.",
        badge: "Tipos 2,75 %",
        badgeType: "macro"
      },
      {
        id: "news-macro-2",
        date: "18 dic 2026",
        source: "Bolsamanía / ON Economia",
        url: "https://www.bolsamania.com/noticias/cronica-ibex/18-diciembre-2026-cuadruple-hora-bruja-rebote-gato-muerto--24479432.html",
        ticker: "Bolsa España",
        company: "IBEX 35",
        title: "El IBEX 35 recupera los 19.000 puntos (19.003,5; +0,88 %) en la cuádruple hora bruja, pero cierra la semana con un −0,2 %",
        summary: "Segunda semana seguida de pérdidas tras la subida de tipos del BCE y el encarecimiento del petróleo. En el año el selectivo acumula un +9,8 %, lejos de los más de 20.200 puntos del verano.",
        badge: "Semana −0,2 %",
        badgeType: "neutral"
      },
      {
        id: "news-macro-3",
        date: "9 dic 2026",
        source: "El Boletín / Finect",
        url: "https://www.elboletin.com/wall-street-resiste-la-subida-de-tipos-de-la-fed-y-recupera-terreno-en-la-recta-final-de-la-sesion/",
        ticker: "Wall Street",
        company: "Reserva Federal",
        title: "La Fed sube los tipos al 4,00 %–4,25 % por unanimidad y su mediana apunta a dos alzas más en 2027",
        summary: "El S&P 500 llegó a caer un 1,4 % tras el anuncio y recuperó lo perdido antes del cierre. El viernes 18 terminó en 7.301,33 puntos (+1,46 %).",
        badge: "Fed más dura",
        badgeType: "macro"
      }
    ],
    theses: [
      {
        id: "news-theses-1",
        date: "9 dic 2026",
        source: "Douglas Group (comunicado)",
        url: "https://menafn.com/1112090233/DOUGLAS-Group-Closes-FY-202526-In-Line-With-Guidance-E-Commerce-Is-Gaining-Momentum",
        ticker: "XETRA: DOU",
        company: "Douglas AG",
        title: "Douglas cierra el ejercicio 2025/26 dentro de la guía revisada: ventas de 4.600 M€ (+0,6 %) y flujo de caja libre de 474,6 M€ (+3,0 %)",
        summary: "El EBITDA ajustado cae un 9,6 % hasta 694,8 M€ (margen del 15,1 % frente al 16,8 %) y el apalancamiento queda en 3,1x. La acción cerró el viernes en 7,13 € (+3,33 %).",
        badge: "Resultados FY 25/26",
        badgeType: "neutral"
      },
      {
        id: "news-theses-2",
        date: "17 dic 2026",
        source: "El Inmobiliario mes a mes",
        url: "https://elinmobiliariomesames.com/noticias-inmobiliarias/colonial-sfl-cierra-la-venta-del-edificio-de-oficinas-paseo-de-los-tilos-2-6-en-barcelona-y-alcanza-los-500-millones-en-desinversiones",
        ticker: "BME: COL",
        company: "Colonial SFL",
        title: "Colonial vende el edificio de Paseo de los Tilos 2-6 en Barcelona y alcanza 500 M€ en desinversiones, adelantando la primera fase de su plan",
        summary: "Por el lado negativo, Deutsche Bank recorta su precio objetivo para reflejar el entorno de tipos más altos. La acción cerró el viernes en 5,00 € (+2,04 %).",
        badge: "500 M€ vendidos",
        badgeType: "positive"
      },
      {
        id: "news-theses-3",
        date: "7 dic 2026",
        source: "El Boletín",
        url: "https://www.elboletin.com/grenergy-vuelve-a-sufrir-el-castigo-de-la-bolsa-y-pierde-cerca-del-60-de-su-valor-desde-mayo/",
        ticker: "BME: GRE",
        company: "Grenergy Renovables",
        title: "Grenergy pierde cerca del 60 % desde el máximo de mayo (136,60 €) pese a ganar 72 M€ en nueve meses",
        summary: "La compañía presentó Pacific Oasis en Perú (960 MWp y 3.080 MWh) y, según prensa chilena, sondea la venta de 1,2 GW y 4,6 GWh en Chile; esto último no consta en comunicado oficial. Cerró el viernes en 55,80 € (−1,06 %).",
        badge: "−60 % desde máximos",
        badgeType: "neutral"
      }
    ]
  },

  marketTicker: [
    {
      id: "ibex35",
      symbol: "^IBEX",
      name: "IBEX 35",
      type: "index",
      badge: "ÍNDICE",
      price: "19.464,30 pts",
      priceNum: 19464.30,
      changePct: "+1,70%",
      isPositive: true,
      currency: "pts"
    },
    {
      id: "sp500",
      symbol: "^GSPC",
      name: "S&P 500",
      type: "index",
      badge: "ÍNDICE",
      price: "7.328,64 pts",
      priceNum: 7328.64,
      changePct: "-0,28%",
      isPositive: false,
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
      changePct: "+1,32%",
      isPositive: true,
      currency: "pts"
    },
    {
      id: "nasdaq100",
      symbol: "^NDX",
      name: "Nasdaq 100",
      type: "index",
      badge: "ÍNDICE",
      price: "27.633,17 pts",
      priceNum: 27633.17,
      changePct: "-0,95%",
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
      price: "57,70 €",
      priceNum: 57.70,
      changePct: "+1,23%",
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
      price: "5,50 €",
      priceNum: 5.50,
      changePct: "+7,84%",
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
      price: "5,08 €",
      priceNum: 5.08,
      changePct: "+0,69%",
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
    },
    {
      id: "xp",
      symbol: "XP",
      name: "XP Inc. ($XP)",
      type: "thesis",
      badge: "TESIS MONETIZADA",
      thesisId: "xp-inc",
      price: "$16,52",
      priceNum: 16.52,
      changePct: "+44,52% (Monetizada)",
      isPositive: true,
      currency: "$"
    }
  ]
};
