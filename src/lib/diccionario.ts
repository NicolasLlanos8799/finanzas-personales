// src/lib/diccionario.ts
// Diccionario estático de comercios -> categoría. Sin IA, sin servicios externos.
// Convenciones de las claves:
//   - minúsculas, sin acentos (se comparan contra el texto normalizado)
//   - una clave coincide como palabra o frase completa: "uber" no coincide con "uberto"
//   - una clave terminada en * coincide como prefijo de palabra: "farmac*" -> farmacia, farmacias, farmacity
//   - cuando varias claves coinciden gana la más larga (más específica): "uber eats" antes que "uber"
// Reparto de comida y ocio: Restaurantes (restaurantes, comida rápida, cafeterías, delivery), Alimentación (panaderías,
// pastelerías, heladerías, jugos), Salidas (bares, pubs, discotecas). "Otros gastos" no se asigna solo: es de elección manual.
// Cobertura: marcas globales + Alemania/Austria/Suiza + Dinamarca + España + México + Colombia + Argentina/Chile/Perú + EE.UU.

export type CategoriaEgreso =
  | "Alimentación" | "Supermercado" | "Transporte" | "Servicios"
  | "Entretenimiento" | "Salud" | "Compras"
  | "Restaurantes" | "Salidas" | "Viajes" | "Educación" | "Ropa" | "Inversiones";

export type CategoriaIngreso = "Nómina" | "Salario" | "Freelance" | "Otros ingresos";

