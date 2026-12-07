/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP ENGINEERING & CONSTRUCTION — SKEDARI I PËRMBAJTJES
   ---------------------------------------------------------------------
   KY ËSHTË SKEDARI JUAJ. Gjithçka që shihet në faqe — teksti, shërbimet,
   projektet, numri i telefonit — ndodhet këtu.

   Skedarët e tjerë (index.html, style.css, script.js, drafting.js) nuk
   kanë nevojë të preken.

   THIS IS THE FILE YOU EDIT. Everything visible on the site lives here.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. KONTAKTI
   DISPLAY_PHONE = si shihet numri. CALL_PHONE = si telefonohet
   (kod shteti + shifra, pa hapësira).
   --------------------------------------------------------------------- */
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const EMAIL         = "info@zonegroup-ks.com";   // ← ndërroni me email-in tuaj
const CITY          = "Prishtinë & Mitrovicë, Kosovë";
const SITE_URL      = "https://engineering-construction.zonegroup-ks.com/";
const LAST_UPDATED  = "Gusht 2026";

/* ---------------------------------------------------------------------
   2. NAVIGIMI
   --------------------------------------------------------------------- */
const NAV = [
  { label: "Shërbimet",  href: "#sherbimet" },
  { label: "Procesi",    href: "#procesi" },
  { label: "Sistemet",   href: "#sistemet" },
  { label: "Projektet",  href: "#projektet" },
  { label: "Kontakt",    href: "#oferta" }
];

/* ---------------------------------------------------------------------
   3. HERO
   --------------------------------------------------------------------- */
const HERO = {
  eyebrow: "Inxhinieri · Instalime · Ndërtim",
  titleLine1: "Inxhinieri",
  titleLine2: "që merr formë.",
  tagline:
    "Nga koordinimi teknik dhe instalimet deri te ndërtimi dhe përfundimi " +
    "final — realizojmë projekte me fokus në cilësi, funksionalitet dhe detaje.",
  ctaPrimary:   { label: "Kërko ofertë",    href: "#oferta" },
  ctaSecondary: { label: "Shiko shërbimet", href: "#sherbimet" },
  facts: [
    { label: "Baza",       value: CITY },
    { label: "Disiplina",  value: "8 fusha teknike" },
    { label: "Fushëveprimi", value: "Projekt deri në dorëzim" }
  ]
};

/* ---------------------------------------------------------------------
   4. SHËRBIMET
   Fushat: title, headline, text, items[], icon.
   Emrat e ikonave: engineering, systems, hvac, construction,
   steel, assembly, fitout, renovation.
   --------------------------------------------------------------------- */