export const MARCAS_EGRESOS: Record<CategoriaEgreso, string[]> = {
  "Alimentación": [
    // delivery
    // cafés
    "tchibo", 
    // comida rápida
    // panaderías / heladerías
    "backwerk", "back werk", "kamps", "le crobag", "ditsch", "junge", "steinecke", "lagkagehuset", "ole & steen", "ole and steen", "emmerys", "brodrene price", "cinnabon", "krispy kreme", "haagen dazs", "häagen dazs", "ben & jerry*", "ben and jerry*", "amorino", "paradis", "nutrisa", "helados holanda",
    // otros
    // Dinamarca / Suiza / Argentina (ampliación)
    "lagkagehuset", "emmerys", "spruengli", "sprüngli", "laderach", "läderach", "brezelkonig", "brezelkönig", "havanna", "freddo", "grido", "rapanui", "persicco", "lucciano's", "luccianos", "heladeria", "heladería", 
  ],
  "Supermercado": [
    // Alemania / Austria / Suiza
    "netto", "netto marken", "netto marken-discount", "rewe", "aldi", "aldi sud", "aldi süd", "aldi nord", "lidl", "edeka", "penny", "kaufland", "real,-", "real markt", "norma", "hit markt", "globus", "tegut", "famila", "combi", "marktkauf", "nahkauf", "nah & gut", "nah und gut", "alnatura", "denn's", "denns", "bio company", "basic bio", "spar", "eurospar", "interspar", "billa", "hofer", "mpreis", "migros", "coop", "denner", "volg", "dm", "dm drogerie", "dm-drogerie", "rossmann", "mueller", "müller drogerie", "budni", "budnikowsky",
    // Dinamarca
    "fotex", "føtex", "bilka", "netto dk", "salling", "rema 1000", "rema1000", "meny", "irma", "kvickly", "superbrugsen", "super brugsen", "dagli brugsen", "dagli'brugsen", "fakta", "lidl dk", "aldi dk", "nemlig", "matas", "normal",
    // España
    "mercadona", "carrefour", "carrefour express", "dia", "supermercados dia", "lidl es", "aldi es", "eroski", "consum", "alcampo", "hipercor", "supercor", "el corte ingles supermercado", "ahorramas", "ahorramás", "bonarea", "bonpreu", "caprabo", "condis", "gadis", "froiz", "masymas", "mas y mas", "covirán", "coviran", "supersol", "aldi supermercados", "primaprix",
    // México
    "oxxo", "7 eleven", "7-eleven", "seven eleven", "circle k", "extra", "walmart", "walmart express", "bodega aurrera", "aurrera", "superama", "soriana", "chedraui", "la comer", "city market", "fresko", "sumesa", "heb", "h-e-b", "costco", "sams club", "sam's club", "sams", "smart & final", "smart and final", "ley", "casa ley", "calimax", "merza", "super del norte", "farmacias del ahorro super", "tiendas 3b", "3b", "neto", "tiendas neto",
    // Colombia
    "exito", "éxito", "carulla", "jumbo", "metro", "olimpica", "olímpica", "d1", "tiendas d1", "ara", "tiendas ara", "justo & bueno", "justo y bueno", "alkosto", "pricesmart", "makro", "colsubsidio", "cafam", "surtimax", "super inter", "euro supermercados", "la 14", "merqueo",
    // Argentina / Chile / Perú
    "coto", "carrefour ar", "disco", "jumbo ar", "vea", "dia ar", "chango mas", "changomas", "la anonima", "la anónima", "lider", "líder", "unimarc", "santa isabel", "tottus", "wong", "plaza vea", "vivanda", "metro pe", "mass", "tambo", "oxxo pe", "listo",
    // EE.UU. / global
    "whole foods", "trader joe*", "kroger", "safeway", "albertsons", "publix", "target", "aldi us", "wegmans", "sprouts", "ralphs", "food lion", "giant", "stop & shop", "meijer", "winco", "instacart", "amazon fresh", "gorillas", "flink", "getir", "picnic", "rohlik", "knuspr", "hello fresh", "hellofresh", "marley spoon",
    // Dinamarca / Suiza / Argentina (ampliación)
    "coop 365", "365discount", "365 discount", "lovbjerg", "løvbjerg", "abc lavpris", "min kobmand", "min købmand", "letkob", "letkøb", "spar dk", "kiwi", "coop dk", "brugsen", "coop pronto", "migrolino", "avec", "aligro", "prodega", "transgourmet", "leshop", "le shop", "farmy", "topcc", "top cc", "bio partner", "coop supermarkt", "coop supermarche", "migros supermarkt", "migros supermarche", "migros express", "aperto", "lidl ch", "aldi suisse", "aldi ch", "denner", "volg", "landi", "manor food", "globus ch", "jelmoli", "prima", "otto's", "ottos", "coop city", "coop bau", "bauhaus ch", "dia argentina", "dia %", "carrefour market", "carrefour maxi", "coto digital", "jumbo argentina", "disco ar", "vea ar", "la anonima ar", "chino", "supermercado chino", "autoservicio", "walmart ar", "changomas ar", "cooperativa obrera", "la gallega", "toledo", "el nene", "josimar", "mercado central", "dia market", "farmacity express", "kiosco", "kiosko 24", "maxikiosco", "maxi kiosco", "drugstore ar",
  ],
  "Transporte": [
    // rideshare / taxi
    "uber", "uber trip", "uber bv", "didi", "cabify", "bolt", "bolt.eu", "free now", "freenow", "lyft", "beat", "indriver", "indrive", "taxi", "taxi.eu", "mytaxi", "dantaxi", "taxa 4x35", "viggo", "drivy", "getaround", "share now", "sharenow", "miles", "miles mobility", "greenmobility", "green mobility", "zity", "tier", "lime", "voi", "bird", "donkey republic", "nextbike", "call a bike", "swapfiets",
    // gasolina
    "pemex", "gasolinera", "gasolineria", "gasolin*", "oxxo gas", "g500", "bp", "bp tank", "shell", "aral", "esso", "total", "totalenergies", "jet", "jet tankstelle", "hem", "star tankstelle", "avia", "agip", "eni", "omv", "circle k tank", "q8", "ok benzin", "ok tank", "ingo", "uno-x", "unox", "repsol", "cepsa", "galp", "petronor", "ballenoil", "plenoil", "terpel", "primax", "biomax", "mobil", "exxon", "chevron", "texaco", "valero", "arco", "76", "petrobras", "ypf", "axion", "copec", "petro*", "tankstelle", "tankstell*", "tanke", "aral tankstelle",
    // transporte público / rail / avión
    "deutsche bahn", "db vertrieb", "db bahn", "db fernverkehr", "db regio", "bahn", "flixbus", "flixtrain", "bvg", "mvg", "mvv", "hvv", "vbb", "rmv", "vrr", "vrs", "kvb", "rnv", "vgn", "ssb", "dsb", "rejsekort", "movia", "metro cph", "metroselskabet", "arriva", "renfe", "adif", "emt", "metro madrid", "tmb", "metro bilbao", "alsa", "avanza", "iryo", "ouigo", "metrobus", "metro cdmx", "tren ligero", "ado", "estrella roja", "primera plus", "etn", "transmilenio", "tullave", "sitp", "bip", "subte", "sube", "trenes argentinos", "amtrak", "greyhound", "mta", "bart", "cta", "sncf", "sbb", "cff", "obb", "öbb", "trenitalia", "eurostar", "thalys", 
    // parking / peajes
    "estacionamiento", "parking", "parkhaus", "parkplatz", "easypark", "easy park", "parkmobile", "paybyphone", "pay by phone", "apcoa", "q-park", "qpark", "contipark", "parkster", "caseta", "peaje", "autopista", "telepase", "tag", "pase urbano", "televia", "iave", "pase", "flypass", "toll", "maut", "vignette", "vialidad", "capufe",
    // Dinamarca / Suiza / Argentina (ampliación)
    "dsb app", "dsb billet", "rejsekort tanke", "rejseplanen", "movia bus", "metro service", "gomore", "go more", "drivenow", "share now dk", "greenmobility dk", "lime dk", "voi dk", "tier dk", "donkey", "swapfiets dk", "circle k dk", "q8 dk", "ok tank dk", "uno-x dk", "ingo dk", "shell dk", "goon", "molslinjen", "scandlines", "bornholmslinjen", "oresundsbron", "øresundsbron", "storebaelt", "storebælt", "brobizz", "easypark dk", "parkzone", "park zone", "apcoa dk", "q-park dk", "sbb", "sbb cff ffs", "sbb mobile", "cff", "zvv", "tpg", "tl", "bvb", "vbz", "postauto", "postbus", "carpostal", "bls", "rhb", "mobility carsharing", "mobility", "publibike", "bond", "coop pronto tank", "migrol", "socar", "tamoil", "agrola", "avia ch", "bp ch", "shell ch", "ruedi ruessel", "ruedi rüssel", "parkingpay", "parkingpay ch", "sube", "sube recarga", "subte ba", "trenes argentinos", "mitre", "sarmiento", "roca", "belgrano", "san martin", "urquiza", "colectivo", "ypf", "ypf app", "axion energy", "axion", "shell ar", "puma energy", "gulf ar", "cabify ar", "uber ar", "didi ar", "beat ar", "taxi ba", "bataxi", "autopistas urbanas", "ausa", "telepase ar", "peaje ar", "estacionamiento medido", "chevallier", "via bariloche", "flecha bus", "plusmar", "andesmar", "crucero del norte", "rio uruguay", "vtv", "patente", "registro automotor",
  ],
  "Servicios": [
    // energía / agua / gas
    "cfe", "comision federal de electricidad", "comisión federal de electricidad", "naturgy", "gas natural", "agua", "sacmex", "siapa", "vattenfall", "eon", "e.on", "enbw", "rwe", "innogy", "stadtwerke", "swm", "gasag", "eprimo", "lichtblick", "octopus energy", "tibber", "orsted", "ørsted", "andel", "norlys", "ok el", "ewii", "hofor", "iberdrola", "endesa", "naturgy es", "repsol luz", "holaluz", "totalenergies es", "canal de isabel", "aguas de barcelona", "epm", "enel", "codensa", "emcali", "acueducto", "edesur", "edenor", "metrogas", "chilquinta", "cge", "luz del sur", "sedapal",
    // telecom / internet
    "telcel", "telmex", "att", "at&t", "at t", "movistar", "izzi", "totalplay", "megacable", "axtel", "bait", "unefon", "telekom", "deutsche telekom", "t-mobile", "vodafone", "o2", "telefonica", "1&1", "1und1", "congstar", "aldi talk", "lidl connect", "fraenk", "otelo", "blau", "freenet", "pyur", "pÿur", "unitymedia", "tdc", "yousee", "telenor", "telia", "3 dk", "hi3g", "cbb", "lebara", "lycamobile", "orange", "jazztel", "yoigo", "masmovil", "másmóvil", "digi", "simyo", "pepephone", "lowi", "claro", "tigo", "une", "etb", "wom", "personal", "entel", "bitel", "comcast", "xfinity", "verizon", "spectrum",
    // seguros / finanzas / vivienda
    "seguro", "seguros", "gnp", "axa", "allianz", "mapfre", "zurich", "huk", "huk-coburg", "ergo", "debeka", "signal iduna", "tryg", "topdanmark", "alm brand", "if skadeforsikring", "codan", "sura", "bolivar", "liberty", "hdi", "generali", "techniker", "tk krankenkasse", "aok", "barmer", "dak", "renta", "alquiler", "miete", "husleje", "gebühr", "gebuehr", "kontoführung", "comision", "comisión", "anualidad", "gez", "rundfunkbeitrag", "beitragsservice", "dr licens", "hacienda", "sat", "finanzamt", "skat", "agencia tributaria", "predial", "tenencia", "verificacion", "verificación", "steuer", "impuesto", "dian",
    // software / suscripciones de trabajo
    "google workspace", "google one", "google storage", "icloud", "apple.com/bill icloud", "microsoft 365", "office 365", "dropbox", "notion", "slack", "zoom", "adobe", "canva", "github", "vercel", "aws", "amazon web services", "openai", "chatgpt", "anthropic", "claude.ai", "1password", "nordvpn", "expressvpn",
    // Dinamarca / Suiza / Argentina (ampliación)
    "orsted dk", "andel energi", "andel energi dk", "norlys dk", "ewii dk", "hofor dk", "ok el dk", "vores elnet", "radius", "cerius", "n1", "konstant", "trefor", "energi fyn", "aura", "nrgi", "verdo", "hmn", "evida", "novafos", "aarhus vand", "yousee dk", "tdc dk", "telenor dk", "telia dk", "3 dk", "cbb dk", "lebara dk", "oister", "call me", "callme", "hiper", "fastspeed", "fibia", "stofa", "norlys tv", "waoo", "kviknet", "tryg dk", "topdanmark dk", "alm brand dk", "codan dk", "if dk", "gjensidige", "lb forsikring", "gf forsikring", "sygeforsikring danmark", "danmark sygeforsikring", "pfa", "danica", "velliv", "atp", "a-kasse", "akasse", "fagforening", "hk", "3f", "djof", "djøf", "ida", "krifa", "ase", "boligselskab", "boligforening", "andelsbolig", "lejlighed", "husleje dk", "kollegie", "kollegium", "dr licens dk", "medielicens", "borger.dk", "skat dk", "skattestyrelsen", "gaeldsstyrelsen", "gældsstyrelsen", "udbetaling danmark", "nemid", "mitid", "e-boks", "eboks", "swisscom", "sunrise", "salt", "salt mobile", "upc", "yallo", "wingo", "coop mobile", "m-budget", "m budget", "aldi suisse mobile", "lidl connect ch", "quickline", "init7", "ewz", "bkw", "axpo", "alpiq", "romande energie", "sig", "iwb", "ewb", "energie wasser bern", "krankenkasse ch", "css", "helsana", "swica", "concordia", "sanitas ch", "visana", "assura", "groupe mutuel", "sympany", "kpt", "atupri", "okk", "die mobiliar", "mobiliar", "baloise", "basler", "axa ch", "zurich ch", "helvetia", "vaudoise", "generali ch", "allianz suisse", "smile", "serafe", "billag", "steuerverwaltung", "steueramt", "kantonale steuer", "gemeinde", "einwohnerkontrolle", "migrationsamt", "sem", "post ch", "die post", "postfinance", "twint", "twint gebuhr", "edenor", "edesur", "edelap", "edea", "epe", "epec", "edemsa", "metrogas ar", "naturgy ar", "camuzzi", "ecogas", "litoral gas", "aysa", "absa", "aguas cordobesas", "aguas santafesinas", "personal ar", "personal flow", "flow", "movistar ar", "claro ar", "tuenti", "fibertel", "telecentro", "cablevision", "cablevisión", "directv", "directv go", "iplan", "arnet", "telecom ar", "afip", "arca", "arba", "agip", "rentas", "ingresos brutos", "monotributo", "abl", "expensas", "expensa", "consorcio", "inmobiliaria", "alquiler ar", "garantia alquiler", "garantía alquiler", "prepaga ar", "osde", "swiss medical", "galeno", "medicus", "omint", "sancor salud", "medife", "hospital italiano plan", "pami", "obra social ar", "anses", "seguro ar", "la caja", "sancor seguros", "federacion patronal", "federación patronal", "san cristobal", "san cristóbal", "rivadavia seguros", "provincia seguros", "mercantil andina", "prudencia", "orbis", "zurich ar", "allianz ar", "mapfre ar", "galicia seguros", "santander seguros", "correo argentino", "oca", "andreani", "mercado envios", "mercado envíos", "pedidosya envios", "rappi envios",
  ],
  "Entretenimiento": [
    "netflix", "spotify", "disney", "disney plus", "disney+", "hbo", "hbo max", "max.com", "prime video", "amazon prime", "apple tv", "apple music", "apple.com/bill", "itunes", "youtube", "youtube premium", "youtube music", "deezer", "tidal", "audible", "kindle unlimited", "paramount", "paramount+", "crunchyroll", "dazn", "sky", "wow", "joyn", "rtl+", "magenta tv", "viaplay", "tv 2 play", "tv2 play", "movistar plus", "filmin", "atresplayer", "vix", "claro video", "blim", "star+", "star plus", "twitch", "patreon", "onlyfans", "tinder", "bumble", "hinge",
    "cinepolis", "cinépolis", "cinemex", "cinemark", "cineplex", "cinestar", "cinemaxx", "uci kinowelt", "uci", "kino", "nordisk film", "cinemaxx dk", "yelmo", "cinesa", "kinepolis", "amc", "regal", "procinal", "royal films", "hoyts", "cine colombia",
    "steam", "steampowered", "playstation", "sony interactive", "xbox", "microsoft xbox", "nintendo", "epic games", "riot games", "blizzard", "ea", "electronic arts", "ubisoft", "roblox", "supercell", "gog", "humble bundle",
    "ticketmaster", "eventim", "eventbrite", "billetto", "fever", "boletia", "superboletos", "ocesa", "tuboleta", "puntoticket", "tickets", "entradas", "livepass", "bandsintown",
    "club", "casino", "bet365", "codere", "caliente", "betano", "unibet", "danske spil", "tipico", "bwin", "lotto", "loteria", "lotería", "kiosk",
    // Dinamarca / Suiza / Argentina (ampliación)
    "nordisk film biografer", "nordisk film dk", "cinemaxx dk", "empire bio", "grand teatret", "dagmar", "palads", "tivoli dk", "tivoli kobenhavn", "bakken", "dyrehavsbakken", "zoo kobenhavn", "københavns zoo", "kobenhavns zoo", "den bla planet", "den blå planet", "experimentarium", "legoland", "legoland dk", "lalandia", "faarup", "fårup", "djurs sommerland", "det kongelige teater", "royal arena", "parken", "forum", "vega", "loppen", "rust", "bastard cafe", "bastard café", "billetlugen", "ticketmaster dk", "viaplay dk", "tv 2 play dk", "dr tv", "podimo", "mofibo", "saxo premium", "storytel", "nextory", "danske spil dk", "oddset", "lotto dk", "eurojackpot", "bet25", "unibet dk", "betsson", "leovegas", "mr green", "pathe", "pathé", "arena cinemas", "kitag", "blue cinema", "kino ch", "cinerama", "riffraff", "kosmos", "houdini", "cineman", "ticketcorner", "starticket", "see tickets", "hallenstadion", "kkl", "letzigrund", "st jakob", "openair", "openair frauenfeld", "gurten", "paleo", "montreux jazz", "street parade", "zurich zoo", "zoo zurich", "zoo basel", "verkehrshaus", "technorama", "europapark", "europa-park", "europa park", "alpamare", "aquabasilea", "saentispark", "säntispark", "bernaqua", "swisslos", "loterie romande", "swiss casinos", "casino baden", "casino zurich", "grand casino", "cinemark ar", "hoyts ar", "cinepolis ar", "showcase", "village cines", "cinema la plata", "cine gaumont", "malba", "teatro colon", "teatro colón", "luna park", "movistar arena", "estadio obras", "tequila", "jet", "afrika", "kika", "la trastienda", "cafe vinilo", "café vinilo", "bebop", "thelonious", "konex", "ciudad cultural konex", "usina del arte", "centro cultural recoleta", "ccr", "cck", "kirchner", "parque de la costa", "temaiken", "temaikén", "ecoparque", "acuario ba", "plataforma 10", "allaccess", "all access", "passline", "ticketek", "ticketek ar", "entradauno", "tuentrada", "tu entrada", "flow ar", "directv go ar", "star+ ar", "paramount+ ar", "loteria de la ciudad", "lotería de la ciudad", "quini 6", "quiniela", "loto ar", "codere ar", "bplay", "betsson ar", "betano ar", "casino buenos aires", "casino de tigre", "trilenium", "hipodromo", "hipódromo", "palermo hipodromo", "boca juniors", "river plate", "racing club", "independiente", "san lorenzo", "socio", "cuota social", "club atletico", "club atlético", "afa", "liga profesional", "futbol", "fútbol", "cancha", "canchas", "futbol 5", "fútbol 5", "padel ar", "pádel ar",
  ],
  "Salud": [
    "farmac*", "farmacia", "farmacias", "farmacias guadalajara", "farmacia guadalajara", "benavides", "farmacias del ahorro", "del ahorro", "san pablo", "farmacias similares", "similares", "farmalisto", "cruz verde", "farmatodo", "colsubsidio drogueria", "drogueria", "droguería", "droguerias", "farmacity", "salcobrand", "ahumada", "inkafarma", "mifarma", "boticas",
    "apotheke", "apothek*", "docmorris", "shop apotheke", "shop-apotheke", "medpex", "apotea", "apotek", "apoteket", "apotekeren", "matas apotek",
    "walgreens", "cvs", "rite aid", "boots", "lloyds",
    "hospital", "clinica", "clínica", "klinik", "krankenhaus", "laboratorio", "labor", "praxis", "arztpraxis", "zahnarzt", "zahnärzte", "tandlaege", "tandlæge", "laege", "læge", "doctor", "dr.", "dr ", "medico", "médico", "dentista", "dental", "odontolog*", "optica", "óptica", "optiker", "fielmann", "apollo optik", "specsavers", "louis nielsen", "synoptik", "opticalia", "multiopticas", "general optica", "devlyn", "ben & frank", "psicolog*", "psychotherap*", "fisioterap*", "physiotherap*", "veterinari*", "tierarzt", "dyrlaege", "dyrlæge",
    "smart fit", "smartfit", "sports world", "anytime fitness", "mcfit", "fitx", "fit x", "john reed", "clever fit", "fitness first", "kieser", "urban sports", "urban sports club", "wellpass", "egym", "fitness world", "sats", "fitness dk", "puregym", "basic-fit", "basic fit", "vivagym", "altafit", "bodytech", "gympass", "gym", "gimnasio", "fitnessstudio", "yoga", "pilates", "crossfit",
    "imss", "issste", "sanitas", "adeslas", "dkv", "asisa", "medicare", "medical", "medicina", "vitamin*", "nutricion", "nutrición",
    // Dinamarca / Suiza / Argentina (ampliación)
    "apoteket dk", "apotek dk", "matas dk", "helsam", "sundhedshuset", "laegehuset", "lægehuset", "laegerne", "lægerne", "tandlaegerne", "tandlægerne", "tandlaegen", "tandlægen", "godt smil", "plus1", "colosseum", "colosseumklinikken", "oris", "klinik for fodterapi", "fodterapeuten", "fysioterapeuterne", "fysiq", "kiropraktorerne", "psykologerne", "psykologhuset", "aleris", "aleris-hamlet", "privathospitalet", "molholm", "mølholm", "capio", "loop fitness", "fitness world dk", "sats dk", "puregym dk", "fitness dk dk", "form & fitness", "form og fitness", "repeat", "repeat fitness", "sportmaster", "sport 24", "intersport dk", "amavita", "sun store", "sunstore", "coop vitality", "topwell", "benu", "benu apotheke", "apotheke ch", "zur rose", "toppharm", "dropa", "spitex", "spital", "universitatsspital", "universitätsspital", "kantonsspital", "unispital", "inselspital", "hirslanden", "klinik hirslanden", "swiss medical network", "medbase", "sanacare", "permanence", "notfall", "medix", "zahnarztzentrum", "zahnärztezentrum", "swiss smile", "dental clinic", "activ fitness", "activfitness", "update fitness", "migros fitness", "fitnesspark", "fitness park", "basefit", "holmes place", "kieser training", "one training", "nonstop gym", "silhouette", "farmacity ar", "farmacia ar", "farmacias ar", "farmalink", "farmaplus", "dr ahorro", "doctor ahorro", "farmacias del dr ahorro", "vassallo", "farmacia vassallo", "farmacia lider", "farmacia líder", "farmacias central oeste", "pigmento", "juleriaque", "hospital italiano", "hospital aleman", "hospital alemán", "hospital britanico", "hospital británico", "sanatorio", "sanatorio finochietto", "sanatorio otamendi", "sanatorio mater dei", "sanatorio anchorena", "clinica ar", "clínica ar", "centro medico", "centro médico", "cemic", "fleni", "fundacion favaloro", "fundación favaloro", "diagnostico maipu", "diagnóstico maipú", "stamboulian", "hidalgo", "rossi", "laboratorio ar", "manlab", "megafarma", "odontologia ar", "odontología ar", "dentista ar", "oftalmologia ar", "oftalmología ar", "optica ar", "óptica ar", "lentes ar", "megatlon", "sportclub", "sport club", "smart fit ar", "always", "always fitness", "bigg", "gimnasio ar", "cross fit ar", "on fit", "onfit", "fitness ar", "spa ar",
  ],
  "Compras": [
    // e-commerce
    "amazon", "amazon.de", "amazon.com", "amazon mx", "amazon es", "amzn", "amzn mktp", "mercado libre", "mercadolibre", "meli", "mercado pago", "aliexpress", "alibaba", "temu", "wish", "ebay", "etsy", "otto", "zara home", "decathlon", "intersport", "sport 2000", "sportsdirect", "sports direct", "innovasport", "marti", "martí", "linio", "falabella", "ripley", "paris", "liverpool", "palacio de hierro", "el palacio de hierro", "sears", "coppel", "elektra", "suburbia", "el corte ingles", "el corte inglés", "magasin", "illum", "salling dk", "galeria", "galeria kaufhof", "karstadt", "peek & cloppenburg", "peek und cloppenburg", "p&c", "tk maxx", "tkmaxx", "tj maxx", "marshalls", "ross", "kohls", "macys", "macy's", "nordstrom", "best buy", "bestbuy", "media markt", "mediamarkt", "saturn", "conrad", "cyberport", "notebooksbilliger", "alternate", "apple store", "apple", "apple.com", "samsung", "elgiganten", "power", "pc componentes", "pccomponentes", "fnac", "worten", "k-tuin", "ktronix", "steren", "radioshack",
    // hogar / bricolaje
    "ikea", "jysk", "home depot", "homedepot", "lowes", "lowe's", "bauhaus", "obi", "hornbach", "toom", "hagebau", "leroy merlin", "bricomart", "brico depot", "bricodepot", "sodimac", "homecenter", "easy", "silvan", "xl-byg", "xl byg", "stark", "bolia", "sostrene grene", "søstrene grene", "flying tiger", "tiger", "action", "tedi", "kik", "woolworth", "primark home", "maisons du monde", "westwing", "wayfair", "home24", "casa", "bed bath", "williams sonoma", "crate & barrel", "the home store", "miniso", "daiso",
    // librerías / papelería / juguetes
    "papeleria", "papelería", "libreria", "librería", "lumen", "office depot", "officemax", "office max", "staples", "thalia", "hugendubel", "casa del libro", "gandhi", "el sotano", "el sótano", "panamericana", "arken", "bog & ide", "bog & idé", "smyths", "toys r us", "toysrus", "juguetron", "lego", "muller spielwaren", "br legetoj", "br legetøj",
    // belleza / cosmética
    "sephora", "douglas", "mac cosmetics", "kiko", "lush", "the body shop", "rituals", "yves rocher", "l'occitane", "loccitane", "primor", "druni", "sally beauty", "ulta", "nyx",
    // otros
    "swatch", "pandora", "swarovski", "tous", "fossil", 
    // Dinamarca / Suiza / Argentina (ampliación)
    "magasin du nord", "illum dk", "salling group", "bilka dk", "fotex dk", "elgiganten dk", "power dk", "komplett", "proshop", "computersalg", "av-cables", "humac", "apple dk", "samsung dk", "jysk dk", "ilva", "bolia dk", "idemobler", "idemøbler", "bolighuset", "sinnerup", "notre dame", "imerco", "kop & kande", "kop og kande", "bahne", "hay", "ferm living", "normann copenhagen", "royal copenhagen", "georg jensen", "pandora dk", "magasin dk", "sportmaster dk", "stadium", "xxl", "harald nyborg", "jem & fix", "jem og fix", "silvan dk", "bauhaus dk", "stark dk", "xl-byg dk", "davidsen", "johannes fog", "plantorama", "sostrene grene dk", "tiger dk", "normal dk", "matas dk", "sephora dk", "nyx dk", "the body shop dk", "rituals dk", "lush dk", "nikolaj hviid", "smartguy", "trendsales", "dba dk", "gul og gratis", "gul & gratis", "manor", "globus", "jelmoli", "loeb", "coop city ch", "migros ch", "galaxus", "digitec", "digitec galaxus", "brack", "brack.ch", "microspot", "interdiscount", "media markt ch", "mediamarkt ch", "fust", "melectronics", "mobilezone", "swisscom shop", "apple ch", "ikea ch", "pfister", "micasa", "interio", "lipo", "conforama", "moebel pfister", "möbel pfister", "jumbo ch", "do it garden", "do it + garden", "hornbach ch", "obi ch", "landi ch", "coop bau+hobby", "coop bau hobby", "bau+hobby", "ochsner sport", "ochsner", "sportxx", "intersport ch", "decathlon ch", "import parfumerie", "marionnaud", "douglas ch", "ex libris", "orell fussli", "orell füssli", "orell füssli thalia", "thalia ch", "franz carl weber", "fcw", "papeterie", "papeterie ch", "denner ch", "musik hug", "musikhug", "apotheke drogerie", "drogerie ch", "muller ch", "müller ch", "fravega", "frávega", "garbarino", "musimundo", "cetrogar", "naldo", "megatone", "compumundo", "mercado libre ar", "mercadolibre ar", "tiendamia", "tienda mia", "sporting", "stock center", "solo deportes", "megasports", "falabella ar", "easy ar", "sodimac ar", "hipertehuelche", "hiper tehuelche", "pinturerias rex", "pinturerías rex", "prestigio", "sherwin williams", "ferreteria ar", "ferretería ar", "corralon", "corralón", "casa foa", "morph", "fontenla", "ver", "el ateneo", "yenny", "cuspide", "cúspide", "libreria ar", "librería ar", "kel", "paper", "casa tia", "casa tía", "juguetes ar", "jugueteria ar", "juguetería ar", "el mundo del juguete", "cebra", "farmacity beauty", "perfumerias ar", "perfumerías ar", "pigmento perfumeria", "rouge", "get the look", "juleriaque beauty", "isadora", "unicenter", "alto palermo", "abasto", "patio bullrich", "galerias pacifico", "galerías pacífico", "dot", "dot baires", "alto avellaneda", "paseo alcorta", "recoleta mall", "distrito arcos", "solar de la abadia", "solar de la abadía", "portal palermo", "shopping ar", "outlet ar", "feria", "feria americana", "feria ar", "mercado de pulgas", "san telmo",
  ],
  "Restaurantes": [
    "uber eats", "ubereats", "didi food", "rappi", "glovo", "deliveroo", "just eat", "justeat",
    "lieferando", "wolt", "doordash", "grubhub", "pedidosya", "pedidos ya", "ifood", "takeaway",
    "thuisbezorgd", "foodora", "hungry", "starbucks", "costa coffee", "tim hortons", "dunkin", "coffee fellows",
    "balzac", "einstein kaffee", "espresso house", "joe & the juice", "joe and the juice", "baresso", "cafe nero", "caffe nero",
    "pret a manger", "pret", "le pain quotidien", "juan valdez", "tostao", "cielito querido", "cafe punta del cielo", "mcdonald*",
    "mcdonalds", "burger king", "kfc", "subway", "dominos", "domino's", "pizza hut", "papa johns",
    "papa john's", "little caesars", "five guys", "wendy*", "taco bell", "chipotle", "shake shack", "popeyes",
    "nordsee", "hans im gluck", "hans im glück", "peter pane", "vapiano", "l'osteria", "losteria", "block house",
    "maredo", "dean & david", "dean and david", "sunrise burger", "max burgers", "sunset boulevard", "burger joint", "carls jr",
    "carl's jr", "el pollo loco", "pollo campero", "frisby", "kokoriko", "el corral", "crepes & waffles", "crepes y waffles",
    "mostaza", "mostaza ", "telepizza", "pans & company", "100 montaditos", "cien montaditos", "goiko", "vips",
    "toks", "sanborns", "el porton", "wings army", "wingstop", "buffalo wild wings", "chilis", "chili's",
    "applebees", "applebee's", "ihop", "denny's", "dennys", "olive garden", "cheesecake factory", "panera",
    "sushi itto", "sushi roll", "yoshinoya", "wok to walk", "wagamama", "nandos", "nando's", "itsu",
    "leon", "yorma*", "tortas", "taqueria", "taquería", "cocina economica", "fonda", "joe & the juice dk",
    "meyers", "jagger", "gasoline grill", "burger shack", "cocks & cows", "mad & kaffe", "original coffee", "coffee collective",
    "prolog", "andersen & maillard", "sliders", "sushi mania", "letz sushi", "rice bowl", "mcdonalds dk", "tibits",
    "hiltl", "coop restaurant", "migros restaurant", "migros take away", "kkiosk", "k kiosk", "sternen grill", "holy cow",
    "hitzberger", "yooji's", "yoojis", "negishi", "nooch", "cafe martinez", "café martínez", "bonafide",
    "the coffee store", "kentucky pizza", "guerrin", "güerrín", "el cuartito", "las cuartetas", "la mezzetta", "cafe tortoni",
    "café tortoni", "le pain quotidien ar", "burger 54", "dean & dennys", "mostaza ar", "wendys ar", "kansas", "la parolaccia",
    "don julio", "la cabrera", "el club de la milanesa", "tostado", "tostado cafe", "cafe registrado", "chungo", "volta",
  ],
  "Salidas": [
    "bar", "cerveceria", "cervecería", "pub", "biergarten", "brauhaus", "cantina", "antro",
    "discoteca", "boliche", "karaoke", "culture box", "kb3", "jolene", "niceto", "niceto club",
    "crobar",
  ],
  "Viajes": [
    "sixt", "hertz", "avis", "europcar", "enterprise rent", "budget rent", "ryanair", "easyjet",
    "lufthansa", "eurowings", "vueling", "iberia", "air europa", "aeromexico", "aeroméxico", "volaris",
    "viva aerobus", "vivaaerobus", "avianca", "latam", "wizz", "wizzair", "norwegian", "sas",
    "klm", "air france", "british airways", "united", "delta", "american airlines", "jetblue", "southwest",
    "spirit", "copa airlines", "sky airline", "jetsmart", "swiss", "swiss international", "easyjet ch", "aerolineas argentinas",
    "aerolíneas argentinas", "flybondi", "jetsmart ar", "buquebus", "colonia express", "booking", "booking.com", "expedia",
    "despegar", "trivago", "kayak", "skyscanner", "hurb", "decolar", "agoda", "hotels.com",
    "airbnb", "vrbo", "hostelworld", "ibis", "marriott", "hilton", "hyatt", "accor",
    "radisson", "holiday inn", "novotel", "mercure", "sheraton", "nh hotels", "melia", "barcelo",
    "riu", "iberostar", "motel one", "b&b hotels", "premier inn", "travelodge", "best western", "wyndham",
    "intercontinental", "tui", "jet2", "kiwi.com", "opodo", "edreams", "lastminute", "bravofly",
    "rumbo", "atrapalo", "almundo", "halcon viajes", "royal caribbean", "msc cruceros", "msc cruises", "costa cruceros",
    "norwegian cruise", "carnival cruise", "turkish airlines", "qatar airways", "emirates", "etihad", "finnair", "austrian airlines",
    "tap air portugal", "ita airways", "edelweiss", "condor", "transavia", "volotea", "aer lingus", "icelandair",
    "air canada", "qantas",
  ],
  "Educación": [
    "udemy", "coursera", "duolingo", "babbel", "skillshare", "masterclass", "platzi", "domestika",
    "edx", "udacity", "linkedin learning", "khan academy", "openclassrooms", "open university", "eth zurich", "epfl",
    "berlitz", "wall street english", "ielts", "toefl", "preply", "italki", "busuu", "rosetta stone",
    "datacamp", "codecademy", "pluralsight", "nebrija", "uned",
  ],
  "Ropa": [
    "shein", "zalando", "about you", "aboutyou", "asos", "zara", "h&m", "h m",
    "hm", "hennes", "c&a", "c a", "primark", "uniqlo", "mango", "pull & bear",
    "pull and bear", "pull&bear", "bershka", "stradivarius", "massimo dutti", "oysho", "lefties", "springfield",
    "desigual", "nike", "adidas", "puma", "foot locker", "footlocker", "jd sports", "snipes",
    "dafiti", "s.oliver", "s oliver", "esprit", "el ganso", "gap", "levis", "levi's",
    "tommy", "hugo boss", "boss", "ralph lauren", "lacoste", "guess", "michael kors", "ray-ban",
    "rayban", "sunglass hut", "hawkers", "timberland", "clarks", "birkenstock", "dr martens", "vans",
    "converse", "skechers", "flexi", "andrea", "price shoes", "deichmann", "reno", "gorbo",
    "ecco", "louis vuitton", "gucci", "prada", "hermes", "chanel", "dior", "burberry",
    "h&m dk", "zara dk", "bestseller", "vero moda", "jack & jones", "jack and jones", "only", "selected",
    "name it", "pieces", "vila", "samsoe", "samsøe", "samsoe samsoe", "ganni", "wood wood",
    "norse projects", "mads norgaard", "mads nørgaard", "stine goya", "baum und pferdgarten", "day birger", "by malene birger", "rains",
    "ecco dk", "skoringen", "eurosko", "nilson", "din sko", "boozt", "boozt.com", "zalando dk",
    "asos dk", "zalando ch", "h&m ch", "zara ch", "c&a ch", "chicoree", "chicorée", "tally weijl",
    "pkz", "companys", "vogele", "vögele", "dosenbach", "vögele shoes", "vogele shoes", "bata",
    "dafiti ar", "netshoes", "dexter", "moov", "rapsodia", "kosiuko", "47 street", "portsaid",
    "yagmour", "ayres", "wanama", "cheeky", "mimo", "mimo & co", "grisino", "prune",
    "lazaro", "lázaro", "sarkany", "ricky sarkany", "paruolo", "hush puppies", "kickers", "topper",
    "lacoste ar", "levis ar", "zara ar", "h&m ar", "nike ar", "adidas ar", "vans ar", "converse ar",
    "todomoda", "new balance", "reebok", "under armour", "the north face", "north face", "columbia", "patagonia",
    "calvin klein", "pepe jeans", "wrangler", "crocs", "hunkemoller", "calzedonia", "intimissimi", "tezenis",
    "bonprix", "kiabi", "jules", "celio", "camaieu", "promod", "mexx", "orsay",
    "new yorker", "takko", "ernsting's family", "reserved", "cropp", "sinsay", "mohito", "lindex",
    "kappahl", "gina tricot", "farfetch", "ssense", "mytheresa", "net-a-porter", "vinted", "depop",
    "cortefiel", "pedro del hierro", "women'secret", "womensecret", "scalpers", "bimba y lola",
  ],
  "Inversiones": [
    // brókers y apps de inversión ("saxo" a secas no: Saxo también es una librería danesa)
    "saxo bank", "saxotrader", "nordnet", "degiro", "trade republic", "interactive brokers", "ibkr", "etoro", "trading 212", "trading212",
    "scalable capital", "revolut trading", "revolut invest", "lightyear", "freetrade", "robinhood", "charles schwab", "schwab",
    "fidelity", "vanguard", "blackrock", "ishares", "swissquote", "postfinance trading", "yuh", "true wealth", "viac",
    "myinvestor", "indexa capital", "indexa", "finizens", "openbank broker", "inbestme", "iol invertironline", "invertironline",
    "balanz", "cocos capital", "ppi inversiones", "bull market brokers", "gbm", "gbm+", "cetesdirecto", "cetes directo", "kuspit",
    "nutmeg", "moneyfarm", "wealthsimple", "betterment", "wealthfront", "acorns",
    // cripto
    "binance", "coinbase", "kraken", "bitpanda", "bitstamp", "crypto.com", "bybit", "okx", "kucoin", "bitvavo", "bit2me", "lemon cash",
    "buenbit", "ripio", "bitso", "satoshi tango", "firi", "swissborg", "ledger", "trezor",
    // fondos y pensión
    "fondo de inversion", "fondo de inversión", "plan de pensiones", "pensionsopsparing", "aldersopsparing", "aktiesparekonto", "investeringskonto",
  ],
};

/**
 * Giros genéricos: palabras que describen el tipo de negocio aunque no conozcamos la marca.
 * Cubren español, alemán, danés, inglés, portugués e italiano. Se evalúan después de las marcas.
 */
export const GIROS_EGRESOS: Record<CategoriaEgreso, string[]> = {
  "Alimentación": [
    "bakery", "backerei", "bäckerei", "baecker*", "bager*", "bageri", "konditorei", "panaderia", "panadería", "pasteleria", "pastelería", "reposteria", "repostería", "food", "foods", "comida", "eis", "eiscafe", "eisdiele", "helader*", "gelat*", "ice cream", "juice", "jugos", "smoothie", "boba", "bubble tea", "te ", "tea", "chai", "deli", "delikatessen", 
  ],
  "Supermercado": [
    "supermercado", "supermercados", "supermerc*", "supermarkt", "supermarket", "supermarche", "supermarché", "supermercato", "alimentari", "epicerie", "épicerie", "super", "hipermercado", "hypermarkt", "minisuper", "mini super", "minimarket", "mini market", "market", "markt", "mercado", "mercadito", "abarrotes", "tienda de conveniencia", "conveniencia", "convenience", "kiosk", "kiosko", "spätkauf", "spaetkauf", "spati", "späti", "purvis", "købmand", "kobmand", "dagligvarer", "grocery", "groceries", "lebensmittel", "getränke", "getraenke", "getrankemarkt", "getränkemarkt", "bio markt", "biomarkt", "biolade*", "reformhaus", "drogerie", "drugstore", "drogería", "carniceria", "carnicería", "fleischer*", "metzger*", "slagter", "fruteria", "frutería", "verduleria", "verdulería", "obst", "gemüse", "gemuse", "frutas y verduras", "tortilleria", "tortillería", "pescaderia", "pescadería", "fisch", "wochenmarkt", "tianguis", "recaudería", "recauderia", "cremería", "cremeria", "lacteos", "lácteos", "vinoteca", "weinhandlung", "vin & sprit", "vinmonopol", "licores", "licoreria", "licorería",
  ],
  "Transporte": [
    "gasolinera", "gasolineria", "gas station", "fuel", "combustible", "benzin", "diesel", "tankstelle", "tank", "servicentro", "estacion de servicio", "estación de servicio", "eds", "autolavado", "car wash", "carwash", "waschanlage", "lavado de autos", "lavadero", "taller", "taller mecanico", "taller mecánico", "mecanico", "mecánico", "werkstatt", "autowerkstatt", "kfz", "reifen", "llantas", "llantera", "vulcanizadora", "refaccionaria", "autopartes", "autozone", "parking", "parkhaus", "parkplatz", "parkering", "estacionamiento", "pensión de autos", "pension", "valet", "peaje", "toll", "maut", "autobahn", "taxi", "taxis", "taxa", "sitio", "radio taxi", "transporte", "transport", "autobus", "autobús", "bus", "camion", "camión", "metro", "tram", "tranvia", "tranvía", "s-bahn", "u-bahn", "bahn", "tren", "train", "tog", "færge", "faerge", "transbordador", "lufthavn", "flight", "bike", "bici", "fahrrad", "cykel", "scooter", "e-scooter", "roller", "moto", "verificentro", "licencia de conducir",
  ],
  "Servicios": [
    "luz", "electricidad", "energia", "energía", "energie", "strom", "elektrizität", "elektricitet", "el-selskab", "gas", "erdgas", "agua", "water", "wasser", "vand", "vandværk", "vandvaerk", "acueducto", "alcantarillado", "aseo", "basura", "abfall", "renovation", "internet", "wifi", "fibra", "telefon*", "teléfono", "telefono", "telefonia", "telefonía", "mobil*", "movil", "móvil", "celular", "handy", "prepago", "recarga", "recargas", "aufladung", "guthaben", "cable", "kabel", "television", "televisión", "tv", "streaming plan", "seguro", "seguros", "versicherung", "forsikring", "insurance", "renta", "rent", "alquiler", "arriendo", "miete", "husleje", "hipoteca", "mortgage", "hypothek", "credito", "crédito", "prestamo", "préstamo", "kredit", "darlehen", "lån", "laan", "cuota", "comision", "comisión", "gebühr", "gebuehr", "gebyr", "fee", "anualidad", "membresia", "membresía", "mitgliedsbeitrag", "kontingent", "impuesto*", "steuer*", "skat", "tax", "predial", "tenencia", "multa", "bußgeld", "bussgeld", "bøde", "bode", "notaria", "notaría", "notar", "abogado", "abogados", "anwalt", "rechtsanwalt", "advokat", "contador", "contadora", "steuerberater", "revisor", "asesoria", "asesoría", "consultoria", "consultoría", "kita", "vuggestue", "børnehave", "bornehave", "kurs", "tintoreria", "tintorería", "lavanderia", "lavandería", "reinigung", "wäscherei", "waescherei", "vaskeri", "renseri", "laundry", "dry clean*", "cerrajeria", "cerrajería", "schlüsseldienst", "schluesseldienst", "låsesmed", "plomer*", "klempner", "vvs", "electricista", "elektriker", "jardineria", "jardinería", "gärtner", "gaertner", "limpieza", "reinigungsservice", "rengøring", "rengoring", "housekeeping", "mudanza", "umzug", "flytning", "moving", "paqueteria", "paquetería", "dhl", "fedex", "ups", "estafeta", "correos", "post", "deutsche post", "postnord", "gls", "hermes paket", "dpd", "servientrega", "coordinadora", "interrapidisimo", "interrapidísimo", "mensajeria", "mensajería", "envio", "envío", "shipping", "veterinario servicio",
  ],
  "Entretenimiento": [
    "cine", "cinema", "kino", "biograf", "teatro", "theater", "theatre", "concierto", "konzert", "koncert", "concert", "festival", "museo", "museum", "galeria de arte", "galería de arte", "kunst", "zoo", "zoologico", "zoológico", "acuario", "aquarium", "parque", "park", "parque de diversiones", "freizeitpark", "forlystelse*", "tivoli", "feria", "kirmes", "bowling", "billar", "billard", "arcade", "spielhalle", "spielothek", "juegos", "games", "gaming", "videojuego*", "spiele", "spiel", "apuesta*", "wetten", "sportwetten", "spil", "lotto", "loteria", "lotería", "lotteri", "rifa", "musica", "música", "musik", "music", "libros digitales", "podcast", "suscripcion entretenimiento", "hobby", "hobbies", "manualidades", "bastel*", "hobbyshop", "spa", "sauna", "wellness", "masaje", "massage", "masaj*", "termas", "balneario", "therme", "badeland", "piscina", "schwimmbad", "svømmehal", "svommehal", "alberca", "golf", "tenis", "tennis", "padel", "pádel", "escalada", "kletter*", "boulder*", "klatre*", "ski", "esqui", "esquí", "surf", "buceo", "tauch*", "dyk*", "paintball", "escape room", "kart", "karting", "go-kart", "gokart", "trampolin*", "jump",
  ],
  "Salud": [
    "farmacia", "farmacias", "farmac*", "pharmacy", "pharmacie", "apotheke", "apothek*", "apotek*", "drogueria", "droguería", "botica", "boticas", "medic*", "médic*", "medizin*", "arzt", "ärzt*", "aerzt*", "laege", "læge", "læger", "laeger", "doctor*", "doktor", "dr.", "consultorio", "consulta medica", "consulta médica", "praxis", "sprechstunde", "hospital", "hospitales", "krankenhaus", "klinik*", "clinic*", "clínic*", "clinica", "sygehus", "hospice", "urgencias", "emergency", "notaufnahme", "skadestue", "ambulancia", "ambulance", "rettungsdienst", "laboratorio", "laboratorios", "labor", "laboratory", "laboratorium", "analisis", "análisis", "blutbild", "rayos x", "radiolog*", "röntgen", "roentgen", "ultrasonido", "ecografia", "ecografía", "resonancia", "mri", "mrt", "tomografia", "tomografía", "ct scan", "dentist*", "dental", "odontolog*", "zahn*", "tandlæge", "tandlaege", "tandpleje", "ortodoncia", "orthodont*", "kieferorthop*", "oftalmolog*", "augenarzt", "øjenlæge", "ojenlaege", "optica", "óptica", "optik*", "optometr*", "lentes", "brille*", "briller", "gafas", "anteojos", "contactlinsen", "lentes de contacto", "kontaktlinser", "dermatolog*", "hautarzt", "hudlæge", "hudlaege", "ginecolog*", "gynäkolog*", "gynaekolog*", "frauenarzt", "gynækolog*", "pediatr*", "kinderarzt", "børnelæge", "bornelaege", "cardiolog*", "kardiolog*", "hjertelæge", "hjertelaege", "neurolog*", "nervenarzt", "psiquiatr*", "psychiat*", "psykiat*", "psicolog*", "psycholog*", "psykolog*", "terapia", "therapie", "terapi", "terapeuta", "therapeut*", "fisioterap*", "physiotherap*", "physio", "fysioterap*", "kinesiolog*", "quiropract*", "chiropract*", "chiroprakt*", "kiropraktor", "kiropraktik", "osteopat*", "osteopath*", "acupuntura", "akupunktur", "podolog*", "podiatr*", "fußpflege", "fusspflege", "fodpleje", "fodterapeut", "nutriolog*", "nutricion*", "nutrición", "ernährungsberat*", "ernaehrungsberat*", "diætist", "diaetist", "dietista", "veterinari*", "veterinaria", "tierarzt", "tierärzt*", "tieraerzt*", "dyrlæge", "dyrlaege", "dyreklinik", "vet ", "vet clinic", "gym", "gimnasio", "fitness", "fitnessstudio", "fitnesscenter", "fitnesscentre", "trainingslager", "sportstudio", "sportverein", "sportsklub", "idrætsforening", "idraetsforening", "crossfit", "yoga", "pilates", "spinning", "natacion", "natación", "schwimm*", "svømme*", "svomme*", "salud", "health", "gesundheit", "sundhed", "bienestar", "sanidad", "seguro medico", "seguro médico", "krankenkasse", "krankenversicherung", "sygeforsikring", "sygesikring", "obra social", "prepaga", "eps", "medicina prepagada", "ortopedia", "orthopädie", "orthopaedie", "ortopæd*", "ortopaed*", "audiolog*", "hörgeräte", "hoergeraete", "høreapparat*", "horeapparat*", "protesis", "prótesis", "prothese",
  ],
  "Compras": [
    "tienda", "tiendas", "store", "shop", "laden", "geschäft", "geschaeft", "butik", "almacen", "almacén", "almacenes", "bazar", "bazaar", "mercería", "merceria", "outlet", "centro comercial", "einkaufszentrum", "shopping center", "storcenter", "mall", "plaza comercial", "wäsche", "joyeria", "joyería", "juwelier", "jewelry", "jewellery", "guldsmed", "smykker", "relojeria", "relojería", "uhren", "watches", "ure", "optica moda", "perfumeria", "perfumería", "parfümerie", "parfuemerie", "perfume", "parfum", "parfume", "cosmetic*", "cosmétic*", "kosmetik", "belleza", "beauty", "schönheit", "skønhed", "skonhed", "peluqueria", "peluquería", "estetica", "estética", "salon", "salón", "friseur", "frisør", "frisor", "hair", "barberia", "barbería", "barbershop", "barber", "barbier", "nails", "uñas", "manicure", "manicura", "nagelstudio", "negle", "spa de uñas", "electronica", "electrónica", "electronics", "elektronik", "electrodomesticos", "electrodomésticos", "appliances", "haushaltsgeräte", "haushaltsgeraete", "hvidevarer", "computadora*", "computer*", "laptop*", "notebook*", "pc", "telefonos", "teléfonos", "celulares", "handyshop", "phone shop", "mobiltelefon", "smartphone", "accesorios", "accessories", "zubehör", "zubehoer", "tilbehør", "tilbehor", "muebles", "mueblería", "muebleria", "möbel", "moebel", "furniture", "møbler", "mobler", "decoracion", "decoración", "deko", "dekoration", "home decor", "hogar", "home", "haushalt", "casa y jardin", "casa y jardín", "jardin", "jardín", "garten", "have", "gartencenter", "havecenter", "vivero", "gärtnerei", "gaertnerei", "planteskole", "blumen", "blomster", "flores", "floreria", "florería", "flowers", "florist*", "ferreteria", "ferretería", "hardware store", "baumarkt", "byggemarked", "eisenwaren", "isenkram", "bricolaje", "diy", "pinturas", "farben", "maling", "materiales", "baustoffe", "byggematerialer", "construccion", "construcción", "bau", "byggeri", "juguetes", "jugueteria", "juguetería", "toys", "toy", "spielzeug", "spielwaren", "legetøj", "legetoj", "libros", "libreria", "librería", "books", "bookstore", "buchhandlung", "bücher", "buecher", "boghandel", "bøger", "boger", "papeleria", "papelería", "stationery", "schreibwaren", "papirvarer", "regalos", "gifts", "geschenke", "gaver", "souvenir*", "artesania", "artesanía", "kunsthandwerk", "kunsthåndværk", "deportes", "sports", "sport", "sportgeschäft", "sportgeschaeft", "sportsbutik", "articulos deportivos", "artículos deportivos", "bicicletas", "bike shop", "fahrradladen", "cykelhandler", "musica instrumentos", "instrumentos", "musikhaus", "musikinstrument*", "fotografia", "fotografía", "foto", "photo", "kamera", "camara", "cámara", "mascotas", "pet shop", "petshop", "tierbedarf", "fressnapf", "zoo plus", "zooplus", "dyrehandel", "kæledyr", "kaeledyr", "maxi zoo", "petco", "petsmart", "+kota", "maskota", "petlove", "vape", "vapeo", "tabaqueria", "tabaquería", "tabak", "tobak", "estanco", "tabaco", "cigarros", "cigarettes", "duty free", "dutyfree", "segunda mano", "second hand", "secondhand", "vintage", "thrift", "genbrug", "flohmarkt", "loppemarked", 
  ],
  "Restaurantes": [
    "restaurant*", "restaurante*", "ristorante", "trattoria", "pizzeria", "pizzer*", "sushi", "ramen",
    "cafe", "café", "cafeteria", "cafetería", "coffee", "kaffee", "kaffe", "burger*",
    "hamburgues*", "kebab", "doner", "döner", "imbiss", "grill", "asador", "parrilla",
    "churrasc*", "steakhouse", "bistro", "brasserie", "gastro*", "cocina", "mariscos", "marisqueria",
    "marisquería", "taco*", "tacos", "torter*", "antojitos", "bar restaurante", "smorrebrod", "smørrebrød",
    "pølse*", "polse*", "is bar", "tapas", "tapería", "taperia", "cerveceria restaurante",
  ],
  "Salidas": [
    "cantina bar", "bodega bar", "boliche", "bar", "bares", "cantina", "pub", "kneipe",
    "bodega ", "værtshus", "vaertshus", "brauerei", "bryggeri", "cerveceria", "cervecería", "brewery",
    "taproom", "cocteleria", "coctelería", "cocktail*", "disco", "discoteca", "discothek", "natklub",
    "nightclub", "club nocturno", "antro", "karaoke", "hookah", "shisha", "lounge", "nachtclub",
    "taberna", "chiringuito", "bierhaus", "wine bar", "weinbar", "cocktailbar", "cocktail bar",
  ],
  "Viajes": [
    "ferry", "aeropuerto", "airport", "flughafen", "airline", "aerolinea", "aerolínea", "vuelo",
    "hotel*", "hotels", "hostel*", "hostal", "motel", "resort", "alojamiento", "unterkunft",
    "guesthouse", "bed and breakfast", "ferienwohnung", "apartamento turistico", "agencia de viajes", "reisebuero", "reisebüro", "rejsebureau",
    "travel agency", "tour*", "excursion*", "crucero*", "cruise*", "viaje*", "travel", "seguro de viaje",
  ],
  "Educación": [
    "colegio", "escuela", "escuela ", "universidad", "universität", "universitet", "schule", "skole",
    "kindergarten", "guarderia", "guardería", "curso", "cursos", "academia", "sprachschule", "school",
    "university", "academy", "bootcamp", "tutor*", "tuition", "matricula", "colegiatura", "idiomas",
    "language school", "sprachkurs", "escuela de idiomas", "education", "educacion", "kursus", "hochschule", "fachhochschule",
    "campus",
  ],
  "Ropa": [
    "boutique", "ropa", "clothing", "clothes", "kleidung", "mode", "moda", "fashion",
    "tøj", "toj", "zapateria", "zapatería", "zapatos", "calzado", "shoes", "schuhe",
    "sko", "sneaker*", "lenceria", "lencería", "waesche", "undertøj", "undertoj", "tianguis ropa",
    "bekleidung", "modehaus", "tienda de ropa", "ropa interior", "jeans", "camiseria", "sastreria",
  ],
  "Inversiones": [
    "inversion", "inversión", "inversiones", "invest", "investment*", "investing", "investering*", "anlage", "aktie*", "acciones", "etf",
    "broker", "bróker", "trading", "cripto*", "crypto*", "bitcoin", "btc", "ethereum", "fondo indexado", "fondos indexados", "plazo fijo",
    "deposito a plazo", "depósito a plazo", "cetes", "bonos", "obligaciones",
  ],
};