const SERVICES = [
  {
    id: "inxhinieri",
    icon: "engineering",
    title: "Inxhinieri",
    headline: "Zgjidhje të menduara para se të ndërtohen.",
    text:
      "Puna inxhinierike fillon para se të vendoset materiali i parë. Analizojmë " +
      "objektin, përcaktojmë zgjidhjet teknike dhe i koordinojmë disiplinat mes " +
      "vete, që zbatimi të ecë pa ndërprerje dhe pa ndryshime të panevojshme.",
    items: [
      "Analizë teknike e objektit",
      "Koordinim projekti",
      "Zgjidhje teknike dhe alternativa",
      "Planifikim i instalimeve",
      "Përgatitje për zbatim",
      "Koordinim ndërmjet disiplinave",
      "Mbështetje teknike gjatë realizimit"
    ]
  },
  {
    id: "instalime",
    icon: "systems",
    title: "Instalime teknike",
    headline: "Sisteme teknike që funksionojnë si një tërësi.",
    text:
      "Instalimet nuk janë shtresa e fundit e një objekti — ato duhet të " +
      "koordinohen me arkitekturën dhe strukturën që nga fillimi. Kështu " +
      "shmangen ndërhyrjet e mëvonshme, kalimet e paparashikuara dhe " +
      "kompromiset në tavane e mure.",
    items: [
      "Instalime elektrike",
      "Instalime mekanike",
      "Ventilim dhe klimatizim",
      "Hidroteknikë sipas nevojës",
      "Sisteme low-voltage (rrymë e dobët)",
      "Sisteme teknike të ndërtesës",
      "Koordinim me strukturën dhe arkitekturën"
    ]
  },
  {
    id: "hvac",
    icon: "hvac",
    title: "HVAC",
    headline: "Komfort, klimë dhe efikasitet për çdo hapësirë.",
    text:
      "Sisteme ngrohjeje, ventilimi dhe klimatizimi për objekte banimi, " +
      "komerciale dhe industriale — të dimensionuara sipas hapësirës, të " +
      "instaluara me kujdes dhe të balancuara para dorëzimit.",
    items: [
      "Ngrohje dhe ftohje",
      "Ventilim dhe rekuperim",
      "Sisteme klime",
      "Kanale ajri (ductwork)",
      "Fan coil dhe AHU",
      "Pompa termike sipas projektit",
      "Dhoma teknike dhe makinerie",
      "Integrim i sistemit të kontrollit",
      "Balancim dhe vënie në punë (commissioning)"
    ]
  },
  {
    id: "ndertimore",
    icon: "construction",
    title: "Punime ndërtimore",
    headline: "Zbatim i pastër, sipas projektit.",
    text:
      "Realizojmë punimet ndërtimore me theks te saktësia e zbatimit dhe " +
      "koordinimi me instalimet. Çdo fazë përgatitet ashtu që faza tjetër të " +
      "mos ketë nevojë të korrigjojë atë të mëparshmen.",
    items: [
      "Punime strukturore sipas fushëveprimit",
      "Mure dhe ndarje",
      "Fasada",
      "Suvatim",
      "Estrih dhe përgatitje dyshemesh",
      "Dysheme dhe tavane",
      "Punime të brendshme",
      "Përgatitje të hapësirave për fazat teknike"
    ]
  },
  {
    id: "metalike",
    icon: "steel",
    title: "Konstrukcione metalike",
    headline: "Konstrukcione të projektuara për forcë dhe precizion.",
    text:
      "Nga projektimi te prodhimi dhe montimi në terren. Elementet metalike " +
      "përgatiten me matje të sakta dhe integrohen me objektin ekzistues pa " +
      "improvizime në vendndërtim.",
    items: [
      "Struktura mbajtëse",
      "Platforma teknike",
      "Shkallë dhe parmakë",
      "Mbulesa dhe korniza",
      "Struktura industriale",
      "Mbështetëse për pajisje dhe instalime",
      "Elemente të personalizuara",
      "Montim në terren"
    ]
  },
  {
    id: "montime",
    icon: "assembly",
    title: "Montime teknike",
    headline: "Montim i saktë. Rezultat i qëndrueshëm.",
    text:
      "Montimi është momenti ku projekti bëhet objekt. Pajisjet dhe sistemet " +
      "vendosen sipas pozicioneve të koordinuara, me mbështetëse të " +
      "dimensionuara dhe qasje të lehtë për mirëmbajtje.",
    items: [
      "Montim i pajisjeve teknike",
      "Montim strukturash",
      "Sisteme mekanike",
      "Kanale HVAC",
      "Panele dhe korniza teknike",
      "Mbështetëse dhe ankorime",
      "Pozicionim sipas koordinimit teknik"
    ]
  },
  {
    id: "fitout",
    icon: "fitout",
    title: "Fit-out dhe përfundim",
    headline: "Nga hapësira e papërfunduar te objekti gati për përdorim.",
    text:
      "Marrim hapësirën në gjendje bruto dhe e dorëzojmë të përfunduar — me " +
      "instalime funksionale, finiturë të pastër dhe detaje të kontrolluara " +
      "para dorëzimit.",
    items: [
      "Ndarje të brendshme",
      "Tavane dhe dysheme",
      "Ndriçim dhe instalime",
      "Lyerje dhe finiturë",
      "Elemente dekorative",
      "Koordinim teknik i fazave",
      "Kontroll dhe përfundim final"
    ]
  },
  {
    id: "renovim",
    icon: "renovation",
    title: "Renovim dhe modernizim",
    headline: "Objektet ekzistuese, të përshtatura për kërkesat e sotme.",
    text:
      "Objektet e vjetra shpesh kanë strukturë të mirë por sisteme të " +
      "vjetruara. Ndërhyjmë me plan, duke ruajtur atë që funksionon dhe duke " +
      "zëvendësuar atë që nuk i përgjigjet më përdorimit.",
    items: [
      "Rikonstruksion i hapësirave",
      "Ndryshim dhe zëvendësim instalimesh",
      "Modernizim i sistemeve HVAC",
      "Ndryshim i layout-it",
      "Përforcime sipas nevojës",
      "Përmirësim funksional i hapësirave",
      "Fit-out i ri"
    ]
  }
];