export const MARCAS_INGRESOS: Record<CategoriaIngreso, string[]> = {
  "Nómina": ["nomina", "nómina", "payroll", "quincena", "pago de nomina", "pago de nómina", "abono nomina", "abono nómina", "dispersion", "dispersión", "aguinaldo", "bono", "bonus", "prima", "vacaciones", "feriepenge", "urlaubsgeld", "weihnachtsgeld", "su", "sygedagpenge", "dagpenge", "arbeitslosengeld", "kindergeld", "børnepenge", "bornepenge", "elterngeld", "pension", "pensión", "rente", "jubilacion", "jubilación"],
  "Salario": ["sueldo", "salario", "salary", "gehalt", "lohn", "lon", "løn", "paycheck", "wage", "wages"],
  "Freelance": ["upwork", "fiverr", "freelancer", "toptal", "malt", "workana", "paypal", "stripe", "stripe payout", "deel", "remote.com", "wise", "transferwise", "payoneer", "factura", "invoice", "rechnung", "faktura", "honorarios", "honorar", "honorar*", "servicios profesionales", "consultoria", "consultoría", "cliente", "client", "kunde", "kunden", "proyecto", "project", "projekt", "gumroad", "lemon squeezy", "lemonsqueezy", "paddle", "shopify payout", "etsy payout", "amazon payout", "adsense", "google adsense", "youtube payout", "twitch payout", "patreon payout", "substack", "ko-fi", "kofi", "buy me a coffee", "airbnb payout", "airbnb", "uber payout", "didi conductor", "rappi payout"],
  "Otros ingresos": ["transferencia", "transfer", "überweisung", "ueberweisung", "overførsel", "overforsel", "spei", "bizum", "mobilepay", "mobile pay", "paypal amigos", "venmo", "zelle", "cash app", "cashapp", "revolut", "n26", "deposito", "depósito", "deposit", "einzahlung", "indbetaling", "abono", "reembolso", "reintegro", "devolucion", "devolución", "refund", "erstattung", "rückerstattung", "rueckerstattung", "refusion", "tilbagebetaling", "cashback", "cash back", "recompensa", "reward", "rewards", "intereses", "interes", "interés", "interest", "zinsen", "renter", "rendimiento", "rendimientos", "dividendo", "dividendos", "dividende", "dividend", "udbytte", "venta", "sale", "verkauf", "salg", "vinted", "wallapop", "ebay kleinanzeigen", "kleinanzeigen", "dba", "den blå avis", "den bla avis", "marktplaats", "regalo", "gift", "geschenk", "gave", "premio", "prize", "gewinn", "gevinst", "loteria premio", "lotto gewinn", "beca", "scholarship", "stipendium", "stipendie", "apoyo", "subsidio", "zuschuss", "tilskud", "herencia", "erbschaft", "arv", "alquiler cobrado", "renta cobrada", "mieteinnahme", "lejeindtægt", "lejeindtaegt"],
};