/* ---------------------------------------------------------------------
   5. NGA PROJEKTI TE REALIZIMI — vija kohore
   --------------------------------------------------------------------- */
const TIMELINE = {
  eyebrow: "Rrjedha e punës",
  title: "Nga projekti te realizimi",
  text:
    "Çdo objekt kalon nëpër të njëjtat faza. Dallimi qëndron te sa mirë " +
    "lidhen ato mes vete.",
  steps: [
    { label: "Analizë",             note: "Objekti, kushtet, kërkesat" },
    { label: "Inxhinieri",          note: "Zgjidhjet teknike" },
    { label: "Planifikim",          note: "Fazat dhe radha e punimeve" },
    { label: "Instalime & Ndërtim", note: "Zbatimi në terren" },
    { label: "Montim",              note: "Pajisjet dhe sistemet" },
    { label: "Finishing",           note: "Finiturë dhe detaje" },
    { label: "Testim & Dorëzim",    note: "Kontroll, balancim, dorëzim" }
  ]
};

/* ---------------------------------------------------------------------
   6. SISTEMET TEKNIKE — diagrami i koordinimit
   --------------------------------------------------------------------- */
const SYSTEMS = {
  eyebrow: "Koordinim multidisiplinar",
  title: "Disiplina të ndara. Një objekt i vetëm.",
  text:
    "Arkitektura, struktura dhe sistemet teknike ndajnë të njëjtën hapësirë. " +
    "Kur planifikohen së bashku, tavanet mbyllen pa surpriza dhe instalimet " +
    "mbeten të qasshme për mirëmbajtje.",
  nodes: [
    { label: "Arkitekturë",     note: "Hapësira dhe finiturat" },
    { label: "Strukturë",       note: "Mbajtja dhe kalimet" },
    { label: "HVAC",            note: "Ajri, ngrohja, ftohja" },
    { label: "Elektrikë",       note: "Fuqia dhe ndriçimi" },
    { label: "Sisteme teknike", note: "Kontrolli dhe siguria" }
  ],
  result: "Një projekt i koordinuar",
  resultNote:
    "Një bashkëbisedues për të gjitha disiplinat — jo pesë kontraktorë që " +
    "takohen për herë të parë në vendndërtim."
};

/* ---------------------------------------------------------------------
   7. SEKSIONET ME FOKUS
   --------------------------------------------------------------------- */
const FEATURES = [
  {
    id: "hvac-mechanical",
    eyebrow: "HVAC & Mekanikë",
    title: "Klimë e kontrolluar, e instaluar me plan.",
    text:
      "Sistemet mekanike dimensionohen sipas hapësirës dhe përdorimit të saj. " +
      "Kanalet, dhomat teknike dhe pajisjet pozicionohen që të jenë të " +
      "qasshme, të heshtura dhe të balancuara para se objekti të dorëzohet.",
    points: [
      "Kanale ajri të përgatitura dhe të montuara me saktësi",
      "Dhoma teknike me qasje për servisim",
      "Ventilim i dimensionuar sipas hapësirës",
      "Instalime në tavan të koordinuara me ndriçimin",
      "Pajisje komerciale dhe industriale",
      "Balancim dhe kontroll para dorëzimit"
    ],
    image: "images/hvac-mechanical.svg",
    imageAlt: "Kanale ventilimi dhe pajisje mekanike në një dhomë teknike",
    reverse: false
  },
  {
    id: "construction-fitout",
    eyebrow: "Ndërtim & Fit-out",
    title: "Nga struktura te hapësira e përfunduar.",
    text:
      "E njëjta ekip ndjek objektin nga faza bruto deri te dorëzimi. Kjo do të " +
      "thotë se instalimet dihen para se muret të mbyllen, dhe finiturat nuk " +
      "hapen sërish për korrigjime.",
    sequence: ["Struktura", "Instalimet", "Muret & Tavanet", "Finishing", "Hapësira e përfunduar"],
    points: [
      "Ndarje, tavane dhe dysheme",
      "Koordinim i fazave me instalimet",
      "Finiturë e kontrolluar në detaje",
      "Zyra, hotele, dyqane, restorante dhe banesa"
    ],
    image: "images/construction-fitout.svg",
    imageAlt: "Hapësirë e brendshme në kalim nga faza bruto te finitura",
    reverse: true
  },
  {
    id: "steel",
    eyebrow: "Konstrukcione metalike",
    title: "Projektim, prodhim, montim.",
    text:
      "Elementet metalike përgatiten sipas matjeve të objektit dhe montohen " +
      "si pjesë e tërësisë — jo si shtesë e improvizuar në fund të punës.",
    points: [
      "Prodhim sipas matjeve të terrenit",
      "Struktura mbajtëse dhe korniza",
      "Platforma, shkallë dhe parmakë",
      "Detaje industriale me tolerancë të kontrolluar",
      "Montim dhe integrim me objektin"
    ],
    image: "images/steel-structure.svg",
    imageAlt: "Konstruksion metalik me korniza dhe platformë teknike",
    reverse: false
  }
];

/* ---------------------------------------------------------------------
   8. PROJEKTET
   Faqja shfaq VETËM projektet e publikuara dhe të përfunduara:
     placeholder: false   hyrja është projekt real, jo shembull
     published:   true    projekti publikohet në faqe
     completed:   true    projekti është realizuar (i përfunduar)
   Gjashtë hyrjet `placeholder: true` më poshtë janë shembuj strukturorë
   dhe nuk shfaqen kurrë në faqe. Kopjoni njërën, plotësoni të dhënat
   reale dhe vendosni tri vlerat si më sipër.

   Derisa të mos ketë asnjë projekt të publikuar dhe të përfunduar, i
   gjithë seksioni "Projektet" dhe çdo lidhje drejt #projektet (menyja
   në desktop dhe në celular) fshihen vetë. Projekti i parë i tillë i
   kthen ato, pa ndryshim tjetër.

   Only published, completed projects are shown. While there are none,
   the Projects section and every link to #projektet stay hidden.
   --------------------------------------------------------------------- */

const PROJECT_FILTERS = [
  { label: "Të gjitha", value: "all" },
  { label: "Banim",     value: "Banim" },
  { label: "Komercial", value: "Komercial" },
  { label: "Hotelieri", value: "Hotelieri" },
  { label: "Industri",  value: "Industri" },
  { label: "Renovim",   value: "Renovim" },
  { label: "Fit-out",   value: "Fit-out" }
];

const PROJECTS = [
  {
    placeholder: true,
    published: false,
    completed: false,
    name: "Emri i projektit",
    category: "Komercial",
    type: "Objekt zyrash",
    location: "Lokacioni",
    year: "Viti",
    services: ["Instalime teknike", "HVAC", "Fit-out"],
    summary: "Përshkrim i shkurtër i fushëveprimit të realizuar në këtë objekt.",
    image: "images/project-office.svg"
  },
  {
    placeholder: true,
    published: false,
    completed: false,
    name: "Emri i projektit",
    category: "Banim",
    type: "Kompleks banimi",
    location: "Lokacioni",
    year: "Viti",
    services: ["Punime ndërtimore", "Instalime teknike"],
    summary: "Përshkrim i shkurtër i fushëveprimit të realizuar në këtë objekt.",
    image: "images/project-residential.svg"
  },
  {
    placeholder: true,
    published: false,
    completed: false,
    name: "Emri i projektit",
    category: "Hotelieri",
    type: "Hotel",
    location: "Lokacioni",
    year: "Viti",
    services: ["HVAC", "Fit-out", "Montime"],
    summary: "Përshkrim i shkurtër i fushëveprimit të realizuar në këtë objekt.",
    image: "images/project-hospitality.svg"
  },
  {
    placeholder: true,
    published: false,
    completed: false,
    name: "Emri i projektit",
    category: "Industri",
    type: "Objekt industrial",
    location: "Lokacioni",
    year: "Viti",
    services: ["Konstrukcione metalike", "Montime teknike"],
    summary: "Përshkrim i shkurtër i fushëveprimit të realizuar në këtë objekt.",
    image: "images/project-industrial.svg"
  },
  {
    placeholder: true,
    published: false,
    completed: false,
    name: "Emri i projektit",
    category: "Renovim",
    type: "Rikonstruksion",
    location: "Lokacioni",
    year: "Viti",
    services: ["Renovim", "Modernizim HVAC"],
    summary: "Përshkrim i shkurtër i fushëveprimit të realizuar në këtë objekt.",
    image: "images/project-renovation.svg"
  },
  {
    placeholder: true,
    published: false,
    completed: false,
    name: "Emri i projektit",
    category: "Fit-out",
    type: "Hapësirë komerciale",
    location: "Lokacioni",
    year: "Viti",
    services: ["Fit-out", "Instalime teknike", "Finishing"],
    summary: "Përshkrim i shkurtër i fushëveprimit të realizuar në këtë objekt.",
    image: "images/project-fitout.svg"
  }
];

/* ---------------------------------------------------------------------
   9. PSE ZONE ENGINEERING & CONSTRUCTION
   --------------------------------------------------------------------- */
const WHY = {
  eyebrow: "Pse Zone Engineering & Construction",
  title: "Një partner për disa disiplina.",
  text:
    "Kur inxhinieria, instalimet dhe ndërtimi ndjeken nga i njëjti ekip, " +
    "përgjegjësia nuk kalon nga njëri te tjetri kur diçka nuk përputhet.",
  items: [
    { title: "Ekspertizë teknike",        text: "Njohuri praktike në instalime, HVAC dhe konstruksione." },
    { title: "Koordinim multidisiplinar", text: "Disiplinat planifikohen së bashku, jo në radhë." },
    { title: "Punime të organizuara",     text: "Fazat ndjekin njëra-tjetrën me plan të qartë." },
    { title: "Zbatim sipas projektit",    text: "Ajo që planifikohet, zbatohet — dhe verifikohet." },
    { title: "Kontroll i detajeve",       text: "Detajet kontrollohen para se të mbulohen." },
    { title: "Zgjidhje të personalizuara", text: "Çdo objekt ka kushtet e veta teknike." },
    { title: "Standard profesional",      text: "Punë e pastër, e dokumentuar dhe e organizuar." },
    { title: "Përfundim cilësor",         text: "Objekti dorëzohet i gatshëm për përdorim." },
    { title: "Mbështetje gjatë realizimit", text: "Jemi të arritshëm gjatë gjithë procesit." }
  ]
};

/* ---------------------------------------------------------------------
   10. SI FUNKSIONON
   --------------------------------------------------------------------- */
const PROCESS = {
  eyebrow: "Si funksionon",
  title: "Tetë hapa nga kontakti te dorëzimi.",
  steps: [
    { title: "Na kontaktoni",                    text: "Telefonatë ose kërkesë për ofertë. Na tregoni për objektin." },
    { title: "Analizojmë projektin dhe objektin", text: "Shikojmë kushtet, dokumentacionin dhe kërkesat teknike." },
    { title: "Përcaktojmë fushëveprimin",         text: "Sqarojmë saktësisht çfarë përfshihet dhe çfarë jo." },
    { title: "Koordinojmë zgjidhjet teknike",     text: "Disiplinat përputhen para se të fillojë puna." },
    { title: "Planifikojmë realizimin",           text: "Fazat, radha e punimeve dhe ekipet." },
    { title: "Realizojmë punimet dhe instalimet", text: "Zbatim në terren me mbikëqyrje teknike." },
    { title: "Kontrollojmë dhe testojmë",         text: "Sistemet vihen në punë dhe balancohen." },
    { title: "Përfundojmë dhe dorëzojmë",         text: "Objekti dorëzohet i përfunduar dhe funksional." }
  ]
};

/* ---------------------------------------------------------------------
   11. SEKTORËT
   --------------------------------------------------------------------- */
const SECTORS = {
  eyebrow: "Ku punojmë",
  title: "Objekte të çdo lloji, të reja dhe ekzistuese.",
  items: [
    "Ndërtesa banimi", "Komplekse rezidenciale", "Zyra", "Hotele",
    "Restorante", "Qendra tregtare", "Objekte komerciale", "Depo",
    "Objekte industriale", "Institucione", "Shkolla", "Klinika",
    "Objekte publike", "Projekte të reja", "Rikonstruksione dhe renovime"
  ]
};

/* ---------------------------------------------------------------------
   12. FORMULARI — KËRKO OFERTË
   --------------------------------------------------------------------- */
const QUOTE = {
  eyebrow: "Kërko ofertë",
  title: "Na tregoni për objektin.",
  text:
    "Zgjidhni shërbimet që ju interesojnë dhe shtoni pak detaje. Ju kthejmë " +
    "përgjigje me hapat e mëtejshëm. Nëse ju del më shpejt, telefononi direkt.",
  serviceOptions: [
    "Inxhinieri", "Instalime teknike", "HVAC", "Punime ndërtimore",
    "Konstrukcione metalike", "Montime", "Fit-out", "Renovim",
    "Konsultim teknik", "Projekt i kompletuar"
  ],
  objectTypes: [
    "Banesë / Shtëpi", "Kompleks banimi", "Zyre", "Hotel", "Restorant",
    "Dyqan / Qendër tregtare", "Depo", "Objekt industrial",
    "Institucion / Shkollë / Klinikë", "Tjetër"
  ],
  labels: {
    name: "Emri dhe mbiemri",
    phone: "Numri i telefonit",
    email: "Email (opsional)",
    objectType: "Lloji i objektit",
    services: "Shërbimet që ju interesojnë",
    message: "Përshkrimi i shkurtër",
    submit: "Kërko ofertë",
    orCall: "ose telefononi direkt"
  },
  placeholders: {
    name: "Emri dhe mbiemri",
    phone: "+383 4X XXX XXX",
    email: "emri@kompania.com",
    message: "Lloji i punimeve, sipërfaqja e përafërt, afati i dëshiruar, gjendja aktuale e objektit…"
  },
  validation: {
    name: "Ju lutemi shkruani emrin tuaj.",
    phone: "Ju lutemi shkruani një numër telefoni ku mund t'ju kontaktojmë.",
    phoneFormat: "Numri duket i paplotë. Kontrolloni edhe njëherë.",
    email: "Email-i nuk duket i saktë.",
    services: "Zgjidhni së paku një shërbim.",
    message: "Shkruani pak më shumë për objektin (së paku 10 karaktere)."
  },
  successTitle: "Kërkesa u përgatit",
  successText:
    "Do të hapet email-i juaj me të dhënat e plotësuara. Nëse nuk hapet, " +
    "telefononi ose na shkruani në adresën më poshtë."
};

/* ---------------------------------------------------------------------
   13. FOOTER
   --------------------------------------------------------------------- */
const FOOTER = {
  note:
    "Zone Group Engineering & Construction — inxhinieri, instalime teknike, " +
    "HVAC, punime ndërtimore, montime, konstrukcione metalike dhe përfundim " +
    "profesional të objekteve.",
  family: "Pjesë e Zone Group",
  familyNote: "Zone Real Estate · Zone Engineering & Construction",
  legal: "Të gjitha të drejtat e rezervuara."
};

/* ---------------------------------------------------------------------
   14. ETIKETA TË PËRGJITHSHME
   --------------------------------------------------------------------- */
const TEXT = {
  callDirect:    "Telefono direkt",
  requestQuote:  "Kërko ofertë",
  services:      "Shërbimet",
  viewService:   "Shiko detajet për",
  close:         "Mbyll",
  scope:         "Fushëveprimi",
  projectServices: "Shërbimet e realizuara",
  projectType:   "Lloji i objektit",
  projectYear:   "Viti",
  projectLocation: "Lokacioni",
  addPhoto:      "SHTO FOTOGRAFI",
  menu:          "Menyja",
  empty:         "Asnjë projekt në këtë kategori për momentin."
};

/* ---------------------------------------------------------------------
   Mos e prekni këtë pjesë — bashkon gjithçka për skedarët tjerë.
   --------------------------------------------------------------------- */
window.ZONE_ENG = {
  DISPLAY_PHONE, CALL_PHONE, EMAIL, CITY, SITE_URL, LAST_UPDATED,
  NAV, HERO, SERVICES, TIMELINE, SYSTEMS, FEATURES,
  PROJECTS, PROJECT_FILTERS,
  WHY, PROCESS, SECTORS, QUOTE, FOOTER, TEXT
};
