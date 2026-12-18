import { useState, useEffect, useRef } from "react";
import { Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";

/* ── BRAND COLORS ── */
const C = {
  red: "#E63329",
  black: "#0A0A0A",
  dark: "#141414",
  char: "#2A2A2A",
  gray: "#777777",
  ltGray: "#E0E0E0",
  off: "#F5F5F5",
  white: "#FFFFFF",
};

/* ── IMAGES ── */
const IMG = {
  bath1: "/toiletmerksem.jpg",
  bath2: "/toiletantwerpen.webp",
  kitchen1: "/badkamerantwerpenzwart.webp",
  living1: "/badkamermetmortex_antwerpen.webp",
  interior1: "/toiletantwerpen.webp",
  floor1: "/toilet_mortex_merksem_voor.jpg",
  team2: "/home-hero-family.webp",
  proj1: "/badkamermetmortex_antwerpen.webp",
  hero: "/home-hero-family.jpg",
  toiletantwerpen: "/toiletantwerpen.webp",
  toiletmerksem: "/toiletmerksem.jpg",
  livingroom: "/projects/project-living-1.webp",
  kitchen: "/projects/project-kitchen-3.webp",
  shower: "/toiletmerksem.jpg",
  bathroom: "/projects/project-bathroom-purple-1.webp",
  toilet: "/toiletantwerpenvoor.webp",
};

const YT_VIDEO = "https://www.youtube.com/embed/cfiRq57YIW4";
const PHONE_NUMBER = "+32465883919";
const PHONE_HREF = `tel:${PHONE_NUMBER}`;
const SITE_ORIGIN = "https://www.renorangers.be";
const PRIMARY_HOST = "www.renorangers.be";
const ALLOWED_HOSTS = Object.freeze([PRIMARY_HOST, "renorangers.be"]);
const COOKIE_CONSENT_STORAGE_KEY = "rr_cookie_consent_v1";
const COOKIE_CONSENT_EVENT = "cookie_consent_update";
const PAGE_PATHS = Object.freeze({
  home: "/",
  landing: "/badkamerrenovatie-antwerpen",
  diensten: "/diensten",
  over: "/over-ons",
  projecten: "/projecten",
  blog: "/blog",
  contact: "/contact",
  privacy: "/privacybeleid",
  architecten: "/aannemer-voor-architecten",
  calculator: "/badkamercalculator",
  partners: "/partners",
});
const BLOG_POSTS = [
  {
    slug: "mortex-vs-tegels-wat-kiezen",
    title: "Mortex of tegels: wat kiest u voor uw badkamer?",
    date: "26 NOV 2026",
    category: "BINNENAFWERKING",
    img: "/projects/project-mortex-after-1.webp",
    excerpt: "Mortex of tegels in uw badkamer? Beide materialen hebben duidelijke voor- en nadelen. Reno Rangers legt uit wanneer mortex wint en wanneer tegels de betere keuze zijn.",
    seo: {
      title: "Mortex of Tegels in de Badkamer? | Reno Rangers",
      description: "Mortex of tegels voor uw badkamer? Ontdek de voor- en nadelen, kosten en welk materiaal het beste past bij uw renovatie in Antwerpen.",
      ogTitle: "Mortex of Tegels in de Badkamer? — Reno Rangers",
      ogDescription: "De voor- en nadelen van mortex versus tegels in de badkamer. Welk materiaal past bij uw renovatie?",
      ogImage: "https://www.renorangers.be/projects/project-mortex-after-1.webp",
    },
    content: [
      {
        type: "intro",
        text: "Mortex of tegels — het is een vraag die Reno Rangers dagelijks krijgt. Beide materialen hebben een uitgesproken karakter en unieke eigenschappen. De keuze hangt af van uw smaak, budget, het gebruik van de ruimte en de staat van uw muren en vloer. In dit artikel leggen we de twee materialen naast elkaar zodat u een weloverwogen beslissing kunt nemen.",
      },
      {
        type: "h2",
        text: "Wat is mortex precies?",
      },
      {
        type: "p",
        text: "Mortex is een cementgebonden afwerkingsmateriaal dat in een dunne laag (1 à 3 mm) op muren of vloeren wordt aangebracht. Het is naadloos, waterdicht na impregnering en geeft een industrieel-chique uitstraling. Mortex is verkrijgbaar in tientallen kleuren en texturen, maar de typische beige, grijze en witte tinten zijn het meest populair. Mortex werd ooit enkel gebruikt in commerciële ruimtes maar is vandaag een populaire keuze voor badkamers en keukens in moderne woningen.",
      },
      {
        type: "h2",
        text: "Mortex vs tegels: de vergelijking op 6 criteria",
      },
      {
        type: "table",
        rows: [
          ["Criterium", "Mortex", "Tegels"],
          ["Prijs (plaatsing per m²)", "€ 80 – € 150", "€ 30 – € 90"],
          ["Onderhoud", "Periodieke impregnering nodig", "Voegen vereisen regelmatig schoonmaak"],
          ["Uitstraling", "Naadloos, modern, minimalistisch", "Klassiek, veelzijdig in stijl"],
          ["Duurzaamheid", "Gevoelig voor krassen bij beschadiging", "Zeer slijtvast"],
          ["Muur + vloer doorlopend", "Naadloos door te trekken", "Patroon kan doorlopend zijn"],
          ["Montage", "Complexer, vakman vereist", "Standaard tegelwerk"],
        ],
      },
      {
        type: "h2",
        text: "Wanneer kiest u voor mortex?",
      },
      {
        type: "list",
        items: [
          "U wilt een naadloze, rustige uitstraling zonder voeglijnen.",
          "U heeft een modern of minimalistisch interieur en wilt een strakke, uniforme look.",
          "U wilt muur en vloer optisch doorlopen in hetzelfde materiaal.",
          "Uw badkamer is kleiner en mortex geeft visueel meer ruimte door de afwezigheid van voegen.",
          "U kiest voor een vrijstaand bad als blikvanger — mortex als neutrale achtergrond werkt perfect.",
        ],
      },
      {
        type: "h2",
        text: "Wanneer kiest u voor tegels?",
      },
      {
        type: "list",
        items: [
          "U wilt een grotere keuze aan kleuren, patronen en formaten.",
          "U wilt een lagere aankoopprijs voor het materiaal.",
          "U heeft voorkeur voor een klassieke of Scandinavische stijl.",
          "U geeft de voorkeur aan een onderhoudsarm materiaal zonder periodieke impregnering.",
          "Uw badkamer heeft onregelmatige of beschadigde muren die herstel vereisen voor mortex.",
        ],
      },
      {
        type: "h2",
        text: "Kostprijs: mortex vs tegels in Antwerpen",
      },
      {
        type: "p",
        text: "Voor een badkamer van 6 m² kunt u rekenen op 1.500 tot 3.000 euro voor mortexafwerking (materiaal + plaatsing door een erkende mortexer). Tegels in de middenklasse kosten voor dezelfde oppervlakte 800 tot 1.800 euro, inclusief arbeidskosten. Het prijsverschil is reëel, maar de visuele meerwaarde en het naadloze karakter van mortex rechtvaardigen de hogere investering voor wie van een strakke look houdt.",
      },
      {
        type: "h2",
        text: "Mortex combineren met tegels?",
      },
      {
        type: "p",
        text: "Absoluut — en het is een combinatie die Reno Rangers graag toepast. Een populaire aanpak is mortex op de wanden en groot formaat tegels op de vloer, of omgekeerd. Dit combineert het naadloze, warme karakter van mortex met de duurzaamheid van keramische vloertegels. Een mortex nisdouche gecombineerd met witte wandtegels is ook een tijdloos en elegant geheel.",
      },
      {
        type: "links",
        text: "Benieuwd hoe een mortex badkamer er in de praktijk uitziet?",
        items: [
          { to: "/projecten/mortex-badkamer-antwerpen", label: "bekijk het project in Antwerpen" },
          { to: "/projecten/mortex-badkamer-merksem", label: "bekijk het project in Merksem" },
          { to: "/blog/badkamerrenovatie-kostprijs-per-m2", label: "bereken de kostprijs per m²" },
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Is mortex waterproof in een douche?",
            a: "Ja, maar enkel als het correct geïmpregneerd is met een specifiek sealproduct. Dit moet na plaatsing en periodiek herhaald worden (elke 1 à 2 jaar afhankelijk van gebruik). Zonder impregnering kan water indringen en vlekken of schimmel veroorzaken.",
          },
          {
            q: "Kan mortex op bestaande tegels worden aangebracht?",
            a: "In principe wel, maar dit hangt af van de toestand van de bestaande tegels en of ze vlak en stevig vastzitten. Reno Rangers controleert dit altijd voor aanvang van de werken. Op losse of beschadigde tegels wordt het niet aangeraden.",
          },
          {
            q: "Hoe lang gaat mortex mee?",
            a: "Een goed aangebrachte en correct onderhouden mortexafwerking gaat tientallen jaren mee. Kleine krassen of beschadigingen kunnen plaatselijk hersteld worden, al zijn lokale reparaties soms zichtbaar in het materiaal.",
          },
          {
            q: "Welk materiaal is beter voor een kleine badkamer?",
            a: "Mortex heeft visueel de voorkeur in kleine ruimtes: de afwezigheid van voegen en de mogelijkheid om muur en vloer naadloos door te trekken creëren een ruimtelijk effect. Grote tegels (60×120 cm of groter) bereiken een vergelijkbaar effect.",
          },
        ],
      },
      {
        type: "cta",
        text: "Twijfelt u nog tussen mortex en tegels voor uw badkamer in Antwerpen? Reno Rangers adviseert u vrijblijvend op basis van uw situatie en budget.",
      },
    ],
  },
  {
    slug: "subsidies-renovatie-antwerpen-2026",
    title: "Subsidies voor renovatie in Antwerpen in 2026",
    date: "19 NOV 2026",
    category: "TIPS",
    img: "/projects/project-living-1.webp",
    excerpt: "In 2026 zijn er meerdere subsidies en premies beschikbaar voor renovatie in Antwerpen. Van Mijn VerbouwPremie tot 6% btw — wij zetten alles op een rij.",
    seo: {
      title: "Subsidies Renovatie Antwerpen 2026 | Reno Rangers",
      description: "Welke subsidies en premies krijgt u voor renovatie in Antwerpen in 2026? Mijn VerbouwPremie, 6% btw en gemeentelijke premies op een rij.",
      ogTitle: "Subsidies Renovatie Antwerpen 2026 — Reno Rangers",
      ogDescription: "Overzicht van alle subsidies en premies voor renovatie in Antwerpen en Vlaanderen in 2026.",
      ogImage: "https://www.renorangers.be/projects/project-living-1.webp",
    },
    content: [
      {
        type: "intro",
        text: "Wie renoveert in Antwerpen in 2026 heeft recht op een reeks financiële voordelen: van Vlaamse premies en federale belastingvoordelen tot lokale subsidies van de stad Antwerpen. Het loont de moeite om deze voordelen goed te kennen voor u met uw renovatieproject start. Reno Rangers zet de belangrijkste steunmaatregelen op een rij.",
      },
      {
        type: "h2",
        text: "1. Mijn VerbouwPremie (Vlaanderen)",
      },
      {
        type: "p",
        text: "De Mijn VerbouwPremie is de centrale premie voor energiebesparende renovaties in Vlaanderen. U kunt deze premie aanvragen voor dakisolatie, spouwmuurisolatie, vloerisolatie, het plaatsen van superisolerend glas en een verwarmingssysteem op hernieuwbare energie. Het premiebedrag hangt af van uw inkomen: lage inkomens ontvangen hogere premies. In 2026 loopt het Vlaamse premiestelsel via het Energiehuis van uw gemeente — de aanvraag verloopt via het online loket van de Vlaamse overheid.",
      },
      {
        type: "h2",
        text: "2. 6% BTW op renovatiewerken",
      },
      {
        type: "p",
        text: "Voor woningen ouder dan 10 jaar geldt een verlaagd btw-tarief van 6% in plaats van 21% op renovatiewerken. Dit geldt voor arbeidskosten én materialen die door de aannemer worden gefactureerd. Op een totaalbudget van 50.000 euro scheelt dit 7.500 euro — een aanzienlijke besparing. De woning moet uw hoofdverblijfplaats zijn of verhuurd worden als hoofdverblijfplaats. Reno Rangers factureert standaard aan 6% btw voor in aanmerking komende woningen.",
      },
      {
        type: "h2",
        text: "3. Renovatielening aan 0% of lage rente",
      },
      {
        type: "p",
        text: "Eigenaar-bewoners met een beperkt inkomen kunnen bij hun gemeente of Energiehuis een goedkope renovatielening aanvragen. In Antwerpen biedt het Stadsloket Wonen renteloze of goedkope leningen aan voor bepaalde renovatiewerken. Dit is geen subsidie maar een voordelig krediet dat u terugbetaalt — ideaal voor wie het renovatiebudget wil spreiden zonder hoge bankinterest te betalen.",
      },
      {
        type: "h2",
        text: "4. Stedelijke premies van de Stad Antwerpen",
      },
      {
        type: "list",
        items: [
          "Gevelpremie: Subsidie voor het renoveren of reinigen van gevels in bepaalde zones van Antwerpen.",
          "Dak- en gevelisolatiepremie: Bovenop de Vlaamse premie biedt Antwerpen een stadssubsidie voor dakisolatie en gevelsanering.",
          "Ondersteuning woningkwaliteit: Voor woningen met ernstige gebreken kunt u bij de stad terecht voor ondersteuning bij renovatie.",
          "Premie voor herbestemming leegstand: Panden die leegstaan en gerenoveerd worden tot woning komen soms in aanmerking voor bijkomende steun.",
        ],
      },
      {
        type: "h2",
        text: "5. Federale belastingvermindering voor energiebesparing",
      },
      {
        type: "p",
        text: "Op federaal niveau zijn een aantal belastingverminderingen beschikbaar voor specifieke energiebesparende maatregelen, zoals de plaatsing van een warmtepomp, thuisbatterij of laadpaal voor elektrische wagens. Deze voordelen worden verrekend via de jaarlijkse belastingaangifte. Raadpleeg de website van de FOD Financiën voor de actuele bedragen en voorwaarden.",
      },
      {
        type: "h2",
        text: "Combineer premies voor maximale besparing",
      },
      {
        type: "p",
        text: "Veel premies zijn combineerbaar: u kunt de Vlaamse Mijn VerbouwPremie combineren met de stedelijke Antwerpse premies én het voordelig btw-tarief. Dit kan de netto kostprijs van een renovatie met 20 tot 30% verlagen. Plan uw renovatie bij voorkeur voor u start de premieaanvragen in, want sommige premies vereisen dat u de werken nog niet bent begonnen op het moment van de aanvraag.",
      },
      {
        type: "table",
        rows: [
          ["Maatregel", "Type", "Mogelijke besparing"],
          ["Mijn VerbouwPremie", "Vlaamse premie", "€ 1.500 – € 10.000"],
          ["6% btw (i.p.v. 21%)", "Federaal btw-voordeel", "15% op arbeids- en materiaalkosten"],
          ["Stadsloket Wonen Antwerpen", "Renteloze lening", "Afhankelijk van bedrag en looptijd"],
          ["Stedelijke gevelpremie", "Gemeentelijk", "Variabel per zone en situatie"],
          ["Belastingvermindering warmtepomp", "Federaal", "15–30% van de investering"],
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Kan ik premies aanvragen voor een badkamerrenovatie?",
            a: "Een gewone badkamerrenovatie (nieuwe tegels, sanitair) valt niet onder de energiepremies, maar u geniet wel altijd van het 6% btw-tarief als de woning ouder is dan 10 jaar. Enkel ingrepen als vloerverwarming gekoppeld aan een warmtepomp of superisolerend glas komen in aanmerking voor energiepremies.",
          },
          {
            q: "Moet ik de premies voor of na de werken aanvragen?",
            a: "Voor de meeste Vlaamse premies moet u de aanvraag indienen voor de start van de werken. Sommige premies kunnen achteraf worden aangevraagd binnen een bepaalde termijn. Controleer dit altijd per premie op het loket van de Vlaamse overheid of uw gemeente.",
          },
          {
            q: "Heeft de aannemer invloed op welke premies ik krijg?",
            a: "Ja. Voor bepaalde premies is een erkende aannemer verplicht. Reno Rangers is correct geregistreerd en kan een attest aanleveren voor de premieaanvraag. Vraag dit altijd na bij uw aannemer.",
          },
        ],
      },
      {
        type: "cta",
        text: "Wilt u weten voor welke premies uw renovatieproject in aanmerking komt? Reno Rangers helpt u bij het in kaart brengen van de beschikbare financiële voordelen.",
      },
    ],
  },
  {
    slug: "hoe-lang-duurt-badkamerrenovatie",
    title: "Hoe lang duurt een badkamerrenovatie?",
    date: "12 NOV 2026",
    category: "BADKAMER",
    img: "/badkamer-hero-desktop.webp",
    excerpt: "Een badkamerrenovatie duurt gemiddeld 5 tot 15 werkdagen. Maar wat bepaalt de doorlooptijd? Reno Rangers legt het stap voor stap uit.",
    seo: {
      title: "Hoe Lang Duurt een Badkamerrenovatie? | Reno Rangers",
      description: "Hoe lang duurt een badkamerrenovatie? Van 5 tot 15 werkdagen afhankelijk van type en complexiteit. Reno Rangers legt de doorlooptijd uit.",
      ogTitle: "Hoe Lang Duurt een Badkamerrenovatie? — Reno Rangers",
      ogDescription: "Realistische doorlooptijden voor een badkamerrenovatie: van een snelle opfrisbeurt tot een volledige renovatie.",
      ogImage: "https://www.renorangers.be/badkamer-hero-desktop.webp",
    },
    content: [
      {
        type: "intro",
        text: "\"Hoe lang zullen we zonder badkamer zitten?\" — het is de vraag die Reno Rangers het vaakst krijgt bij een eerste gesprek. Het antwoord hangt af van de omvang van de werken, de grootte van de badkamer en de materialen die u kiest. In dit artikel geven we realistische tijdsschema's voor elk type badkamerrenovatie.",
      },
      {
        type: "h2",
        text: "Overzicht: doorlooptijden per type renovatie",
      },
      {
        type: "table",
        rows: [
          ["Type renovatie", "Doorlooptijd", "Wat houdt het in?"],
          ["Snelle opfrisbeurt", "2 – 3 werkdagen", "Sanitair vervangen, schilderen, lichte aanpassingen"],
          ["Basisrenovatie", "5 – 7 werkdagen", "Tegels + sanitair, geen leidingenwerk"],
          ["Volledige renovatie", "8 – 12 werkdagen", "Volledige sloop, nieuwe leidingen, tegels en sanitair"],
          ["Luxerenovatie met maatwerk", "12 – 20 werkdagen", "Mortex, inloopdouche, maatwerkmeubilair, domotica"],
        ],
      },
      {
        type: "h2",
        text: "Fase 1: voorbereiding en sloop (dag 1 – 2)",
      },
      {
        type: "p",
        text: "De eerste stap is altijd de demontage van de bestaande badkamer: sanitair loskoppelen, tegels verwijderen, eventuele muren slopen. Dit is de meest stofproducerende fase en duurt bij een standaard badkamer 1 à 2 dagen. Bij een volledige renovatie komen hier nog de loodgieterswerken bij: leidingen verleggen of vernieuwen. Dit heeft ook invloed op de totale doorlooptijd.",
      },
      {
        type: "h2",
        text: "Fase 2: leidingwerk en ruwbouw (dag 2 – 4)",
      },
      {
        type: "p",
        text: "Als de leidingen verplaatst of vernieuwd moeten worden, werkt de loodgieter in deze fase. Ook het plaatsen van de drager voor een hangtoilet of een ingebouwde douche-inbouwdeel valt in deze fase. Dit is een kritisch moment: eventuele fouten in de leidingenposities moeten nu gecorrigeerd worden, want later is dat bijna onmogelijk.",
      },
      {
        type: "h2",
        text: "Fase 3: tegelwerk of mortex (dag 3 – 8)",
      },
      {
        type: "p",
        text: "Het tegelwerk is meestal de langste fase. Vloer- en wandtegels leggen — inclusief de nodige droogtijd — neemt bij een standaard badkamer 2 tot 4 dagen in beslag. Voor mortex is de timing anders: de eerste laag moet volledig drogen voor de tweede laag kan worden aangebracht. Een mortexafwerking van muren en vloer duurt doorgaans 3 tot 5 dagen, exclusief de finale impregnering.",
      },
      {
        type: "h2",
        text: "Fase 4: installatie sanitair en afwerking (dag 8 – 12)",
      },
      {
        type: "p",
        text: "In de laatste fase wordt het sanitair geplaatst en aangesloten: douche of bad, wastafels, toilet, radiator en verlichting. Vervolgens worden de siliconen aangebracht, het voegwerk bijgewerkt en de ruimte grondig gereinigd. De badkamer wordt pas definitief opgeleverd als alles functioneert en er geen schoonmaakwerk meer te doen is.",
      },
      {
        type: "h2",
        text: "Wat vertraagt een badkamerrenovatie?",
      },
      {
        type: "list",
        items: [
          "Asbest aangetroffen achter de bestaande tegels: dit vereist een gecertificeerde verwijdering en verlengt het project met 1 tot 3 dagen.",
          "Verborgen vochtproblemen: schimmel of vochtschade aan de muren vraagt extra behandeling.",
          "Leveringsvertragingen van materialen: tegels of sanitair die niet op voorraad zijn kunnen de planning verstoren.",
          "Aanpassingen tijdens de werken: wijzigingen in het plan na de start van de werken kosten altijd extra tijd.",
          "Droogtijd: cement en mortex moeten correct drogen. Bij koud of vochtig weer duurt dit langer.",
        ],
      },
      {
        type: "h2",
        text: "Tips om de doorlooptijd te verkorten",
      },
      {
        type: "list",
        items: [
          "Bestel alle materialen (tegels, sanitair, meubels) ruim op voorhand — voor de start van de werken.",
          "Vermijd aanpassingen in het plan na de start van de werken.",
          "Kies voor een aannemer die alle gespecialiseerde vaklieden zelf coördineert, zodat er geen wachttijden zijn tussen loodgieter en tegelzetter.",
          "Plan uw renovatie in het voor- of naseizoen (buiten de zomervakantie) wanneer aannemers minder bezet zijn.",
        ],
      },
      {
        type: "faq",
        items: [
          {
            q: "Kunnen we nog douchen tijdens de renovatie?",
            a: "Nee, tijdens een volledige badkamerrenovatie is de badkamer volledig buiten gebruik. Plan tijdelijk een sportclub, buren of een hotelverblijf als u meer dan een week zonder badkamer zit. Reno Rangers streeft altijd naar de kortst mogelijke doorlooptijd.",
          },
          {
            q: "Wat als de aannemer de planning niet haalt?",
            a: "Laat in het contract een duidelijke planning en een boeteclausule bij vertraging opnemen. Zo bent u beschermd als de werken langer duren dan afgesproken. Reno Rangers hanteert altijd vaste planningen en communiceert proactief bij eventuele vertragingen.",
          },
          {
            q: "Is een renovatie van 2 weken normaal?",
            a: "Voor een volledige badkamerrenovatie van 6 à 10 m² is 8 tot 12 werkdagen (2 à 2,5 weken) absoluut normaal. Wie sneller klaar belooft te zijn, werkt mogelijk met minder vaklieden of kortere droogtijden — dat kan de kwaliteit beïnvloeden.",
          },
        ],
      },
      {
        type: "cta",
        text: "Wilt u weten hoelang uw specifieke badkamerrenovatie duurt? Reno Rangers maakt een gedetailleerde planning op maat na het eerste bezoek.",
      },
    ],
  },
  {
    slug: "badkamerrenovatie-kostprijs-per-m2",
    title: "Badkamerrenovatie kostprijs per m²: wat betaalt u?",
    date: "5 NOV 2026",
    category: "BADKAMER",
    img: "/projects/project-bathroom-purple-1.webp",
    excerpt: "Wat kost een badkamerrenovatie per m² in Antwerpen? Van €750 tot €2.500 per m² afhankelijk van het type renovatie. Alles uitgelegd per categorie.",
    seo: {
      title: "Badkamerrenovatie Prijs per m² 2026 | Reno Rangers",
      description: "Wat kost een badkamerrenovatie per m² in Antwerpen? Duidelijke prijzen per type renovatie en grootte van de badkamer, inclusief arbeidskosten.",
      ogTitle: "Badkamerrenovatie Prijs per m² 2026 — Reno Rangers",
      ogDescription: "Kostprijs badkamerrenovatie per m² in Antwerpen: van basisrenovatie tot luxe uitvoering.",
      ogImage: "https://www.renorangers.be/projects/project-bathroom-purple-1.webp",
    },
    content: [
      {
        type: "intro",
        text: "Het vergelijken van renovatieprijzen is makkelijker als u de kostprijs per m² kent. Zo kunt u verschillende offertes naast elkaar leggen en snel zien of een prijs realistisch is. In dit artikel geeft Reno Rangers een transparant overzicht van de gemiddelde kostprijs per m² voor een badkamerrenovatie in Antwerpen in 2026.",
      },
      {
        type: "h2",
        text: "Kostprijs per m² per type renovatie",
      },
      {
        type: "table",
        rows: [
          ["Type renovatie", "Kostprijs per m²", "Totaal (badkamer 8 m²)"],
          ["Basisrenovatie", "€ 750 – € 1.100", "€ 6.000 – € 8.800"],
          ["Volledige renovatie", "€ 1.100 – € 1.800", "€ 8.800 – € 14.400"],
          ["Luxerenovatie", "€ 1.800 – € 2.500", "€ 14.400 – € 20.000"],
          ["Ultra-luxe met maatwerk", "€ 2.500 – € 4.000", "€ 20.000 – € 32.000"],
        ],
      },
      {
        type: "h2",
        text: "Wat zit er in de prijs per m²?",
      },
      {
        type: "p",
        text: "De kostprijs per m² omvat altijd zowel arbeids- als materiaalkosten. Bij een basisrenovatie gaat het om standaard keramische tegels (20–50 euro/m²), eenvoudig sanitair en standaard loodgieterij. Bij een luxerenovatie stijgen de materiaalkosten sterk: Italiaanse marmerlook tegels (80–150 euro/m²), een vrijstaand bad (2.000–5.000 euro), mortexafwerking (80–150 euro/m²) en maatwerkmeubilair voegen elk honderden of duizenden euro's toe aan de rekening.",
      },
      {
        type: "h2",
        text: "Waarom kost een kleine badkamer meer per m²?",
      },
      {
        type: "p",
        text: "Een badkamer van 4 m² kost doorgaans meer per m² dan een badkamer van 10 m². De reden is eenvoudig: de vaste kosten (sloop, loodgieterij, elektriciteit, sanitair) zijn nagenoeg gelijk voor elke badkamer, maar worden verdeeld over een kleinere oppervlakte. Een toilet plaatsen of een douche installeren kost een bepaald bedrag per unit, niet per m². Daardoor is de prijs per m² voor een kleine badkamer hoger.",
      },
      {
        type: "h2",
        text: "Verhouding arbeidskosten vs. materiaalkosten",
      },
      {
        type: "table",
        rows: [
          ["Type", "Arbeidskosten", "Materiaalkosten"],
          ["Basisrenovatie", "50 – 55%", "45 – 50%"],
          ["Volledige renovatie", "40 – 45%", "55 – 60%"],
          ["Luxerenovatie", "30 – 35%", "65 – 70%"],
        ],
      },
      {
        type: "h2",
        text: "Wat verhoogt de prijs per m² het meest?",
      },
      {
        type: "list",
        items: [
          "Verplaatsen van leidingen: elke meter verplaatste leiding kost 100 à 300 euro extra.",
          "Vloerverwarming: voegt 80 à 150 euro/m² toe aan de kostprijs.",
          "Mortex afwerking (i.p.v. tegels): 30 à 60 euro/m² duurder aan plaatsingskosten.",
          "Maatwerkmeubilair: badkamermeubels op maat kosten 2 à 5 keer meer dan standaard modellen.",
          "Vrijstaand bad: een luxeartikel dat 2.000 à 8.000 euro kost, bovenop het basistarief.",
        ],
      },
      {
        type: "links",
        text: "Twijfelt u tussen mortex en tegels voor uw badkamer?",
        items: [
          { to: "/blog/mortex-vs-tegels-wat-kiezen", label: "lees de vergelijking" },
          { to: "/projecten/mortex-badkamer-antwerpen", label: "bekijk een mortex badkamer in Antwerpen" },
          { to: "/diensten", label: "ontdek al onze badkamerrenovatiediensten" },
        ],
      },
      {
        type: "h2",
        text: "Is de prijs per m² een betrouwbare vergelijkingsbasis?",
      },
      {
        type: "p",
        text: "De prijs per m² is nuttig als richtlijn, maar biedt geen volledige vergelijking. Twee badkamers van 8 m² kunnen sterk verschillen in prijs afhankelijk van de staat van de bestaande installatie, de keuze van materialen en de complexiteit van de leidingen. Vergelijk offertes altijd op detail: wat is exact inbegrepen, welke materialen worden gebruikt en welke werken vallen buiten de offerte?",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is 1.200 euro per m² een goede prijs voor een badkamerrenovatie?",
            a: "Voor een volledige renovatie met kwalitatieve tegels en standaard sanitair is 1.100 à 1.400 euro/m² een realistisch en marktconform tarief in Antwerpen. Goedkoper duidt mogelijk op goedkopere materialen of werken die niet in de prijs zijn opgenomen. Duurder is verantwoord bij premium materialen of complexere ingrepen.",
          },
          {
            q: "Hoe vraag ik een correcte offerte aan?",
            a: "Vraag minstens drie gedetailleerde offertes aan bij erkende aannemers. Zorg dat elke offerte dezelfde werken omvat: sloop, leidingwerk, tegelwerk, sanitair, elektriciteit en afvoer van puin. Vergelijk op identieke basis, niet enkel op het totaalbedrag.",
          },
          {
            q: "Kan ik de kostprijs per m² verlagen door zelf te helpen?",
            a: "In theorie ja, maar in de praktijk is dit zelden zinvol. Tegelwerk, loodgieterij en mortex vereisen specialistische kennis. Eigen sloop kan kosten besparen (500 à 1.000 euro), maar verkeerd uitgevoerde sloop of beschadigde leidingen kosten meer dan u bespaart.",
          },
        ],
      },
      {
        type: "cta",
        text: "Vraag een vrijblijvende offerte aan bij Reno Rangers en ontvang een transparante prijsopgave per onderdeel voor uw badkamerrenovatie in Antwerpen.",
      },
    ],
  },
  {
    slug: "wat-kost-badkamerrenovatie-antwerpen-2026",
    title: "Wat kost een badkamerrenovatie in Antwerpen in 2026?",
    date: "15 MAART 2026",
    category: "BADKAMER",
    img: "/badkamer-hero-desktop.webp",
    excerpt: "Een badkamerrenovatie in Antwerpen kost gemiddeld tussen 5.000 en 15.000 euro, afhankelijk van grootte, materialen en complexiteit.",
    seo: {
      title: "Wat kost een badkamerrenovatie in Antwerpen in 2026? | Reno Rangers",
      description: "Ontdek de werkelijke kostprijs van een badkamerrenovatie in Antwerpen in 2026. Van 5.000 tot 15.000 euro — wij leggen uit wat de prijs bepaalt.",
      ogTitle: "Kostprijs badkamerrenovatie Antwerpen 2026 — Reno Rangers",
      ogDescription: "Wat kost een badkamerrenovatie in Antwerpen in 2026? Alle kosten op een rij.",
      ogImage: "https://www.renorangers.be/badkamer-hero-desktop.webp",
    },
    content: [
      {
        type: "intro",
        text: "Een nieuwe badkamer is een van de populairste en meest waardeverhogende renovaties die u aan uw woning kunt uitvoeren. Maar hoeveel mag u daarvoor budgetteren in Antwerpen in 2026? In dit artikel zetten we alle kosten op een rij, zodat u geen verrassingen krijgt.",
      },
      {
        type: "h2",
        text: "Gemiddelde kostprijs badkamerrenovatie in Antwerpen",
      },
      {
        type: "p",
        text: "De gemiddelde kostprijs voor een badkamerrenovatie in Antwerpen schommelt tussen 5.000 en 15.000 euro voor een standaard badkamer van 6 à 10 m². Dit budget omvat zowel de arbeid als de materialen. Voor een luxueuze badkamer met premium tegels, inloopdouche en design sanitair kan het budget oplopen tot 20.000 euro of meer.",
      },
      {
        type: "h2",
        text: "Factoren die de prijs bepalen",
      },
      {
        type: "list",
        items: [
          "Grootte van de badkamer: Een kleine badkamer van 4 m² kost minder dan een ruime familiale badkamer van 12 m².",
          "Keuze van materialen: Tegels variëren van 15 euro per m² tot meer dan 100 euro per m² voor Italiaans marmer of keramische designtegels.",
          "Type sanitair: Een instapmodel douche kost enkele honderden euro, een vrijstaand bad kan 2.000 tot 5.000 euro kosten.",
          "Loodgieterij en elektriciteit: Verplaatsen van leidingen of aanpassen van de elektrische installatie drijft de kosten op.",
          "Demontage en afbraak: Verwijderen van de oude badkamer, inclusief afvoer van puin, rekent u op 500 tot 1.500 euro.",
          "Vloerverwarming: Een populaire optie die 800 tot 1.500 euro extra kost.",
        ],
      },
      {
        type: "h2",
        text: "Prijsraming per type badkamerrenovatie",
      },
      {
        type: "table",
        rows: [
          ["Type renovatie", "Oppervlakte", "Geschatte kostprijs"],
          ["Basisrenovatie", "4–6 m²", "€ 4.000 – € 7.000"],
          ["Standaardrenovatie", "6–10 m²", "€ 7.000 – € 12.000"],
          ["Volledige renovatie met luxematerialen", "8–12 m²", "€ 12.000 – € 20.000"],
          ["Luxe badkamer met maatwerk", "10–15 m²", "€ 18.000 – € 30.000"],
        ],
      },
      {
        type: "h2",
        text: "Arbeidskosten vs. materiaalkosten",
      },
      {
        type: "p",
        text: "Bij een doorsnee badkamerrenovatie bestaat het budget voor ongeveer 40 à 50% uit arbeidskosten en 50 à 60% uit materiaalkosten. Vakmannen in de regio Antwerpen rekenen gemiddeld 45 tot 65 euro per uur. Een complete badkamerrenovatie vergt doorgaans 80 tot 150 uur arbeid, afhankelijk van de complexiteit.",
      },
      {
        type: "h2",
        text: "Bespaartips zonder kwaliteitsverlies",
      },
      {
        type: "list",
        items: [
          "Behoud de bestaande sanitairposities: Verplaatsen van een douche of bad verdubbelt de loodgieterijkosten.",
          "Kies keramische tegels in de middenklasse: Kwaliteitsvolle tegels rond 30 à 50 euro per m² bieden uitstekende duurzaamheid zonder de prijs van luxemodellen.",
          "Vergelijk minstens drie offertes: De prijsverschillen tussen aannemers kunnen oplopen tot 30%.",
          "Plan buiten het hoogseizoen: Aannemers zijn soms bereid tot korting als u het werk in januari of februari inplant.",
          "Gebruik vaste prijs-contracten: Zo vermijdt u kostenoverschrijdingen achteraf.",
        ],
      },
      {
        type: "h2",
        text: "Waarom kiezen voor een all-in aannemer?",
      },
      {
        type: "p",
        text: "Veel Antwerpenaars werken liever met aparte vaklieden — een tegelzetter, een loodgieter en een elektricien — in de hoop zo te besparen. In de praktijk leidt dit echter vaak tot coördinatieproblemen, hogere totaalkosten en een langere doorlooptijd. Een all-in renovatiebedrijf zoals Reno Rangers werkt met één vaste prijs, één aanspreekpunt en een duidelijke planning. U weet vooraf exact wat het kost en wanneer het klaar is.",
      },
      {
        type: "h2",
        text: "Veelgestelde vragen over de kostprijs van badkamerrenovatie",
      },
      {
        type: "faq",
        items: [
          {
            q: "Hoelang duurt een badkamerrenovatie in Antwerpen?",
            a: "Een standaard badkamerrenovatie duurt gemiddeld 5 tot 10 werkdagen. Bij complexere projecten met het verplaatsen van leidingen of maatwerkmeubilair kan dit oplopen tot 2 à 3 weken.",
          },
          {
            q: "Is een badkamerrenovatie BTW-aftrekbaar of subsidieerbaar?",
            a: "In België geniet u van 6% BTW in plaats van 21% voor renovatiewerken aan woningen ouder dan 10 jaar. Dit levert een aanzienlijke besparing op. Informeer ook naar de energiepremies bij uw gemeente voor specifieke ingrepen.",
          },
          {
            q: "Wat is het verschil tussen een opfrissing en een volledige renovatie?",
            a: "Een opfrissing (nieuwe tegels schilderen, kranen vervangen) kost tussen 1.000 en 3.000 euro. Een volledige renovatie waarbij alles gesloopt en opnieuw opgebouwd wordt, valt in de hogere categorieën hierboven.",
          },
          {
            q: "Vraagt u een vergunning aan voor een badkamerrenovatie?",
            a: "Voor de meeste badkamerrenovaties is geen omgevingsvergunning vereist, tenzij u structurele muren verplaatst. Reno Rangers zorgt voor alle nodige formaliteiten.",
          },
        ],
      },
      {
        type: "cta",
        text: "Wilt u een nauwkeurige offerte voor uw badkamerrenovatie in Antwerpen? Reno Rangers biedt gratis en vrijblijvend advies aan huis.",
      },
    ],
  },
  {
    slug: "totaalrenovatie-alles-wat-u-moet-weten",
    title: "Totaalrenovatie: alles wat u moet weten",
    date: "8 MAART 2026",
    category: "RENOVATIE",
    img: "/projects/project-living-1.webp",
    excerpt: "Een totaalrenovatie is een grote investering die uw woningwaarde aanzienlijk kan verhogen. Van vergunningen tot het kiezen van de juiste aannemer.",
    seo: {
      title: "Totaalrenovatie: alles wat u moet weten | Reno Rangers Antwerpen",
      description: "Overweegt u een totaalrenovatie? Ontdek alles over planning, vergunningen, kosten en het kiezen van de juiste aannemer in Antwerpen.",
      ogTitle: "Totaalrenovatie: de complete gids — Reno Rangers",
      ogDescription: "Alles wat u moet weten over een totaalrenovatie: kosten, planning en aannemer kiezen.",
      ogImage: "https://www.renorangers.be/projects/project-living-1.webp",
    },
    content: [
      {
        type: "intro",
        text: "Een totaalrenovatie van uw woning is één van de ingrijpendste en meest lonende investeringen die u als eigenaar kunt doen. Van het vernieuwen van de elektrische installatie tot het volledig herdenken van de indeling — een totaalrenovatie verhoogt niet alleen uw wooncomfort, maar ook de waarde van uw eigendom. In dit artikel leidt Reno Rangers u stap voor stap door het volledige proces.",
      },
      {
        type: "h2",
        text: "Wat is een totaalrenovatie precies?",
      },
      {
        type: "p",
        text: "Een totaalrenovatie houdt in dat u meerdere of alle gebouwdelen grondig aanpakt: de structuur, de technische installaties (elektrriciteit, sanitair, verwarming), de isolatie, de gevels, de binnenwanden én de afwerking. Het is het tegenovergestelde van een partiële renovatie waarbij slechts één ruimte of één onderdeel wordt aangepakt.",
      },
      {
        type: "h2",
        text: "De 5 fasen van een totaalrenovatie",
      },
      {
        type: "numbered",
        items: [
          "Voorbereidingsfase: Staat van de woning opmeten, problemen in kaart brengen (vocht, asbest, stabiliteit) en een renovatieplan opstellen.",
          "Vergunningsfase: Aanvragen van de nodige omgevingsvergunning bij de gemeente, indien van toepassing.",
          "Ruwbouwfase: Slopen van niet-dragende muren, plaatsen van nieuwe balken, isolatie en leidingwerk.",
          "Afwerkingsfase: Plaatsen van vloeren, tegels, plafonds, deuren en schilderwerk.",
          "Installatiefase: Plaatsen van sanitair, verlichtingsarmaturen, keukentoestellen en domotica.",
        ],
      },
      {
        type: "h2",
        text: "Hoeveel kost een totaalrenovatie in Antwerpen?",
      },
      {
        type: "p",
        text: "De kostprijs van een totaalrenovatie in Antwerpen varieert sterk afhankelijk van de omvang en de staat van de woning. Als ruwe richtlijn kunt u rekenen op 500 tot 1.200 euro per m² voor een volledige renovatie. Een woning van 120 m² kost al snel tussen de 60.000 en 150.000 euro. Wilt u energetisch renoveren met nieuwe ramen, isolatie en een warmtepomp, dan komen daar nog extra kosten bij, al worden die deels gecompenseerd door premies.",
      },
      {
        type: "h2",
        text: "Vergunningen: wat heeft u nodig?",
      },
      {
        type: "list",
        items: [
          "Omgevingsvergunning (stedenbouwkundige vergunning): Verplicht bij het slopen of plaatsen van dragende muren, het wijzigen van de gevelindeling of het uitbreiden van de woning.",
          "Energieprestatieattest (EPC): Bij verkoop of verhuur verplicht, maar handig om ook vóór de renovatie te kennen.",
          "Meldingsplicht: Kleinere werken (niet-dragende muren, dakisolatie) zijn soms enkel meldingsplichtig in plaats van vergunningsplichtig.",
          "Gemeentelijke regelgeving: In Antwerpen gelden soms specifieke bepalingen voor woningen in beschermd stadsgezicht.",
        ],
      },
      {
        type: "h2",
        text: "Renovatiepremies en belastingvoordelen in 2026",
      },
      {
        type: "list",
        items: [
          "Mijn VerbouwPremie (Vlaanderen): Tot 10.000 euro voor energiebesparende maatregelen afhankelijk van uw inkomen.",
          "Renovatielening aan 0% of 1%: Voor eigenaar-bewoners met een lager inkomen.",
          "6% BTW: Van toepassing op renovatiewerken aan woningen ouder dan 10 jaar (in plaats van 21%).",
          "Gemeentelijke premies: De stad Antwerpen biedt bijkomende premies voor gevelrenovatie, dakisolatie en herbestrating.",
        ],
      },
      {
        type: "h2",
        text: "De juiste aannemer kiezen: workaround of verstandige keuze?",
      },
      {
        type: "p",
        text: "Bij een totaalrenovatie is de keuze van uw aannemer cruciaal. Werken met losse vaklieden kan goedkoper lijken, maar de coördinatie is tijdrovend en problemen komen vaker voor. Een gespecialiseerd renovatiebedrijf zoals Reno Rangers neemt de volledige projectcoördinatie op zich: één contactpersoon, één planning, één vaste prijs. Zo heeft u geen last van vaklieden die op elkaar wachten of miscommunicatie over plannen.",
      },
      {
        type: "h2",
        text: "Veelgestelde vragen over totaalrenovatie",
      },
      {
        type: "faq",
        items: [
          {
            q: "Hoe lang duurt een totaalrenovatie?",
            a: "Voor een volledig te renoveren rijwoning van 120 à 150 m² rekent u gemiddeld op 4 tot 8 maanden. Grotere woningen of complexe projecten kunnen langer duren.",
          },
          {
            q: "Kan ik tijdens de renovatie in de woning blijven wonen?",
            a: "Dat hangt af van de omvang. Bij een volledige renovatie is dat zelden aangenaam en soms onmogelijk omwille van stof, lawaai en afwezigheid van sanitair. Het tijdelijk huren van een andere woonst is dan aan te raden.",
          },
          {
            q: "Wat is het verschil tussen een totaalrenovatie en nieuwbouw?",
            a: "Bij nieuwbouw start u van een leeg terrein. Bij renovatie werkt u verder op een bestaand gebouw, wat goedkoper is maar soms ook beperkingen met zich meebrengt (muren die niet verplaatst kunnen worden, bestaand funderingswerk).",
          },
          {
            q: "Moet ik een architect inschakelen?",
            a: "In België is een architect wettelijk verplicht bij structurele werken, nieuwbouw en bepaalde vergrotingen. Voor louter interieurwerken (zonder structuurwijzigingen) is dat niet verplicht, maar kan het toch nuttig zijn.",
          },
        ],
      },
      {
        type: "cta",
        text: "Overweegt u een totaalrenovatie in Antwerpen? Reno Rangers verzorgt uw volledige renovatie van A tot Z — vraag vandaag nog een gratis vrijblijvende offerte.",
      },
    ],
  },
  {
    slug: "trends-binnenafwerking-belgische-woningen-2026",
    title: "5 trends in binnenafwerking voor Belgische woningen",
    date: "1 MAART 2026",
    category: "INTERIEUR",
    img: "/projects/project-mortex-after-1.webp",
    excerpt: "Van warme aardetinten tot minimalistische afwerking — de trends in binnenafwerking evolueren snel. Ontdek de 5 populairste stijlen van 2026.",
    seo: {
      title: "5 trends in binnenafwerking voor Belgische woningen in 2026 | Reno Rangers",
      description: "Ontdek de 5 grootste binnenafwerkingstrends van 2026 voor Belgische woningen: van mortex tot microcement en warme aardetinten.",
      ogTitle: "5 binnenafwerkingstrends 2026 — Reno Rangers",
      ogDescription: "Welke trends domineren binnenafwerking in 2026? Reno Rangers zet de 5 populairste stijlen op een rij.",
      ogImage: "https://www.renorangers.be/projects/project-mortex-after-1.webp",
    },
    content: [
      {
        type: "intro",
        text: "De wereld van binnenafwerking staat nooit stil. Elk jaar duiken er nieuwe materialen, texturen en kleurpaletten op die de manier waarop we onze woningen inrichten grondig hertekenen. Als renovatiebedrijf met ruime ervaring in Antwerpen en omstreken ziet Reno Rangers dagelijks welke keuzes klanten maken en welke trends dominant worden. We sommen de 5 grootste trends van 2026 op.",
      },
      {
        type: "h2",
        text: "1. Mortex en microcement: de tijdloze minimalist",
      },
      {
        type: "p",
        text: "Mortex — een soepele cementgebonden afwerking — is al een aantal jaar populair en blijft dat in 2026. De aantrekkingskracht? Naadloze muren en vloeren, een industrieel-chique uitstraling en enorme veelzijdigheid. Mortex kan worden aangebracht op muren, vloeren, aanrechtbladen, badkamerwanden en zelfs meubelen. Het materiaal is waterdicht maakbaar, waardoor het ook in de badkamer of keuken functioneel is. De neutrale grijze of beige tinten passen in vrijwel elk interieurconcept.",
      },
      {
        type: "h2",
        text: "2. Warme aardetinten als reactie op het koude minimalisme",
      },
      {
        type: "p",
        text: "Na jaren van koele grijzen en strakke witte wanden zien we een duidelijke verschuiving naar warmere, aardse kleuren: terracotta, oker, zandbeige en roestbruin. Deze tinten creëren een gezellige, bijna mediterrane sfeer en combineren prachtig met natuurlijke materialen als hout, leisteen en linnen. In de badkamer zie je dit terug in warmgekleurde tegels en houtachtige meubels. In de leefruimte gaat het over warme verven, aardetinten vloertegels of wandbekleding in raffia.",
      },
      {
        type: "h2",
        text: "3. Grote formaat tegels in doorlopend patroon",
      },
      {
        type: "p",
        text: "Kleine tegels van 20×20 cm worden steeds meer verdrongen door XXL-formaten: 60×120 cm, 80×160 cm of zelfs 120×260 cm in slabs. Het voordeel van grote tegels is drieledig: minder voegwerk (dus makkelijker te onderhouden), een rustig en luxueus visueel effect, én de mogelijkheid om vloer en wand naadloos door te trekken met hetzelfde patroon — het zogenaamde 'wall-to-floor' effect dat een ruimte visueel groter maakt.",
      },
      {
        type: "h2",
        text: "4. Beton, hout en staal: het industrieel-warm hybride",
      },
      {
        type: "p",
        text: "De combinatie van industriële materialen (gegoten beton, stalen profielen, onbehandeld hout) met warme texturen (vilt, wol, linnen) is populairder dan ooit. Dit hybride concept vermijdt de koudheid van puur industrieel design terwijl het toch een karaktervolle, eigentijdse uitstraling behoudt. In de praktijk zien we dit in eetkamers met betonnen vloer en houten plafond, of in keukens met stalen kastdeurtjes gecombineerd met een eiken blad.",
      },
      {
        type: "h2",
        text: "5. Duurzame en ecologische materialen",
      },
      {
        type: "p",
        text: "Duurzaamheid is geen marketingterm meer, maar een echte keuzecriteria geworden voor Belgische woningeigenaren. Bamboe vloeren, gerecyclede tegels, natuurlijke kalkverf (zonder VOC's), kurk en linoleum maken een sterke comeback. Deze materialen zijn niet alleen ecologisch verantwoord, maar bieden ook een unieke esthetische warmte en textuur die je met synthetische producten moeilijk evenaart. Bovendien stijgt de vraag naar lokaal geproduceerde materialen, wat de carbon footprint van een renovatie verder reduceert.",
      },
      {
        type: "h2",
        text: "Welke trend past bij uw woning?",
      },
      {
        type: "p",
        text: "De keuze van binnenafwerking is uiteraard persoonlijk en afhankelijk van uw smaak, budget en het karakter van uw woning. Een renovatiebedrijf met interieurervaring kan u helpen de juiste keuzes te maken die zowel tijdloos als budgetvriendelijk zijn. Reno Rangers adviseert altijd op basis van uw persoonlijke wensen en de mogelijkheden van uw ruimte.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is mortex geschikt voor een vloer in de keuken?",
            a: "Ja, mits correct geïmpregneerd is mortex uitstekend geschikt voor keukenvloeren. Het is slijtvast en waterdicht, al vereist het periodiek onderhoud met een speciaal beschermend product.",
          },
          {
            q: "Zijn grote tegels duurder dan kleine?",
            a: "De materiaalprijs per m² is vergelijkbaar of soms zelfs hoger voor XXL-tegels, maar de arbeidskosten voor het leggen liggen soms lager omdat er minder voegwerk nodig is.",
          },
          {
            q: "Welke kleur is tijdloos voor een badkamer?",
            a: "Neutralen als crème, beige en lichtgrijs zijn tijdloos. Donkere accenten in mat zwart of antraciet combineren perfect en gaan jaren mee.",
          },
        ],
      },
      {
        type: "cta",
        text: "Bent u geïnspireerd en wilt u uw woning laten renoveren met de modernste binnenafwerking? Neem contact op met Reno Rangers voor een gratis adviesgesprek.",
      },
    ],
  },
  {
    slug: "hoe-juiste-renovatie-aannemer-kiezen",
    title: "Hoe kiest u de juiste renovatie-aannemer?",
    date: "22 FEB 2026",
    category: "TIPS",
    img: "/projects/project-bathroom-purple-1.webp",
    excerpt: "Het kiezen van een betrouwbare aannemer is de belangrijkste beslissing bij elke renovatie. Ontdek de 7 criteria waarop u moet letten.",
    seo: {
      title: "Hoe kiest u de juiste renovatie-aannemer? 7 tips | Reno Rangers",
      description: "De juiste renovatie-aannemer kiezen is cruciaal. Ontdek 7 concrete tips om een betrouwbare aannemer te vinden in Antwerpen en omgeving.",
      ogTitle: "De juiste renovatie-aannemer kiezen — 7 tips | Reno Rangers",
      ogDescription: "7 praktische tips om de beste aannemer voor uw renovatieproject in Antwerpen te kiezen.",
      ogImage: "https://www.renorangers.be/projects/project-bathroom-purple-1.webp",
    },
    content: [
      {
        type: "intro",
        text: "De keuze van uw renovatie-aannemer bepaalt voor een groot deel het succes van uw project. Een vakkundige en betrouwbare aannemer bezorgt u een stressvrije renovatie, een correcte oplevering en een eindresultaat waar u jarenlang van geniet. Een slechte keuze daarentegen leidt tot frustraties, kostenoverschrijdingen en zelfs rechtsgeschillen. In dit artikel geeft Reno Rangers u 7 concrete criteria om de juiste keuze te maken.",
      },
      {
        type: "h2",
        text: "1. Controleer erkenning en registratie",
      },
      {
        type: "p",
        text: "Een serieuze aannemer is ingeschreven in de Kruispuntbank van Ondernemingen (KBO) en beschikt over de nodige erkenning voor de uit te voeren werken. In België is een BTW-nummer verplicht voor elke aannemer. Vraag altijd om het ondernemingsnummer en controleer het via de KBO-website. Is de aannemer niet correct geregistreerd, dan riskeert u als opdrachtgever medeaansprakelijkheid voor belastingontduiking en sociale fraude.",
      },
      {
        type: "h2",
        text: "2. Vraag minstens drie offertes",
      },
      {
        type: "p",
        text: "Vergelijk altijd meerdere offertes voordat u beslist. Let niet alleen op de totaalprijs, maar ook op wat exact is inbegrepen: materialen, arbeidsuren, afvoer van puin, BTW. Een goedkope offerte zonder BTW of zonder afvoerkosten kan uiteindelijk duurder uitvallen dan een offerte die alles omvat. Een gedetailleerde, transparante offerte is een teken van professionalisme.",
      },
      {
        type: "h2",
        text: "3. Controleer referenties en vorige projecten",
      },
      {
        type: "p",
        text: "Vraag om referenties van vorige klanten en neem de moeite om die te contacteren. Bekijk foto's van afgeronde projecten — liefst bij klanten ter plaatse. Een goede aannemer toont trots zijn werk en heeft tevreden klanten die graag een getuigenis geven. Online reviews op Google zijn ook nuttig, maar verifieer of ze authentiek lijken.",
      },
      {
        type: "h2",
        text: "4. Let op communicatie en responsiviteit",
      },
      {
        type: "p",
        text: "Al tijdens het offerteproces krijgt u een goede indruk van hoe de samenwerking zal verlopen. Beantwoordt de aannemer uw mails snel? Legt hij zijn werkwijze duidelijk uit? Neemt hij de tijd om uw vragen te beantwoorden? Goede communicatie is essentieel, zeker bij een project van enkele weken of maanden. Een aannemer die al voor het begin van het werk slecht bereikbaar is, zal dat tijdens de werken ook zijn.",
      },
      {
        type: "h2",
        text: "5. Informeer naar de planning en doorlooptijd",
      },
      {
        type: "p",
        text: "Vraag een concrete timing: wanneer starten de werken, wat is de verwachte doorlooptijd en wat zijn de mijlpalen? Laat dit ook opnemen in het contract. Aannemers die geen duidelijke planning geven, werken vaak aan meerdere projecten tegelijk en geven uw werf niet de volle aandacht. Een realistische maar strikte planning beschermt u als opdrachtgever.",
      },
      {
        type: "h2",
        text: "6. Controleer de verzekering van de aannemer",
      },
      {
        type: "p",
        text: "Een professionele aannemer beschikt over een burgerlijke aansprakelijkheidsverzekering (BA) én een verzekering voor schade aan derden. Vraag altijd naar het attest van zijn verzekeraar. Werken zonder verzekering is niet alleen onverantwoord, maar kan u als opdrachtgever in grote problemen brengen als er schade optreedt aan uw eigendom of dat van de buren.",
      },
      {
        type: "h2",
        text: "7. Kies voor een vaste prijs, niet voor regie",
      },
      {
        type: "p",
        text: "Er zijn twee prijssystemen: vaste prijs (forfait) waarbij de aannemer een vast bedrag afspreekt voor het volledige werk, en regie waarbij u betaalt per gepresteerd uur. Regie-contracten kunnen goedkoper lijken, maar lopen vaak uit. Onverwachte complicaties worden doorgerekend aan de klant en de eindfactuur is zelden wat oorspronkelijk werd geschat. Kies bij voorkeur voor een duidelijk omschreven vaste prijs.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Is de goedkoopste offerte altijd de beste keuze?",
            a: "Nee. Een te lage prijs kan wijzen op het gebruik van goedkopere materialen, onderaannemers zonder erkenning of het weglaten van kosten die later bijkomen. Vergelijk offertes inhoudelijk, niet enkel qua totaalprijs.",
          },
          {
            q: "Wat als er problemen zijn na de oplevering?",
            a: "In België bent u als opdrachtgever beschermd door de 10-jarige aansprakelijkheid van de aannemer voor verborgen gebreken. Dit geldt voor structurele fouten. Voor kleinere gebreken is een duidelijke opleveringsbon met garantiebepalingen in het contract essentieel.",
          },
          {
            q: "Hoe weet ik of een aannemer zwart werkt?",
            a: "Vraag altijd een factuur met BTW. Een aannemer die 'korting' aanbiedt bij betaling in cash zonder factuur werkt vermoedelijk in het zwart. Dit beschermt u niet bij problemen en is illegaal.",
          },
          {
            q: "Kan ik een aannemer vragen om maar een deel van de renovatie uit te voeren?",
            a: "Ja, dat is zeker mogelijk. Een gespecialiseerd bedrijf kan een specifieke kamer of installatie aanpakken. Bespreek duidelijk de afbakening van het werk om discussies achteraf te vermijden.",
          },
        ],
      },
      {
        type: "cta",
        text: "Op zoek naar een betrouwbare renovatie-aannemer in Antwerpen? Reno Rangers voldoet aan alle bovenstaande criteria — vraag een vrijblijvende offerte aan.",
      },
    ],
  },
];

const ROUTE_SEO = Object.freeze({
  [PAGE_PATHS.home]: {
    title: "Renovatiebedrijf & Aannemer Antwerpen | Reno Rangers",
    description: "Renovatiebedrijf Antwerpen voor renovatie: totaalrenovatie, badkamerrenovatie & binnenafwerking. Vaste prijs, één aanspreekpunt. Gratis offerte.",
    ogTitle: "Renovatiebedrijf Antwerpen — Aannemer voor Renovatie | Reno Rangers",
    ogDescription: "Renovatiebedrijf Antwerpen en aannemer voor renovatie: totaalrenovatie, badkamerrenovatie en binnenafwerking. Vaste prijs, geen verrassingen.",
  },
  [PAGE_PATHS.landing]: {
    title: "Badkamerrenovatie Antwerpen | Reno Rangers",
    description: "Badkamerrenovatie in Antwerpen door Reno Rangers. Eén aanspreekpunt, duidelijke planning en correcte oplevering.",
    ogTitle: "Badkamerrenovatie Antwerpen — Reno Rangers",
    ogDescription: "Professionele badkamerrenovatie in Antwerpen met Reno Rangers.",
  },
  [PAGE_PATHS.over]: {
    title: "Over Ons | Reno Rangers Renovatiebedrijf Antwerpen",
    description: "Leer Reno Rangers kennen: ervaren renovatieaannemer in Antwerpen met focus op vakmanschap, duidelijke planning en vaste prijzen.",
    ogTitle: "Over Ons — Reno Rangers",
    ogDescription: "Wie zijn wij? Ontdek onze aanpak, expertise en werkgebied in Antwerpen.",
  },
  [PAGE_PATHS.diensten]: {
    title: "Totaalrenovatie & Renovatiediensten Antwerpen | Reno Rangers",
    description: "Totaalrenovatie Antwerpen voor woning of appartement: badkamerrenovatie en binnenafwerking door Reno Rangers. Vaste prijs, één aanspreekpunt.",
    ogTitle: "Totaalrenovatie & Renovatiediensten Antwerpen — Reno Rangers",
    ogDescription: "Totaalrenovatie, badkamerrenovatie en binnenafwerking voor woning, appartement of investeringspand in Antwerpen.",
  },
  [PAGE_PATHS.contact]: {
    title: "Contact | Reno Rangers Antwerpen",
    description: "Neem contact op met Reno Rangers voor een gratis offerte of adviesgesprek over uw renovatieproject in Antwerpen.",
    ogTitle: "Contact — Reno Rangers",
    ogDescription: "Vraag een gratis offerte aan voor uw renovatieproject in Antwerpen.",
  },
  [PAGE_PATHS.projecten]: {
    title: "Projecten | Reno Rangers Antwerpen",
    description: "Bekijk recente renovatieprojecten van Reno Rangers in Antwerpen: keukens, badkamers en totaalrenovaties.",
    ogTitle: "Projecten — Reno Rangers",
    ogDescription: "Portfolio van uitgevoerde renovatieprojecten in Antwerpen.",
  },
  [PAGE_PATHS.blog]: {
    title: "Blog | Reno Rangers Renovatietips",
    description: "Lees renovatietips en inzichten van Reno Rangers over badkamerrenovatie, totaalrenovatie en binnenafwerking in België.",
    ogTitle: "Blog — Reno Rangers",
    ogDescription: "Praktische renovatietips voor uw woning in Antwerpen.",
  },
  [PAGE_PATHS.privacy]: {
    title: "Privacybeleid | Reno Rangers",
    description: "Lees het privacybeleid van Reno Rangers en ontdek hoe we persoonsgegevens verwerken en beschermen.",
    ogTitle: "Privacybeleid — Reno Rangers",
    ogDescription: "Informatie over privacy, gegevensverwerking en uw rechten.",
  },
  [PAGE_PATHS.architecten]: {
    title: "Uitvoeringspartner voor Architecten Antwerpen | Reno Rangers",
    description: "Reno Rangers — uitvoeringspartner voor architecten in Antwerpen. Uitvoering per tekening, één aanspreekpunt en duidelijke coördinatie.",
    ogTitle: "Uitvoeringspartner voor Architecten & Interieurarchitecten — Reno Rangers",
    ogDescription: "Uitvoeringspartner voor architecten en interieurarchitecten in Antwerpen en omgeving.",
  },
  [PAGE_PATHS.calculator]: {
    title: "Badkamerrenovatie Kostprijs Calculator 2026 | Reno Rangers",
    description: "Bereken gratis de kostprijs van uw badkamerrenovatie in Antwerpen. Van €4.500 tot €42.000 — uw persoonlijke schatting op maat in 2 minuten.",
    ogTitle: "Wat Kost Een Badkamerrenovatie? Bereken Het Gratis — Reno Rangers",
    ogDescription: "Gebruik onze gratis badkamercalculator en ontdek wat uw renovatie kost. Van €4.500 tot €42.000 — uw persoonlijke schatting in 2 minuten.",
  },
  [PAGE_PATHS.partners]: {
    title: "Onze Partners | Reno Rangers Antwerpen",
    description: "Reno Rangers werkt samen met Isoprotech (gevels, daken, ramen, deuren, asbest) en Isopromat als materiaalpartner voor uw renovatie.",
    ogTitle: "Onze Partners — Reno Rangers",
    ogDescription: "Ontdek onze partners: Isoprotech voor gevels, daken, ramen, deuren en asbestverwijdering, en Isopromat als materiaalpartner.",
  },
});

/* ── PROJECT DETAIL PAGES ── */
const PROJECT_PAGES = [
  {
    slug: "badkamerrenovatie-antwerpen",
    title: "WC RENOVATIE",
    location: "Antwerpen",
    category: "WC RENOVATIE",
    heroAfter: "/toiletantwerpen.webp",
    heroBefore: "/toiletantwerpenvoor.webp",
    situatie: "De klant had een verouderde toiletruimte met gedateerde tegels en versleten sanitair. De ruimte voelde donker en benauwd aan. Ze vroegen om een frisse, moderne afwerking die optimaal gebruikmaakt van de beperkte ruimte.",
    werkzaamheden: [
      "Volledige demontage van de bestaande toiletruimte inclusief tegels en sanitair",
      "Nieuwe leidingen voor water en afvoer op maat gelegd",
      "Vloer- en wandtegels volledig vernieuwd in lichte, tijdloze kleuren",
      "Nieuw toilet en fonteintje geplaatst",
      "Waterdichte afwerking en verbeterde ventilatie",
    ],
    resultaat: "De klant heeft een strakke, moderne WC-ruimte gekregen die optimaal gebruikmaakt van de beschikbare ruimte. De lichte tegels geven een gevoel van ruimte en helderheid. Alles is waterdicht afgewerkt en klaar voor jaren gebruik.",
    gallery: ["/toiletantwerpenvoor.webp", "/toiletantwerpen.webp"],
    crossSell: {
      text: "Op zoek naar een volledige badkamerrenovatie in Antwerpen in plaats van een WC-renovatie?",
      links: [
        { to: "/diensten", label: "Bekijk onze badkamerrenovatiediensten" },
        { to: "/projecten/mortex-badkamer-merksem", label: "voorbeeldproject in Merksem" },
        { to: "/projecten/mortex-badkamer-antwerpen", label: "voorbeeldproject in Antwerpen" },
      ],
    },
    seo: {
      title: "WC Renovatie Antwerpen | Reno Rangers Project",
      description: "WC renovatie in Antwerpen door Reno Rangers: van verouderde toiletruimte naar een moderne, strakke afwerking. Bekijk voor en na.",
      ogTitle: "WC Renovatie Antwerpen — Reno Rangers",
      ogDescription: "Volledig vernieuwde toiletruimte in Antwerpen door Reno Rangers. Bekijk voor en na.",
    },
  },
  {
    slug: "mortex-badkamer-merksem",
    title: "MORTEX BADKAMER",
    location: "Merksem",
    category: "MORTEX AFWERKING",
    heroAfter: "/projects/project-mortex-after-1.webp",
    heroBefore: "/badkammer_mortex_merksem_voor.jpg",
    situatie: "De klant in Merksem had een gedateerde badkamer met witte tegels, een bad en verouderd sanitair. Ze droomden van iets volledig anders — een donkere, sfeervolle badkamer met mortex afwerking, zwarte accenten en een inloopdouche. Een totale transformatie.",
    werkzaamheden: [
      "Volledige sloop van de bestaande badkamer inclusief bad, tegels en sanitair",
      "Nieuwe leidingen en aansluitingen gelegd voor douche, wastafel en toilet",
      "Mortex aangebracht op wanden en vloer in meerdere lagen — donkergrijs met een betonlook",
      "Inloopdouche geplaatst met grote regensproeier en zwarte glazen wand",
      "Zwart sanitair en maatwerk wastafelblad geïnstalleerd",
      "Ronde LED spiegel en sfeerverlichting aangebracht",
      "Aparte toiletruimte volledig afgewerkt in mortex met zwarte accenten",
    ],
    resultaat: "Een complete transformatie van een gewone witte badkamer naar een duistere, luxueuze mortex badkamer. De klant heeft een badkamer gekregen die aanvoelt als een designhotel — elke dag een premium ervaring. Ook de aparte toiletruimte straalt rust en kwaliteit uit.",
    crossSell: {
      text: "Twijfelt u tussen mortex en tegels, of wilt u weten wat een mortex badkamer kost?",
      links: [
        { to: "/blog/mortex-vs-tegels-wat-kiezen", label: "mortex vs tegels vergelijken" },
        { to: "/blog/badkamerrenovatie-kostprijs-per-m2", label: "bekijk de kostprijs per m²" },
        { to: "/projecten/mortex-badkamer-antwerpen", label: "voorbeeldproject in Antwerpen" },
      ],
    },
    gallery: [
      "/badkammer_mortex_merksem_voor.jpg",
      "/projects/project-mortex-after-1.webp",
      "/projects/project-mortex-detail-7.jpg",
      "/projects/project-mortex-detail-8.jpg",
      "/projects/project-mortex-detail-5.jpg",
      "/projects/project-mortex-detail-6.jpg",
      "/toilet_mortex_merksem_voor.jpg",
      "/toiletmerksem.jpg",
    ],
    seo: {
      title: "Mortex Badkamer Merksem | Reno Rangers Project",
      description: "Donkere mortex badkamer in Merksem: van verouderde witte badkamer naar designbadkamer met zwarte accenten. Bekijk voor en na.",
      ogTitle: "Mortex Badkamer Merksem — Reno Rangers",
      ogDescription: "Volledige mortex renovatie in Merksem. Van wit naar donker design. Bekijk het resultaat.",
    },
  },
  {
    slug: "mortex-badkamer-antwerpen",
    title: "MORTEX BADKAMER",
    location: "Antwerpen",
    category: "MORTEX AFWERKING",
    heroAfter: "/projects/project-mortex-detail-2.jpg",
    heroBefore: null,
    situatie: "De klant wou een tijdloze, lichte badkamer met een warm en natuurlijk karakter. Ze kozen bewust voor mortex in een warme beige tint als afwerking — zowel op de wanden als de vloer. Een vrijstaand bad was een absolute must.",
    werkzaamheden: [
      "Volledige sloop en heropbouw van de badkamer",
      "Mortex aangebracht in warme beige tint op alle wanden en vloer",
      "Vrijstaand bad geplaatst met wandmontage kranen in mat zwart",
      "Organisch gevormde LED spiegel op maat geïnstalleerd",
      "Ingebouwde verlichting en verlichte niche aangebracht",
      "Zwart mat sanitair en accessoires geplaatst",
    ],
    resultaat: "Een badkamer die rust en warmte uitstraalt. De lichte mortex tint in combinatie met het vrijstaande bad en de organische spiegel geeft de ruimte een uniek, hotelachtig karakter. De klant is bijzonder trots op dit eindresultaat.",
    crossSell: {
      text: "Mortex is slechts één van de opties voor uw badkamerrenovatie in Antwerpen.",
      links: [
        { to: "/blog/mortex-vs-tegels-wat-kiezen", label: "mortex vs tegels vergelijken" },
        { to: "/blog/badkamerrenovatie-kostprijs-per-m2", label: "bekijk de kostprijs per m²" },
        { to: "/diensten", label: "al onze badkamerrenovatiediensten" },
      ],
    },
    gallery: [
      "/projects/project-mortex-detail-1.jpg",
      "/projects/project-mortex-detail-2.jpg",
      "/projects/project-mortex-detail-3.jpg",
      "/projects/project-mortex-detail-4.jpg",
    ],
    seo: {
      title: "Mortex Badkamer Antwerpen | Reno Rangers Project",
      description: "Lichte mortex badkamer in Antwerpen met vrijstaand bad en organische spiegel. Bekijk dit designproject van Reno Rangers.",
      ogTitle: "Mortex Badkamer Antwerpen — Reno Rangers",
      ogDescription: "Warme beige mortex badkamer in Antwerpen met vrijstaand bad. Bekijk het resultaat.",
    },
  },
  {
    slug: "volledige-badkamer-antwerpen",
    title: "VOLLEDIGE BADKAMERRENOVATIE",
    location: "Antwerpen",
    category: "TOTAALRENOVATIE",
    heroAfter: "/badkamerantwerpenzwart.webp",
    heroBefore: "/badkamerantwerpenzwartvoor.webp",
    situatie: "Een gedateerde badkamer met een klassieke maar versleten uitstraling. De klant wou een eigentijdse badkamer met een douchezone, nieuwe tegels en een maatwerkmeubilair in donkere tinten.",
    werkzaamheden: [
      "Volledige sloop en heropbouw van de badkamer",
      "Nieuwe indeling met ruimere douchezone",
      "Donkere wandtegels en vloertegels gelegd in visgraatpatroon",
      "Maatwerk meubilair en wastafel geplaatst",
      "Inloopdouche met regensproeier geïnstalleerd",
      "Verlichting en spiegels op maat aangebracht",
    ],
    resultaat: "Een complete transformatie naar een tijdloze, elegante badkamer. De donkere tegels gecombineerd met het maatwerk meubilair geven een luxueuze sfeer. De ruimere douchezone maakt het dagelijks comfort aanzienlijk beter.",
    gallery: ["/badkamerantwerpenzwartvoor.webp", "/badkamerantwerpenzwart.webp", "/projects/IMG_5481.jpg", "/projects/IMG_5483.jpg"],
    seo: {
      title: "Volledige Badkamerrenovatie Antwerpen | Reno Rangers",
      description: "Totaalrenovatie van een badkamer in Antwerpen met donkere tegels en maatwerk. Bekijk het voor en na.",
      ogTitle: "Badkamerrenovatie Antwerpen (Zwart) — Reno Rangers",
      ogDescription: "Volledige badkamerrenovatie in Antwerpen met elegante donkere afwerking.",
    },
  },
  {
    slug: "badkamer-paars-meubel-merksem",
    title: "BADKAMER MET PAARS MEUBEL",
    location: "Merksem",
    category: "BADKAMERRENOVATIE",
    heroAfter: "/projects/project-bathroom-purple-1.webp",
    heroBefore: null,
    situatie: "De klant in Merksem wou een unieke badkamer die volledig op hun persoonlijke smaak was afgestemd. Een standaard witte badkamer was niet voldoende — ze zochten karakter en een persoonlijk accent.",
    werkzaamheden: [
      "Renovatie van de bestaande badkamer met behoud van de structuur",
      "Plaatsen van een paars badkamermeubel als blikvanger",
      "Bijpassende wandtegels en vloer gekozen en gelegd",
      "Nieuwe verlichting om het meubel optimaal in de verf te zetten",
      "Sanitair en accessoires afgestemd op de gekozen stijl",
    ],
    resultaat: "Een unieke, persoonlijke badkamer die de klant exact weerspiegelt. Het paarse meubel is de eye-catcher van de ruimte en maakt de badkamer onmiskenbaar hun eigen. Tegelijk blijft de kwaliteit van de afwerking hoog.",
    gallery: ["/projects/project-bathroom-purple-1.webp", "/projects/project-bathroom-purple-2.webp"],
    seo: {
      title: "Badkamer met Paars Meubel Merksem | Reno Rangers",
      description: "Badkamerrenovatie in Merksem met een uniek paars meubel als blikvanger. Een persoonlijk project van Reno Rangers.",
      ogTitle: "Badkamer Paars Meubel Merksem — Reno Rangers",
      ogDescription: "Unieke badkamerrenovatie in Merksem met design meubel. Bekijk het resultaat.",
    },
  },
  {
    slug: "keukenrenovatie-antwerpen",
    title: "KEUKENRENOVATIE",
    location: "Antwerpen",
    category: "KEUKENRENOVATIE",
    heroAfter: "/projects/project-kitchen-3.webp",
    heroBefore: null,
    situatie: "De klant had een verouderde keuken die niet meer aansloot bij hun levensstijl. De indeling was onpraktisch, de kasten waren gedateerd en er was een gebrek aan werkruimte en opbergruimte.",
    werkzaamheden: [
      "Volledige demontage van de bestaande keuken",
      "Nieuwe keukenindeling ontworpen en gerealiseerd",
      "Maatwerk kasten en werkblad geplaatst",
      "Nieuwe kraan, spoelbak en inbouwtoestellen geïnstalleerd",
      "Wandtegels en spatwand vernieuwd",
      "Verlichting afgestemd op de keukenomgeving",
    ],
    resultaat: "Een functionele, modern ingerichte keuken die aansluit bij de leefstijl van de klant. Meer werkruimte, betere opberging en een frisse uitstraling maken het koken tot een plezier. De klant is bijzonder tevreden met de praktische indeling.",
    gallery: ["/projects/project-kitchen-3.webp", "/projects/project-kitchen-1.webp", "/projects/project-kitchen-2.webp"],
    seo: {
      title: "Keukenrenovatie Antwerpen | Reno Rangers Project",
      description: "Volledige keukenrenovatie in Antwerpen door Reno Rangers. Maatwerk, praktisch en modern.",
      ogTitle: "Keukenrenovatie Antwerpen — Reno Rangers",
      ogDescription: "Renovatie van een complete keuken in Antwerpen. Bekijk het eindresultaat.",
    },
  },
  {
    slug: "living-binnenafwerking-antwerpen",
    title: "LIVING & BINNENAFWERKING",
    location: "Antwerpen",
    category: "BINNENAFWERKING",
    heroAfter: "/projects/project-living-1.webp",
    heroBefore: null,
    situatie: "Een volledig appartementsrenovatie waarbij ook de living en de binnenafwerking aan de beurt kwamen. De bestaande ruimte had een gedateerde uitstraling met ongelijke muren en een versleten vloer.",
    werkzaamheden: [
      "Muren gladgepleisterd en geschilderd",
      "Nieuwe vloer gelegd over de volledige woonruimte",
      "Plinten, deuromlijstingen en binnendeuren vernieuwd",
      "Plafondafwerking en ingebouwde verlichting geplaatst",
      "Schilderwerk van muren en plafond in afgestemde kleuren",
    ],
    resultaat: "Een frisse, strakke woonruimte die volledig klaar is voor bewoning. De klant heeft een afgewerkte living gekregen met gladde muren, een mooie vloer en doordachte details. Het geheel ademt rust en kwaliteit.",
    gallery: ["/projects/project-living-1.webp", "/projects/project-living-2.webp"],
    seo: {
      title: "Living & Binnenafwerking Antwerpen | Reno Rangers",
      description: "Living en binnenafwerking gerenoveerd in Antwerpen door Reno Rangers. Gladde muren, nieuwe vloer en frisse afwerking.",
      ogTitle: "Living & Binnenafwerking Antwerpen — Reno Rangers",
      ogDescription: "Binnenafwerking en livingrenovatie in Antwerpen. Bekijk het resultaat van Reno Rangers.",
    },
  },
  {
    slug: "mortex-badkamer-bornem",
    title: "MORTEX BADKAMER",
    location: "Bornem",
    category: "MORTEX AFWERKING",
    heroAfter: "/projects/project-mortex-bornem-after-2.webp",
    heroBefore: "/projects/project-mortex-bornem-before-2.webp",
    situatie: "In Bornem renoveerden we een gedateerde dachbadkamer met oude witte tegels, een bad en blauwe vloertegels. De klant droomde van een volledig andere sfeer: warme, tijdloze beige mortex afwerking, een eiken maatwerk meubel en een moderne inloopdouche. Een volledige transformatie van de zolderbadkamer.",
    werkzaamheden: [
      "Volledige sloop van de bestaande badkamer inclusief bad, tegels, sanitair en plafond",
      "Mortex aangebracht op alle wanden in warme beige tint — ook in de douchezone",
      "Eiken maatwerk badkamermeubel geplaatst met geïntegreerde wastafel",
      "Organische ovale spiegel op maat geïnstalleerd",
      "Inloopdouche met glazen wand, ronde regen douchekop en hand douchegarnituur",
      "Wand-WC en vloerverwarming aangelegd",
      "Elektrische handdoekradiator met slim bedieningspaneel geplaatst",
      "Donkere keramische vloertegels gelegd over de volledige ruimte",
      "Sfeerverlichting en inbouwspots geïnstalleerd",
    ],
    resultaat: "Een adembenemende transformatie van een verouderde zolderbadkamer naar een warme, luxueuze mortex badkamer. De combinatie van beige mortex, eikenhouten meubel en de organische spiegel geeft de ruimte een uniek hotelgevoel. De dakverdieping met velux zorgt voor veel natuurlijk licht. De klant in Bornem is bijzonder trots op dit eindresultaat.",
    gallery: [
      "/projects/project-mortex-bornem-before-2.webp",
      "/projects/project-mortex-bornem-after-2.webp",
      "/projects/project-mortex-bornem-before-1.webp",
      "/projects/project-mortex-bornem-after-1.webp",
      "/projects/project-mortex-bornem-vanity-detail.webp",
      "/projects/project-mortex-bornem-shower-detail.webp",
      "/projects/project-mortex-bornem-shower-close.webp",
    ],
    seo: {
      title: "Mortex Badkamer Bornem | Reno Rangers Project",
      description: "Volledige renovatie van een zolderbadkamer in Bornem naar een warme beige mortex badkamer met eiken meubel en inloopdouche door Reno Rangers.",
      ogTitle: "Mortex Badkamer Bornem — Reno Rangers",
      ogDescription: "Van verouderde zolderbadkamer naar luxueuze mortex badkamer in Bornem. Bekijk voor en na.",
    },
  },
  {
    slug: "mortex-toilet-bornem",
    title: "MORTEX TOILET",
    location: "Bornem",
    category: "MORTEX AFWERKING",
    heroAfter: "/projects/project-mortex-toilet-bornem-after-1.webp",
    heroBefore: "/projects/project-mortex-toilet-bornem-before-1.webp",
    situatie: "In Bornem renoveerden we een verouderd toilet met witte metro tegels naar een strakke, luxueuze ruimte in beige mortex. De klant wou dezelfde warme sfeer als de bijhorende badkamer: mortex wanden, eiken meubel en mat zwart sanitair.",
    werkzaamheden: [
      "Volledige sloop van de bestaande betegeling en sanitair",
      "Mortex aangebracht op alle wanden in warme beige tint",
      "Wand-WC in mat zwart geplaatst met ingebouwde stortbak en zwarte bedieningsplaat",
      "Compact eiken meubel met ronde zwarte opzetwastafel en zwarte kraan geïnstalleerd",
      "Ronde LED spiegel gemonteerd",
      "Inbouwspots in het plafond aangebracht",
    ],
    resultaat: "Een compacte maar bijzonder sfeervolle toiletruimte in beige mortex met mat zwart sanitair en eiken accenten. De ruimte vormt een perfect geheel met de bijhorende badkamer en straalt warmte en luxe uit.",
    gallery: [
      "/projects/project-mortex-toilet-bornem-before-1.webp",
      "/projects/project-mortex-toilet-bornem-after-1.webp",
    ],
    seo: {
      title: "Mortex Toilet Bornem | Reno Rangers Project",
      description: "Toiletruimte gerenoveerd in Bornem naar beige mortex met mat zwart sanitair en eiken meubel door Reno Rangers. Bekijk voor en na.",
      ogTitle: "Mortex Toilet Bornem — Reno Rangers",
      ogDescription: "Van verouderd betegeld toilet naar luxueuze mortex toiletruimte in Bornem. Bekijk het resultaat.",
    },
  },
  {
    slug: "badkamerrenovatie-londerzeel",
    title: "BADKAMERRENOVATIE",
    location: "Londerzeel",
    category: "BADKAMERRENOVATIE",
    heroAfter: "/badkamer_londerzeel_na.jpg",
    heroBefore: "/badkamer_londerzeel_voor1.jpg",
    situatie: "In Londerzeel renoveerden we een badkamer die toe was aan een volledige make-over. De bestaande indeling was verouderd en niet meer functioneel. De klant wou een lichte, moderne badkamer die aangenaam aanvoelt.",
    werkzaamheden: [
      "Volledige sloop van de oude badkamer",
      "Nieuwe leidingen en aansluitingen gelegd",
      "Lichte wandtegels en vloertegels geplaatst",
      "Nieuw sanitair, douche en wasmeubel geïnstalleerd",
      "Afwerking met aandacht voor details en waterdichtheid",
    ],
    resultaat: "Een heldere, ruimtevoelende badkamer die de klant in Londerzeel dagelijks met plezier gebruikt. De kwaliteitsvolle afwerking en strakke lijnen zorgen voor een tijdloze look die nog jaren meegaat.",
    gallery: [
      "/badkamer_londerzeel_voor1.jpg",
      "/badkamer_londerzeel_voor2.JPG",
      "/badkamer_londerzeel_na.jpg",
      "/badkamer_londerzeel_na.PNG",
      "/badkamer_londerzeel_na1.jpg",
      "/badkamer_londerzeel_na2.jpg",
      "/badkamer_londerxeel_na4.jpg",
      "/badkamer_londerxeel_na5.jpg",
      "/badkamer_londerxeel_na8.jpg",
      "/badkamer_londerxeel_na10.PNG",
    ],
    seo: {
      title: "Badkamerrenovatie Londerzeel | Reno Rangers Project",
      description: "Badkamerrenovatie in Londerzeel door Reno Rangers. Van verouderd naar modern en licht.",
      ogTitle: "Badkamerrenovatie Londerzeel — Reno Rangers",
      ogDescription: "Renovatie van een badkamer in Londerzeel. Bekijk het voor en na resultaat.",
    },
  },
];

/* ── GLOBAL STYLES ── */
const globalCSS = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { overflow-x: hidden; font-family: 'Inter', sans-serif; }
  ::selection { background: #E6332930; color: #0A0A0A; }
  @keyframes mL { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
  @keyframes mR { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
  @media (max-width: 900px) {
    .hg, .svg2, .sg, .wg, .rg, .pg, .fg, .bg, .vg, .sv2, .calc-cta-grid { grid-template-columns: 1fr !important; }
    .stg { grid-template-columns: 1fr 1fr !important; }
    .hi { display: none !important; }
    .dn { display: none !important; }
    .mb { display: block !important; }
  }
  @media (min-width: 901px) {
    .mb { display: none !important; }
  }
`;

function normalizePathname(pathname) {
  if (typeof pathname !== "string" || !pathname) return "/";
  if (pathname === "/") return "/";
  return pathname.replace(/\/+$/, "").toLowerCase();
}

function getPathForPage(pageId) {
  return PAGE_PATHS[pageId] || PAGE_PATHS.home;
}

function useGoToPage() {
  var navigate = useNavigate();
  return function (pageId) {
    navigate(getPathForPage(pageId));
  };
}

function getRouteSeo(pathname) {
  var normalizedPathname = normalizePathname(pathname);
  if (ROUTE_SEO[normalizedPathname]) return ROUTE_SEO[normalizedPathname];
  var blogMatch = normalizedPathname.match(/^\/blog\/(.+)$/);
  if (blogMatch) {
    var post = BLOG_POSTS.find(function (p) { return p.slug === blogMatch[1]; });
    if (post) return post.seo;
  }
  var projectMatch = normalizedPathname.match(/^\/projecten\/(.+)$/);
  if (projectMatch) {
    var project = PROJECT_PAGES.find(function (p) { return p.slug === projectMatch[1]; });
    if (project) return project.seo;
  }
  return {
    title: "404 | Reno Rangers",
    description: "Pagina niet gevonden.",
    ogTitle: "404 — Reno Rangers",
    ogDescription: "De gevraagde pagina bestaat niet.",
  };
}

function isBlogPostRoute(pathname) {
  var normalizedPathname = normalizePathname(pathname);
  var blogMatch = normalizedPathname.match(/^\/blog\/(.+)$/);
  if (!blogMatch) return false;
  return BLOG_POSTS.some(function (p) { return p.slug === blogMatch[1]; });
}

function isProjectPageRoute(pathname) {
  var normalizedPathname = normalizePathname(pathname);
  var projectMatch = normalizedPathname.match(/^\/projecten\/(.+)$/);
  if (!projectMatch) return false;
  return PROJECT_PAGES.some(function (p) { return p.slug === projectMatch[1]; });
}

/* ── HOOKS ── */
function useInView(threshold) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: threshold || 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function Reveal({ children, delay, y, style: extraStyle }) {
  const [ref, visible] = useInView();
  const offset = y || 40;
  const d = delay || 0;
  return (
    <div
      ref={ref}
      style={{
        ...extraStyle,
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : "translateY(" + offset + "px)",
        transition: "opacity 0.7s cubic-bezier(0.16,1,0.3,1) " + d + "s, transform 0.7s cubic-bezier(0.16,1,0.3,1) " + d + "s",
      }}
    >
      {children}
    </div>
  );
}

function normalizePhoneNumber(phoneNumber) {
  if (typeof phoneNumber !== "string") return "";
  return phoneNumber.trim().replace(/^tel:/i, "").replace(/\s+/g, "");
}

function ensureConsentDefaultState() {
  if (typeof window === "undefined") return;

  var defaultConsent = {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  };

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag("consent", "default", defaultConsent);
  } else {
    window.dataLayer.push(["consent", "default", defaultConsent]);
  }
}

function pushDataLayerEvent(eventName, parameters) {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];

  var payload = {
    event: eventName,
  };

  if (parameters && typeof parameters === "object") {
    Object.assign(payload, parameters);
  }

  window.dataLayer.push(payload);
}

function handleEmailClick(emailAddress, location) {
  pushDataLayerEvent("email_click", {
    email_address: emailAddress,
    link_location: location || "website",
  });
}

function handlePhoneClick(event, phoneNumber) {
  if (event && typeof event.preventDefault === "function") {
    event.preventDefault();
  }

  var normalizedPhoneNumber = normalizePhoneNumber(phoneNumber);
  if (!normalizedPhoneNumber) return;
  var phoneHref = `tel:${normalizedPhoneNumber}`;

  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "phone_click",
    phone_number: normalizedPhoneNumber,
  });

  window.setTimeout(function () {
    window.location.href = phoneHref;
  }, 120);
}

function applyConsentMode(choice) {
  if (typeof window === "undefined") return;

  var consentPayload = choice === "accepted" ? {
    ad_storage: "granted",
    ad_user_data: "granted",
    ad_personalization: "granted",
    analytics_storage: "granted",
    functionality_storage: "granted",
    security_storage: "granted",
    personalization_storage: "granted",
  } : {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
    personalization_storage: "denied",
  };

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", consentPayload);
  } else {
    window.dataLayer.push(["consent", "update", consentPayload]);
  }

  window.dataLayer.push({
    event: COOKIE_CONSENT_EVENT,
    cookie_consent: choice,
  });
}

function getStoredConsentChoice() {
  if (typeof window === "undefined") return null;
  try {
    var storage = window.localStorage;
    if (!storage) return null;
    var savedChoice = storage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    return savedChoice === "accepted" || savedChoice === "rejected" ? savedChoice : null;
  } catch (err) {
    return null;
  }
}

function setStoredConsentChoice(choice) {
  if (typeof window === "undefined") return false;
  try {
    var storage = window.localStorage;
    if (!storage) return false;
    storage.setItem(COOKIE_CONSENT_STORAGE_KEY, choice);
    return true;
  } catch (err) {
    return false;
  }
}

/* ── LOGO ── */
function Logo() {
  return (
    <img
      src="/logo.png"
      alt="Reno Rangers"
      loading="eager"
      decoding="async"
      style={{
        height: "55px",
        display: "block",
        width: "auto",
        margin: "0 !important",
      }}
    />
  );
}

/* ── MARQUEE ── */
function Marquee({ items, reverse }) {
  var doubled = items.concat(items).concat(items).concat(items);
  var animName = reverse ? "mR" : "mL";
  return (
    <div style={{ overflow: "hidden", background: C.red, padding: "13px 0", whiteSpace: "nowrap" }}>
      <div style={{ display: "inline-flex", animation: animName + " 28s linear infinite" }}>
        {doubled.map(function (text, i) {
          return (
            <span
              key={i}
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 15,
                color: C.white,
                letterSpacing: 3,
                padding: "0 20px",
              }}
            >
              {text} <span style={{ opacity: 0.4 }}>/</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* ── BUTTON ── */
function Btn({ label, onClick, outline, light }) {
  var _useState = useState(false);
  var hov = _useState[0];
  var setHov = _useState[1];

  var bg, fg, bdr;
  if (outline) {
    bg = "transparent";
    fg = hov ? C.red : (light ? C.white : C.black);
    bdr = light ? C.white : C.black;
  } else {
    bg = hov ? C.white : C.red;
    fg = hov ? C.black : C.white;
    bdr = hov ? C.white : C.red;
  }

  return (
    <button
      onClick={onClick}
      onMouseEnter={function () { setHov(true); }}
      onMouseLeave={function () { setHov(false); }}
      style={{
        background: bg,
        color: fg,
        border: "2px solid " + bdr,
        cursor: "pointer",
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 15,
        letterSpacing: 3,
        padding: "16px 36px",
        minWidth: 280,
        textAlign: "center",
        justifyContent: "center",
        transition: "all 0.2s",
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      {label} <span style={{ fontSize: 16 }}>{"\u2192"}</span>
    </button>
  );
}

/* ── SECTION TITLE ── */
function STitle({ label, title, light }) {
  return (
    <Reveal>
      <div style={{ marginBottom: 48 }}>
        <span
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: 13,
            letterSpacing: 4,
            color: C.red,
            display: "block",
            marginBottom: 10,
          }}
        >
          {label}
        </span>
        <h2
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(36px, 4.5vw, 68px)",
            color: light ? C.white : C.black,
            lineHeight: 0.93,
            letterSpacing: 1,
            margin: 0,
            whiteSpace: "pre-line",
          }}
        >
          {title}
        </h2>
        <div style={{ width: 50, height: 3, background: C.red, marginTop: 18 }} />
      </div>
    </Reveal>
  );
}

/* ── VIDEO EMBED ── */
function VideoEmbed({ light, label, title, desc }) {
  var textColor = light ? "rgba(255,255,255,0.72)" : C.gray;
  var headingColor = light ? C.white : C.black;
  var borderColor = light ? "rgba(255,255,255,0.15)" : C.ltGray;
  var tileBg = light ? "rgba(255,255,255,0.05)" : C.off;
  var tagColor = light ? "rgba(255,255,255,0.85)" : C.char;

  return (
    <div className="vg" style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 32, alignItems: "center" }}>
      <Reveal>
        <div>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 4, color: C.red, display: "block", marginBottom: 10 }}>
            {label || "VIDEO"}
          </span>
          <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(30px, 4vw, 46px)", color: headingColor, lineHeight: 0.95, margin: "0 0 14px" }}>
            {title || "Bekijk onze renovatie in 90 seconden"}
          </h3>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.7, color: textColor, margin: "0 0 18px", maxWidth: 520 }}>
            {desc || "Krijg een snelle indruk van hoe we werken: planning, afwerking en oplevering door het Reno Rangers team."}
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["Totaalrenovatie", "Badkamerrenovatie", "Binnenafwerking"].map(function (tag) {
              return (
                <span key={tag} style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: tagColor, padding: "8px 12px", border: "1px solid " + borderColor }}>
                  {tag}
                </span>
              );
            })}
          </div>
        </div>
      </Reveal>
      <Reveal delay={0.12}>
        <div
          style={{
            position: "relative",
            aspectRatio: "16/9",
            background: tileBg,
            border: "1px solid " + borderColor,
            overflow: "hidden",
            boxShadow: "0 18px 38px rgba(0,0,0,0.28)",
          }}
        >
          <iframe
            src={YT_VIDEO}
            title="Reno Rangers project video"
            style={{ width: "100%", height: "100%", border: "none" }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </Reveal>
    </div>
  );
}

/* ── NAV ── */
function Nav() {
  var location = useLocation();
  var _useState2 = useState(false);
  var scrolled = _useState2[0];
  var setScrolled = _useState2[1];
  var _useState3 = useState(false);
  var menuOpen = _useState3[0];
  var setMenuOpen = _useState3[1];

  useEffect(function () {
    var handler = function () { setScrolled(window.scrollY > 40); };
    window.addEventListener("scroll", handler);
    return function () { window.removeEventListener("scroll", handler); };
  }, []);

  var links = [
    { to: PAGE_PATHS.home, l: "HOME" },
    { to: PAGE_PATHS.diensten, l: "DIENSTEN" },
    { to: PAGE_PATHS.over, l: "OVER ONS" },
    { to: PAGE_PATHS.projecten, l: "PROJECTEN" },
    { to: PAGE_PATHS.blog, l: "BLOG" },
    { to: PAGE_PATHS.calculator, l: "CALCULATOR" },
    { to: PAGE_PATHS.contact, l: "CONTACT" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        background: scrolled ? "rgba(10,10,10,0.97)" : "rgba(10,10,10,0.88)",
        backdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        transition: "all 0.3s",
      }}
    >
      <div
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          padding: "0 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: 70,
        }}
      >
        <Link to={PAGE_PATHS.home} style={{ cursor: "pointer", display: "inline-block" }} onClick={function () { setMenuOpen(false); }}>
          <Logo light size={0.75} />
        </Link>

        <div className="dn" style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {links.map(function (link) {
            return (
              <NavLink
                key={link.to}
                to={link.to}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "8px 13px",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 14,
                  letterSpacing: 2,
                  color: normalizePathname(location.pathname) === normalizePathname(link.to) ? C.red : "rgba(255,255,255,0.6)",
                  transition: "color 0.2s",
                  textDecoration: "none",
                }}
              >
                {link.l}
              </NavLink>
            );
          })}
          <Link
            to={PAGE_PATHS.contact}
            style={{
              background: C.red,
              color: C.white,
              border: "none",
              cursor: "pointer",
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 14,
              letterSpacing: 2,
              padding: "10px 22px",
              marginLeft: 6,
              transition: "all 0.2s",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            GRATIS OFFERTE
          </Link>
        </div>

        <button
          className="mb"
          onClick={function () { setMenuOpen(!menuOpen); }}
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 8 }}
        >
          <div style={{ width: 26, display: "flex", flexDirection: "column", gap: 5 }}>
            <span style={{ height: 2, background: C.white, transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
            <span style={{ height: 2, background: C.white, opacity: menuOpen ? 0 : 1, transition: "all 0.3s" }} />
            <span style={{ height: 2, background: C.white, transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
          </div>
        </button>
      </div>

      {menuOpen && (
        <div style={{ background: C.black, padding: "14px 32px 20px", display: "flex", flexDirection: "column", gap: 10, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          {links.map(function (link) {
            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={function () { setMenuOpen(false); }}
                style={{
                  background: "none",
                  border: "none",
                  textAlign: "left",
                  cursor: "pointer",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 20,
                  letterSpacing: 3,
                  color: normalizePathname(location.pathname) === normalizePathname(link.to) ? C.red : C.white,
                  padding: "5px 0",
                  textDecoration: "none",
                }}
              >
                {link.l}
              </NavLink>
            );
          })}
        </div>
      )}
    </nav>
  );
}

/* ══════════════════════════════════
   HOME PAGE
   ══════════════════════════════════ */
function Home() {
  var go = useGoToPage();

  return (
    <div>
      {/* HERO */}
      <section style={{ minHeight: "100vh", background: C.black, position: "relative", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img src={IMG.hero} alt="Renovatie Antwerpen" loading="eager" fetchPriority="high" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 45%", opacity: 0.78, filter: "grayscale(1) saturate(0) brightness(0.92) contrast(1.08)" }} />
        </div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,10,10,0.8), rgba(10,10,10,0.42))" }} />
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "140px 32px 80px", position: "relative", zIndex: 2, width: "100%" }}>
          <div className="hg" style={{ display: "grid", gridTemplateColumns: "1fr", gap: 56, alignItems: "center" }}>
            <div>
              <Reveal>
                <div style={{ display: "inline-block", padding: "5px 14px", border: "1px solid " + C.red, fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 4, color: C.red, marginBottom: 24 }}>
                  RENOVATIEBEDRIJF ANTWERPEN
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(50px, 7vw, 96px)", color: C.white, lineHeight: 0.9, letterSpacing: 1, margin: "0 0 10px" }}>
                  UW RENOVATIE,<br />ONS <span style={{ color: C.red }}>VAKMANSCHAP</span>
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <div style={{ width: 70, height: 3, background: C.red, margin: "18px 0 24px" }} />
              </Reveal>

              <Reveal delay={0.18}>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, lineHeight: 1.75, color: "rgba(255,255,255,0.55)", maxWidth: 460, margin: "0 0 36px" }}>
                  {"Reno Rangers is renovatiebedrijf Antwerpen en aannemer renovatie Antwerpen in \u00e9\u00e9n: uw aanspreekpunt voor totaalrenovatie, badkamerrenovatie en binnenafwerking. Vaste prijs. Duidelijke planning. Correcte oplevering."}
                </p>
              </Reveal>

              <Reveal delay={0.25}>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <Btn label="GRATIS ADVIESGESPREK" onClick={function () { go("contact"); }} />
                  <Btn label="ONZE PROJECTEN" onClick={function () { go("projecten"); }} outline light />
                </div>
              </Reveal>

              <Reveal delay={0.4}>
                <div style={{ display: "flex", gap: 44, marginTop: 52 }}>
                  {[
                    { n: "200+", l: "Projecten" },
                    { n: "5.0", l: "Google Score" },
                    { n: "100%", l: "Vaste Prijs" },
                  ].map(function (stat) {
                    return (
                      <div key={stat.n}>
                        <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 38, color: C.white, lineHeight: 1 }}>{stat.n}</div>
                        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: 2, textTransform: "uppercase", marginTop: 3 }}>{stat.l}</div>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={["TOTAALRENOVATIE", "BADKAMERRENOVATIE", "BINNENAFWERKING", "SCHILDERWERKEN", "VLOEREN", "TEGELWERK", "GYPROC", "PLEISTERWERK"]} />

      {/* DIENSTEN */}
      <section style={{ padding: "110px 0", background: C.white }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <STitle label="WAT WIJ DOEN" title="ONZE DIENSTEN" />
          <div className="sg" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0 }}>
            {[
              { t: "BADKAMER-\nRENOVATIE", img: IMG.bathroom, d: "Complete badkamerrenovaties met duurzame materialen en waterdichte afwerking." },
              { t: "TOTAAL-\nRENOVATIE", img: IMG.kitchen, d: "Professionele renovatie van woningen en appartementen van A tot Z." },
              { t: "BINNEN-\nAFWERKING", img: IMG.livingroom, d: "Schilderwerken, pleisterwerken, gyproc, vloeren en tegelwerk." },
            ].map(function (service, i) {
              return (
                <Reveal key={i} delay={i * 0.1}>
                  <div
                    onClick={function () { go("diensten"); }}
                    style={{
                      position: "relative",
                      overflow: "hidden",
                      cursor: "pointer",
                      aspectRatio: "3/4",
                      background: C.black,
                      borderRight: i < 2 ? "1px solid rgba(255,255,255,0.08)" : "none",
                    }}
                  >
                    <img
                      src={service.img}
                      alt={service.t}
                      loading="lazy"
                      decoding="async"
                      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.3, transition: "all 0.5s" }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 30%, rgba(10,10,10,0.85) 100%)" }} />
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 32, zIndex: 2 }}>
                      <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(28px, 3vw, 44px)", color: C.white, lineHeight: 0.93, margin: "0 0 10px", whiteSpace: "pre-line" }}>
                        {service.t}
                      </h3>
                      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.6, color: "rgba(255,255,255,0.65)", margin: 0 }}>{service.d}</p>
                      <div style={{ width: 36, height: 2, background: C.red, marginTop: 14 }} />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.3}>
            <div style={{ textAlign: "center", marginTop: 44 }}>
              <Btn label="ALLE DIENSTEN" onClick={function () { go("diensten"); }} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* WAAROM */}
      <section style={{ padding: "110px 0", background: C.black }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <STitle label="WAAROM RENO RANGERS" title="RENOVEREN ZONDER STRESS" light />
          <div className="wg" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { n: "01", t: "EEN AANSPREEKPUNT", d: "Als vaste aannemer en renovatiebedrijf in Antwerpen regelen wij alles. Eén contactpersoon voor al uw werken." },
              { n: "02", t: "VASTE PRIJS", d: "Wat we afspreken, betaalt u. Geen verborgen kosten of verrassingen." },
              { n: "03", t: "DUIDELIJKE PLANNING", d: "Transparante communicatie en heldere tijdslijn van begin tot eind." },
              { n: "04", t: "VAKMANSCHAP", d: "Ervaren vakmensen die het goed doen vanaf de eerste keer." },
              { n: "05", t: "LOKAAL ANTWERPEN", d: "Uw buren kennen ons. Snel ter plaatse, altijd bereikbaar." },
              { n: "06", t: "5.0 GOOGLE REVIEWS", d: "Onze klanten bevelen ons aan. Bekijk de reviews." },
            ].map(function (reason, i) {
              return (
                <Reveal key={i} delay={i * 0.07}>
                  <div style={{ padding: "32px 24px", border: "1px solid rgba(255,255,255,0.07)", height: "100%" }}>
                    <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: C.red, lineHeight: 1 }}>{reason.n}</span>
                    <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 20, color: C.white, letterSpacing: 2, margin: "14px 0 8px" }}>{reason.t}</h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.6, color: "rgba(255,255,255,0.45)", margin: 0 }}>{reason.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WERKWIJZE */}
      <section style={{ padding: "110px 0", background: C.off }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <STitle label="HOE WIJ WERKEN" title={"5 STAPPEN NAAR EEN\nZORGELOZE RENOVATIE"} />
          <div className="stg" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 0 }}>
            {[
              { n: "01", t: "KENNISMAKING", d: "Gratis advies over uw plannen en budget." },
              { n: "02", t: "OPMETING", d: "Opmeting ter plaatse en duidelijke offerte." },
              { n: "03", t: "PLANNING", d: "Gedetailleerde planning en materiaalbestelling." },
              { n: "04", t: "UITVOERING", d: "Werken proper, veilig en met oog voor detail." },
              { n: "05", t: "OPLEVERING", d: "Pas als u 100% tevreden bent, ronden we af." },
            ].map(function (step, i) {
              return (
                <Reveal key={i} delay={i * 0.08}>
                  <div style={{ padding: "28px 20px", borderLeft: i > 0 ? "1px solid " + C.ltGray : "none", height: "100%" }}>
                    <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 50, color: C.red, lineHeight: 1, display: "block" }}>{step.n}</span>
                    <div style={{ width: 26, height: 2, background: C.black, margin: "14px 0" }} />
                    <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: 2, color: C.black, margin: "0 0 8px" }}>{step.t}</h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, lineHeight: 1.6, color: C.gray, margin: 0 }}>{step.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CALCULATOR CTA */}
      <section style={{ padding: "90px 0", background: C.off }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }} className="calc-cta-grid">
            <div>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 4, color: C.red, display: "block", marginBottom: 12 }}>GRATIS TOOL</span>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(32px,5vw,60px)", color: C.black, lineHeight: 0.92, margin: "0 0 16px" }}>
                WAT KOST UW<br /><span style={{ color: C.red }}>BADKAMERRENOVATIE?</span>
              </h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: C.gray, lineHeight: 1.7, margin: "0 0 28px" }}>
                Beantwoord 3 vragen over uw badkamer en ontvang meteen een realistische prijsschatting op maat — volledig gratis en zonder verplichtingen.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link to={PAGE_PATHS.calculator} style={{ background: C.red, color: C.white, fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: 3, padding: "15px 32px", textDecoration: "none", display: "inline-block" }}>
                  BEREKEN MIJN PRIJS →
                </Link>
                <Link to={PAGE_PATHS.contact} style={{ background: "transparent", color: C.black, fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: 3, padding: "15px 32px", textDecoration: "none", display: "inline-block", border: "1px solid " + C.ltGray }}>
                  GRATIS OFFERTE
                </Link>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { n: "01", title: "KIES UW BADKAMER", text: "Grootte en type afwerking — basis, volledig of luxe" },
                { n: "02", title: "SELECTEER UW EXTRAS", text: "Inloopdouche, mortex, vloerverwarming of maatwerk" },
                { n: "03", title: "ONTVANG UW SCHATTING", text: "Uw persoonlijke prijs na het invullen van uw gegevens" },
              ].map(function (s) {
                return (
                  <div key={s.n} style={{ background: C.white, padding: "16px 20px", display: "flex", alignItems: "flex-start", gap: 16, borderLeft: "3px solid " + C.red }}>
                    <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: C.red, lineHeight: 1, flexShrink: 0 }}>{s.n}</span>
                    <div>
                      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, letterSpacing: 2, color: C.black, marginBottom: 3 }}>{s.title}</div>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.gray, lineHeight: 1.5 }}>{s.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO */}
      <section style={{ padding: "110px 0", background: C.black }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <STitle label="IN DE PRAKTIJK" title="VIDEO: RENO RANGERS IN ACTIE" light />
          <VideoEmbed
            light
            title="Bekijk een recente totaalrenovatie"
            desc="Bekijk hoe we een appartement in Antwerpen aanpakken: van opmeting tot afgewerkte badkamer en keuken."
          />
        </div>
      </section>

      {/* REVIEWS */}
      <section style={{ padding: "110px 0", background: C.white }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <STitle label="REVIEWS" title="WAT ONZE KLANTEN ZEGGEN" />
          <div className="rg" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { n: "Maja Buyle", t: "Totale renovatie van een appartement. Zeer goede opvolging, veel overleg, bereid om mee te denken en oplossingen voor te stellen. Heel tevreden!" },
              { n: "Eva Putteman", t: "Zeer tevreden met onze badkamerrenovatie. Snelle service en correcte prijs. Bij vragen konden we steeds iemand bereiken." },
              { n: "Dennis V.", t: "Goed en kwalitatief werk voor democratische prijzen! Renovatie van slaapkamers en badkamer. Snel, flexibel en correct." },
              { n: "Frederik De Boeck", t: "Zeer correcte aannemer, gemotiveerd en vriendelijk. Werkt heel netjes en tot in detail afgewerkt." },
              { n: "Bart Pelczarski", t: "Professioneel, stipt en perfect afgewerkt. Absolute aanrader voor renovatie- of bouwwerken." },
              { n: "Mohamed El Mahsini", t: "Top bedrijf, komt afspraken na, werkt steeds professioneel en ruimt alle rommel op na oplevering." },
            ].map(function (review, i) {
              return (
                <Reveal key={i} delay={i * 0.06}>
                  <div style={{ padding: "28px 24px", border: "1px solid " + C.ltGray, height: "100%", display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                      {[1, 2, 3, 4, 5].map(function (star) {
                        return <span key={star} style={{ color: C.red, fontSize: 14 }}>{"\u2605"}</span>;
                      })}
                    </div>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.7, color: C.char, fontStyle: "italic", margin: "0 0 18px", flex: 1 }}>
                      {'"' + review.t + '"'}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 36, height: 36, background: C.black, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, color: C.white }}>
                        {review.n.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 700, color: C.black }}>{review.n}</div>
                        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: C.gray, letterSpacing: 1 }}>GOOGLE REVIEW</div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "90px 0", background: C.red, textAlign: "center" }}>
        <div style={{ maxWidth: 750, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(38px, 5vw, 60px)", color: C.white, lineHeight: 0.93, margin: "0 0 18px" }}>
              KLAAR OM TE STARTEN?
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.8)", margin: "0 0 32px", lineHeight: 1.7 }}>
              Vraag een gratis en vrijblijvend adviesgesprek aan.
            </p>
            <button
              onClick={function () { go("contact"); }}
              style={{ background: C.white, color: C.black, border: "none", cursor: "pointer", fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: 3, padding: "16px 44px", transition: "all 0.2s" }}
            >
              {"NEEM CONTACT OP \u2192"}
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function BadkamerLandingStaticPage() {
  return (
    <iframe
      title="Badkamerrenovatie Antwerpen"
      src="/badkamerrenovatie-antwerpen.html"
      style={{
        width: "100%",
        minHeight: "100svh",
        height: "100svh",
        border: "none",
        display: "block",
        background: C.white,
      }}
    />
  );
}

/* ══════════════════════════════════
   DIENSTEN PAGE
   ══════════════════════════════════ */
function Diensten() {
  var go = useGoToPage();

  var services = [
    {
      t: "BADKAMERRENOVATIE",
      img: IMG.toiletantwerpen,
      img2: IMG.toiletmerksem,
      intro: "Een badkamerrenovatie is een van de meest waardevolle investeringen in uw woning. Bij Reno Rangers zorgen wij voor een complete badkamerrenovatie in Antwerpen.",
      items: ["Volledige afbraak en afvoer", "Waterdichte membraan en isolatie", "Sanitaire installaties", "Tegelwerken vloer en muur", "Meubelen en verlichting", "Ventilatie en afwerking"],
      seo: (
        <>
          Bent u op zoek naar een betrouwbare aannemer voor uw badkamerrenovatie in Antwerpen? Reno Rangers realiseert moderne, functionele badkamers die jarenlang meegaan. Wij werken uitsluitend met duurzame materialen en bieden waterdichte afwerking met garantie.{" "}
          <Link to="/badkamerrenovatie-antwerpen" style={{ color: "inherit", textDecoration: "underline" }}>Bekijk onze badkamerrenovatie Antwerpen pagina</Link> voor meer details en voorbeelden.
        </>
      ),
    },
    {
      t: "TOTAALRENOVATIE",
      img: IMG.livingroom,
      img2: IMG.kitchen,
      intro: "Een totaalrenovatie vraagt om coordinatie, vakmanschap en een duidelijk plan. Reno Rangers is uw totaalrenovatie aannemer in Antwerpen, voor een woning, appartement of investeringspand.",
      items: ["Ontwerp en planning", "Afbraak en structurele werken", "Elektriciteit en loodgieterij", "Ramen en deuren", "Vloeren, muren en plafonds", "Keuken- en badkamerinrichting"],
      seo: (
        <>
          Als renovatie aannemer in Antwerpen begrijpen wij dat een totaalrenovatie een grote stap is — voor uw eigen woning, een appartement, of een pand dat u wilt verhuren of verkopen. Daarom bieden wij een zorgeloos traject met een vast aanspreekpunt, een gedetailleerde offerte zonder verborgen kosten, en een duidelijke planning. Twijfelt u nog over de juiste aanpak?{" "}
          <Link to="/blog/hoe-juiste-renovatie-aannemer-kiezen" style={{ color: "inherit", textDecoration: "underline" }}>Lees hoe u de juiste aannemer kiest</Link>{" "}
          of bekijk ons{" "}
          <Link to="/blog/totaalrenovatie-alles-wat-u-moet-weten" style={{ color: "inherit", textDecoration: "underline" }}>stappenplan voor een totaalrenovatie</Link>. Benieuwd hoe dat er in de praktijk uitziet?{" "}
          <Link to="/projecten/keukenrenovatie-antwerpen" style={{ color: "inherit", textDecoration: "underline" }}>Bekijk onze keukenrenovatie in Antwerpen</Link>.
        </>
      ),
      seo2: "Renoveert u uw eigen woning in Antwerpen, een appartement dat u wilt verhuren, of een investeringspand dat u wilt doorverkopen? Voor elk projecttype werken wij op dezelfde manier: één duidelijke offerte, een vaste prijs en één aanspreekpunt dat de volledige planning bewaakt. Voor een renovatie voor verhuur kiezen wij samen met u voor duurzame, onderhoudsvriendelijke materialen en een praktische indeling die aantrekkelijk blijft voor toekomstige bewoners. Bij een totaalrenovatie van een appartement in Antwerpen houden wij rekening met de praktische kant van een meergezinswoning, zoals toegang tot het gebouw en de timing van leveringen.",
    },
    {
      t: "BINNENAFWERKING",
      img: IMG.shower,
      img2: IMG.livingroom,
      intro: "De binnenafwerking bepaalt hoe uw woning aanvoelt. Reno Rangers verzorgt hoogwaardige binnenafwerking in Antwerpen.",
      items: ["Schilderwerken interieur", "Pleisterwerken en gyproc", "Vloeren en tegelwerk", "Plafondafwerking", "Decoratieve technieken", "Houtwerk en schrijnwerkerij"],
      seo: (
        <>
          Wilt u uw interieur strak, modern en professioneel afgewerkt hebben? Onze binnenafwerking dienst in Antwerpen omvat alles: van gladde muren en geschilderde plafonds tot perfect gelegde vloeren en tegels.{" "}
          <Link to="/projecten/living-binnenafwerking-antwerpen" style={{ color: "inherit", textDecoration: "underline" }}>Bekijk een voorbeeld van onze binnenafwerking in Antwerpen</Link>.{" "}
          Bent u architect of interieurarchitect en op zoek naar een partner die de afwerking nauwkeurig volgens tekening uitvoert? Ontdek hoe wij samenwerken als{" "}
          <Link to={PAGE_PATHS.architecten} style={{ color: "inherit", textDecoration: "underline" }}>uitvoeringspartner voor architecten en interieurarchitecten</Link>.
        </>
      ),
    },
  ];

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.black, padding: "76px 0 56px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>ONZE DIENSTEN</span>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(46px, 6vw, 84px)", color: C.white, lineHeight: 0.9, margin: "10px 0 18px" }}>
              TOTAALRENOVATIE <span style={{ color: C.red }}>ANTWERPEN</span>
            </h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.55)", maxWidth: 520, lineHeight: 1.7 }}>
              Van badkamerrenovatie tot totaalrenovatie — alle renovatiediensten onder een dak bij Reno Rangers, uw <Link to="/" style={{ color: "inherit", textDecoration: "underline" }}>renovatiebedrijf en aannemer in Antwerpen</Link>.
            </p>
          </Reveal>
        </div>
      </div>
      <Marquee items={["BADKAMERRENOVATIE", "TOTAALRENOVATIE", "BINNENAFWERKING", "SCHILDERWERKEN", "VLOEREN", "TEGELWERK"]} />

      {services.map(function (s, idx) {
        return (
          <div key={idx} style={{ padding: "90px 0", background: idx % 2 === 0 ? C.white : C.off }}>
            <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
              <div className="svg2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
                <Reveal style={{ order: idx % 2 === 0 ? 0 : 1 }}>
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>{"0" + (idx + 1)}</span>
                  <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(34px, 4vw, 56px)", color: C.black, lineHeight: 0.93, margin: "6px 0 18px" }}>{s.t}</h2>
                  <div style={{ width: 44, height: 3, background: C.red, marginBottom: 20 }} />
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: C.gray, margin: "0 0 20px" }}>{s.intro}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 20px", marginBottom: 24 }}>
                    {s.items.map(function (item) {
                      return (
                        <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0" }}>
                          <div style={{ width: 7, height: 7, background: C.red, flexShrink: 0 }} />
                          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.char }}>{item}</span>
                        </div>
                      );
                    })}
                  </div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.75, color: C.gray, margin: "0 0 28px" }}>{s.seo}</p>
                  {s.seo2 && <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.75, color: C.gray, margin: "-8px 0 28px" }}>{s.seo2}</p>}
                  <Btn label="GRATIS OFFERTE" onClick={function () { go("contact"); }} />
                </Reveal>
                <Reveal delay={0.12} style={{ order: idx % 2 === 0 ? 1 : 0 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <div style={{ overflow: "hidden", aspectRatio: "3/4", background: C.dark }}>
                      <img src={s.img} alt={s.t} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div style={{ overflow: "hidden", aspectRatio: "3/4", background: C.dark, marginTop: 36 }}>
                      <img src={s.img2} alt={s.t} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

/* ══════════════════════════════════
   AANNEMER VOOR ARCHITECTEN PAGE (B2B)
   ══════════════════════════════════ */
function ArchitectenPartner() {
  var go = useGoToPage();

  var werkwijze = [
    { n: "01", t: "TEKENINGEN & LASTENBOEK", d: "Wij werken de uitvoering uit op basis van de plannen en specificaties die u als architect of interieurarchitect aanlevert." },
    { n: "02", t: "PLANNING & FASERING", d: "Een duidelijke planning, afgestemd op uw projecttijdlijn en de verwachtingen van de eindklant." },
    { n: "03", t: "ÉÉN AANSPREEKPUNT", d: "Eén vast contactpersoon coördineert de uitvoering op de werf en stemt rechtstreeks met u af." },
    { n: "04", t: "COMMUNICATIE", d: "Proactieve updates bij voortgang, wijzigingen of aandachtspunten tijdens de werken." },
    { n: "05", t: "OPLEVERING", d: "Nette oplevering volgens de afgesproken tekeningen en specificaties, met gezamenlijk nazicht." },
  ];

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.black, padding: "76px 0 56px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>VOOR ARCHITECTEN &amp; INTERIEURARCHITECTEN</span>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(38px, 5vw, 70px)", color: C.white, lineHeight: 0.97, margin: "10px 0 18px" }}>
              UITVOERINGSPARTNER VOOR <span style={{ color: C.red }}>ARCHITECTEN &amp; INTERIEURARCHITECTEN</span> IN ANTWERPEN
            </h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.55)", maxWidth: 620, lineHeight: 1.7 }}>
              Reno Rangers werkt als uitvoerende aannemer samen met architecten en interieurarchitecten in Antwerpen en omgeving (±25 km), op basis van uw tekeningen en specificaties.
            </p>
          </Reveal>
        </div>
      </div>
      <Marquee items={["TOTAALRENOVATIE", "BADKAMERRENOVATIE", "BINNENAFWERKING", "UITVOERING OP MAAT", "COÖRDINATIE", "OPLEVERING"]} />

      <div style={{ padding: "90px 0", background: C.white }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <div className="svg2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
            <Reveal>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>SAMENWERKING</span>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(30px, 3.6vw, 48px)", color: C.black, lineHeight: 0.95, margin: "6px 0 18px" }}>
                UITVOERING VOLGENS UW PLANNEN
              </h2>
              <div style={{ width: 44, height: 3, background: C.red, marginBottom: 20 }} />
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: C.gray, margin: "0 0 16px" }}>
                Als architect of interieurarchitect bepaalt u het ontwerp; Reno Rangers zorgt voor de uitvoering op de werf. Wij werken op basis van de tekeningen, materialenlijst en specificaties die u aanlevert, en stemmen praktische uitvoeringsvragen rechtstreeks met u af.
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: C.gray, margin: 0 }}>
                Dit geldt voor totaalrenovaties, badkamerrenovaties en binnenafwerking van woningen en appartementen in Antwerpen en omgeving, in opdracht van uw klant.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <div style={{ overflow: "hidden", aspectRatio: "4/5", background: C.dark }}>
                <img src={IMG.livingroom} alt="Uitvoering van een renovatieproject volgens plannen van een architect" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div style={{ padding: "90px 0", background: C.off }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <STitle label="HOE WIJ SAMENWERKEN" title={"VAN TEKENING TOT\nOPLEVERING"} />
          <div className="stg" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 0 }}>
            {werkwijze.map(function (step, i) {
              return (
                <Reveal key={step.n} delay={i * 0.08}>
                  <div style={{ padding: "28px 20px", borderLeft: i > 0 ? "1px solid " + C.ltGray : "none", height: "100%" }}>
                    <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 44, color: C.red, lineHeight: 1, display: "block" }}>{step.n}</span>
                    <div style={{ width: 26, height: 2, background: C.black, margin: "14px 0" }} />
                    <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: 1.5, color: C.black, margin: "0 0 8px" }}>{step.t}</h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, lineHeight: 1.6, color: C.gray, margin: 0 }}>{step.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ padding: "90px 0", background: C.white }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 32px" }}>
          <STitle label="WAT U VAN ONS MAG VERWACHTEN" title={"DUIDELIJKE AFSPRAKEN,\nGEEN VERRASSINGEN"} />
          <Reveal delay={0.1}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 28px" }}>
              {[
                "Uitvoering volgens de aangeleverde tekeningen en specificaties",
                "Eén vast aanspreekpunt voor coördinatie op de werf",
                "Transparante planning en tijdige communicatie bij wijzigingen",
                "Gedetailleerde offerte zonder verborgen kosten",
                "Werkgebied Antwerpen en omgeving (±25 km)",
                "Oplevering met gezamenlijk nazicht",
              ].map(function (item) {
                return (
                  <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "6px 0" }}>
                    <div style={{ width: 7, height: 7, background: C.red, flexShrink: 0, marginTop: 7 }} />
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.char, lineHeight: 1.6 }}>{item}</span>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>

      {/* CTA */}
      <section style={{ padding: "90px 0", background: C.red, textAlign: "center" }}>
        <div style={{ maxWidth: 750, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(34px, 4.6vw, 56px)", color: C.white, lineHeight: 0.95, margin: "0 0 18px" }}>
              EEN PROJECT BESPREKEN?
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.8)", margin: "0 0 32px", lineHeight: 1.7 }}>
              Neem contact op om uw tekeningen en planning vrijblijvend te bespreken.
            </p>
            <Btn label="NEEM CONTACT OP" onClick={function () { go("contact"); }} />
          </Reveal>
        </div>
      </section>
    </section>
  );
}

/* ══════════════════════════════════
   PARTNERS PAGE
   ══════════════════════════════════ */
function Partners() {
  var go = useGoToPage();

  var isprotechDiensten = [
    { n: "01", t: "GEVELS & DAKEN", d: "Professionele isolatie en afwerking van gevels en daken voor een energiezuinige en duurzame woning." },
    { n: "02", t: "RAMEN & DEUREN", d: "Plaatsing van hoogkwalitatieve ramen en deuren met optimale thermische en akoestische prestaties." },
    { n: "03", t: "ASBESTVERWIJDERING", d: "Veilige en gecertificeerde verwijdering van asbesthoudende materialen conform de Belgische wetgeving." },
  ];

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.black, padding: "76px 0 56px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>SAMENWERKING & NETWERK</span>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(38px, 5vw, 70px)", color: C.white, lineHeight: 0.97, margin: "10px 0 18px" }}>
              ONZE <span style={{ color: C.red }}>PARTNERS</span>
            </h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.55)", maxWidth: 620, lineHeight: 1.7 }}>
              Reno Rangers werkt samen met betrouwbare vakpartners voor een totale aanpak van uw renovatieproject. Zo bieden wij u een completer aanbod met de beste specialisten.
            </p>
          </Reveal>
        </div>
      </div>
      <Marquee items={["ISOPROTECH", "GEVELS & DAKEN", "RAMEN & DEUREN", "ASBESTVERWIJDERING", "ISOPROMAT", "MATERIAALPARTNER"]} />

      <div style={{ padding: "90px 0", background: C.white }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>UITVOERINGSPARTNER</span>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(30px, 3.6vw, 56px)", color: C.black, lineHeight: 0.95, margin: "6px 0 10px" }}>
              ISOPROTECH
            </h2>
            <div style={{ width: 44, height: 3, background: C.red, marginBottom: 20 }} />
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: C.gray, maxWidth: 680, margin: "0 0 16px" }}>
              Isoprotech is onze partner voor gevels, daken, ramen, deuren en asbestverwijdering. Met hun technische expertise en gecertificeerde aanpak zorgen zij voor een energiezuinige en veilige woning, naadloos geïntegreerd in uw renovatieproject.
            </p>
            <a href="https://www.isoprotech.be" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, letterSpacing: 2, color: C.red, textDecoration: "none", borderBottom: "1px solid " + C.red, paddingBottom: 2 }}>
              BEZOEK ISOPROTECH.BE →
            </a>
          </Reveal>
          <div className="stg" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, marginTop: 56 }}>
            {isprotechDiensten.map(function (step, i) {
              return (
                <Reveal key={step.n} delay={i * 0.08}>
                  <div style={{ padding: "28px 20px", borderLeft: i > 0 ? "1px solid " + C.ltGray : "none", height: "100%" }}>
                    <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 44, color: C.red, lineHeight: 1, display: "block" }}>{step.n}</span>
                    <div style={{ width: 26, height: 2, background: C.black, margin: "14px 0" }} />
                    <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: 1.5, color: C.black, margin: "0 0 8px" }}>{step.t}</h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, lineHeight: 1.6, color: C.gray, margin: 0 }}>{step.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ padding: "90px 0", background: C.off }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <div className="svg2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
            <Reveal>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>MATERIAALPARTNER</span>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(30px, 3.6vw, 56px)", color: C.black, lineHeight: 0.95, margin: "6px 0 10px" }}>
                ISOPROMAT
              </h2>
              <div style={{ width: 44, height: 3, background: C.red, marginBottom: 20 }} />
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: C.char, margin: "0 0 16px" }}>
                Isopromat.be is onze vaste materiaalpartner. Zij leveren hoogwaardige bouwmaterialen en afwerkingsproducten die wij gebruiken in uw renovatieproject. Dankzij deze samenwerking garanderen wij kwaliteitsvolle materialen en een vlotte aanlevering op de werf.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 28px", margin: "0 0 24px" }}>
                {["Bouwmaterialen", "Afwerkingsproducten", "Isolatiematerialen", "Snelle levering", "Kwaliteitsgarantie", "Professioneel advies"].map(function (item) {
                  return (
                    <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 8, padding: "4px 0" }}>
                      <div style={{ width: 7, height: 7, background: C.red, flexShrink: 0, marginTop: 6 }} />
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.char, lineHeight: 1.6 }}>{item}</span>
                    </div>
                  );
                })}
              </div>
              <a href="https://www.isopromat.be" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, letterSpacing: 2, color: C.red, textDecoration: "none", borderBottom: "1px solid " + C.red, paddingBottom: 2 }}>
                BEZOEK ISOPROMAT.BE →
              </a>
            </Reveal>
            <Reveal delay={0.12}>
              <div style={{ overflow: "hidden", aspectRatio: "4/5", background: C.dark }}>
                <img src={IMG.bath1} alt="Kwaliteitsvolle bouwmaterialen van Isopromat voor uw renovatieproject" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <section style={{ padding: "90px 0", background: C.red, textAlign: "center" }}>
        <div style={{ maxWidth: 750, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(34px, 4.6vw, 56px)", color: C.white, lineHeight: 0.95, margin: "0 0 18px" }}>
              UW RENOVATIEPROJECT BESPREKEN?
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.8)", margin: "0 0 32px", lineHeight: 1.7 }}>
              Neem contact op en wij bespreken welke partners en diensten het best passen bij uw project.
            </p>
            <Btn label="NEEM CONTACT OP" onClick={function () { go("contact"); }} />
          </Reveal>
        </div>
      </section>
    </section>
  );
}

/* ══════════════════════════════════
   PRIVACY POLICY PAGE
   ══════════════════════════════════ */
function Privacy() {
  var blocks = [
    {
      t: "1. Bedrijfsgegevens",
      items: [
        "Reno Rangers BV",
        "Bergensesteenweg 24/8, 1600 Sint-Pieters-Leeuw, België",
        "BTW BE 0793.260.159",
        "info@renorangers.be",
      ],
    },
    {
      t: "2. Welke gegevens wij verzamelen",
      items: [
        "Naam en voornaam",
        "Telefoonnummer",
        "E-mailadres",
        "Adres voor werfbezoek/offerte",
        "Korte projectbeschrijving en voorkeuren",
        "Technische gegevens: IP-adres, browserinfo, cookies/analytics",
      ],
    },
    {
      t: "3. Waarom wij deze gegevens verzamelen",
      items: [
        "Offertes opstellen en afspraken inplannen",
        "Contact over lopende of geplande werken",
        "Onze dienstverlening en website verbeteren",
        "Marketing/advertenties (bijv. Meta Ads, Google Ads) na toestemming",
        "Wettelijke verplichtingen (boekhouding, facturatie)",
      ],
    },
    {
      t: "4. Rechtsgrond voor verwerking",
      items: [
        "Toestemming (formulier, inschrijving)",
        "Uitvoering van (pre)contractuele afspraken",
        "Wettelijke verplichting",
        "Gerechtvaardigd belang (kwaliteit en beveiliging)",
      ],
    },
    {
      t: "5. Delen van gegevens met derden",
      items: [
        "IT- en hostingdiensten (website, e-mail)",
        "Analyse- en advertentietools (bijv. Google Analytics, Meta Ads) voor statistiek en leadgeneratie",
        "Boekhoud- en administratieve partners voor wettelijke verplichtingen",
        "Geen verkoop van persoonsgegevens",
      ],
    },
    {
      t: "6. Bewaartermijn van gegevens",
      items: [
        "Offerte- en projectgegevens: zolang nodig voor de samenwerking en wettelijke termijnen",
        "Marketinggegevens: tot je toestemming intrekt of wij opschonen",
        "Technische/cookiegegevens: volgens termijnen van onze analytics/cookie-tools",
      ],
    },
    {
      t: "7. Rechten van de gebruiker",
      items: [
        "Inzage, correctie, verwijdering",
        "Beperking of bezwaar tegen verwerking",
        "Intrekken van toestemming",
        "Overdraagbaarheid waar technisch haalbaar",
        "Vraag dit via info@renorangers.be; we reageren binnen GDPR-termijnen",
      ],
    },
    {
      t: "8. Beveiliging van gegevens",
      items: [
        "HTTPS-verbindingen",
        "Beperkte toegang voor medewerkers en verwerkers",
        "Passende technische en organisatorische maatregelen tegen verlies, misbruik of ongeoorloofde toegang",
      ],
    },
    {
      t: "9. Contactinformatie",
      items: [
        "Vragen of verzoeken? Mail naar info@renorangers.be",
      ],
    },
  ];

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.black, padding: "76px 0 56px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>PRIVACY</span>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(46px, 6vw, 84px)", color: C.white, lineHeight: 0.9, margin: "10px 0" }}>
              PRIVACYBELEID
            </h1>
          </Reveal>
        </div>
      </div>
      <div style={{ padding: "72px 0", background: C.white }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 32px", display: "flex", flexDirection: "column", gap: 18 }}>
          {blocks.map(function (b, i) {
            return (
              <Reveal key={i} delay={i * 0.03}>
                <div style={{ border: "1px solid " + C.ltGray, padding: "18px 20px", background: C.off }}>
                  <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: C.black, letterSpacing: 1, margin: "0 0 10px" }}>{b.t}</h3>
                  <ul style={{ margin: 0, paddingLeft: 18, fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.65, color: C.char }}>
                    {b.items.map(function (it) {
                      return <li key={it} style={{ marginBottom: 6 }}>{it}</li>;
                    })}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════
   OVER ONS PAGE
   ══════════════════════════════════ */
function Over() {
  var go = useGoToPage();
  var areas = ["Antwerpen (alle districten)", "Borgerhout", "Mortsel", "Hove", "Edegem", "Borsbeek", "Boechout", "Kontich", "Lint", "Aartselaar", "Wommelgem", "Wijnegem", "Schoten", "Deurne", "Wilrijk", "Hoboken", "Kapellen", "Brasschaat", "Ekeren"];

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.black, padding: "76px 0 56px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>OVER ONS</span>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(46px, 6vw, 84px)", color: C.white, lineHeight: 0.9, margin: "10px 0" }}>
              WIE ZIJN <span style={{ color: C.red }}>WIJ?</span>
            </h1>
          </Reveal>
        </div>
      </div>
      <Marquee items={["BETROUWBAAR", "PROFESSIONEEL", "TRANSPARANT", "LOKAAL", "VAKMANSCHAP", "KWALITEIT"]} reverse />
      <div style={{ padding: "90px 0", background: C.white }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <div className="svg2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
            <Reveal>
              <div style={{ overflow: "hidden", aspectRatio: "4/5", background: C.dark }}>
                <img src={IMG.team2} alt="Reno Rangers Team" loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(34px, 4vw, 52px)", color: C.black, lineHeight: 0.93, margin: "0 0 18px" }}>
                EEN RENOVATIEBEDRIJF DAT KLANTEN <span style={{ color: C.red }}>VERTROUWEN</span>
              </h2>
              <div style={{ width: 44, height: 3, background: C.red, marginBottom: 20 }} />
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: C.gray, margin: "0 0 16px" }}>
                We begrijpen hoe stressvol een renovatie kan zijn: van het kiezen van de juiste aannemer tot beslissingen over materialen, planning en budget. Als <Link to="/" style={{ color: "inherit", textDecoration: "underline" }}>renovatiebedrijf</Link> in Antwerpen nemen wij alles uit handen.
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: C.gray, margin: "0 0 16px" }}>
                Of u nu een huiseigenaar bent die zijn eerste woning verbouwt, een gezin dat meer comfort zoekt, of een investeerder die efficiëntie verwacht — wij zorgen voor een zorgeloze aanpak van A tot Z.
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: C.gray, margin: "0 0 16px" }}>
                Wat ons onderscheidt? We doen het goed vanaf de eerste keer. Geen fouten, geen herstellingen, geen verrassingen.
              </p>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: C.gray, margin: "0 0 28px" }}>
                Bent u architect of interieurarchitect? Bekijk hoe wij als{" "}
                <Link to={PAGE_PATHS.architecten} style={{ color: "inherit", textDecoration: "underline" }}>uitvoeringspartner voor architecten en interieurarchitecten</Link>{" "}
                samenwerken op basis van uw tekeningen en planning.
              </p>
              <Btn label="NEEM CONTACT OP" onClick={function () { go("contact"); }} />
            </Reveal>
          </div>
        </div>
      </div>
      <div style={{ padding: "72px 0", background: C.black }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <STitle label="WERKGEBIED" title="ACTIEF IN HEEL ANTWERPEN" light />
          <Reveal delay={0.15}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {areas.map(function (area) {
                return (
                  <span key={area} style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.white, padding: "9px 18px", border: "1px solid rgba(255,255,255,0.12)" }}>
                    {area}
                  </span>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════
   PROJECTEN PAGE
   ══════════════════════════════════ */
function Projecten() {
  var go = useGoToPage();
  var beforeAfterProjects = [
    {
      t: "WC RENOVATIE",
      loc: "Antwerpen",
      slug: "badkamerrenovatie-antwerpen",
      before: "/toiletantwerpenvoor.webp",
      after: "/toiletantwerpen.webp",
      d: "WC renovatie met nieuwe tegels, toilet, fonteintje en waterdichte afwerking.",
    },
    {
      t: "MORTEX BADKAMER",
      loc: "Merksem",
      slug: "mortex-badkamer-merksem",
      before: "/badkammer_mortex_merksem_voor.jpg",
      after: "/projects/project-mortex-after-1.webp",
      d: "Transformatie van een verouderde badkamer naar een donkere mortex designbadkamer met zwarte accenten.",
    },
    {
      t: "MORTEX BADKAMER",
      loc: "Antwerpen",
      slug: "mortex-badkamer-antwerpen",
      before: null,
      after: "/projects/project-mortex-detail-2.jpg",
      d: "Lichte beige mortex badkamer met vrijstaand bad, organische spiegel en zwart sanitair.",
    },
    {
      t: "VOLLEDIGE BADKAMER",
      loc: "Antwerpen",
      slug: "volledige-badkamer-antwerpen",
      before: "/badkamerantwerpenzwartvoor.webp",
      after: "/badkamerantwerpenzwart.webp",
      d: "Totaalrenovatie met nieuwe douchezone, tegelwerk en maatwerk.",
    },
    {
      t: "MORTEX BADKAMER",
      loc: "Bornem",
      slug: "mortex-badkamer-bornem",
      before: "/projects/project-mortex-bornem-before-2.webp",
      after: "/projects/project-mortex-bornem-after-2.webp",
      d: "Volledige transformatie van een zolderbadkamer naar een warme beige mortex badkamer met eiken meubel en inloopdouche.",
    },
    {
      t: "MORTEX TOILET",
      loc: "Bornem",
      slug: "mortex-toilet-bornem",
      before: "/projects/project-mortex-toilet-bornem-before-1.webp",
      after: "/projects/project-mortex-toilet-bornem-after-1.webp",
      d: "Verouderde betegelde toiletruimte getransformeerd naar beige mortex met mat zwart sanitair en eiken meubel.",
    },
    {
      t: "BADKAMERRENOVATIE",
      loc: "Londerzeel",
      slug: "badkamerrenovatie-londerzeel",
      before: "/badkamer_londerzeel_voor1.jpg",
      after: "/badkamer_londerzeel_na.jpg",
      d: "Verouderde badkamer volledig vernieuwd naar een lichte, moderne ruimte.",
    },
  ];

  var resultProjects = [
    {
      t: "MORTEX BADKAMER",
      loc: "Merksem",
      slug: "mortex-badkamer-merksem",
      c: "Mortex renovatie",
      photos: [
        "/projects/project-mortex-after-1.webp",
        "/projects/project-mortex-detail-7.jpg",
        "/projects/project-mortex-detail-8.jpg",
        "/projects/project-mortex-detail-5.jpg",
        "/projects/project-mortex-detail-6.jpg",
        "/toiletmerksem.jpg",
      ],
    },
    {
      t: "MORTEX BADKAMER",
      loc: "Antwerpen",
      slug: "mortex-badkamer-antwerpen",
      c: "Mortex renovatie",
      photos: [
        "/projects/project-mortex-detail-2.jpg",
        "/projects/project-mortex-detail-1.jpg",
        "/projects/project-mortex-detail-3.jpg",
        "/projects/project-mortex-detail-4.jpg",
      ],
    },
    {
      t: "BADKAMER MET PAARS MEUBEL",
      loc: "Merksem",
      slug: "badkamer-paars-meubel-merksem",
      c: "Complete renovatie",
      photos: [
        "/projects/project-bathroom-purple-1.webp",
        "/projects/project-bathroom-purple-2.webp",
      ],
    },
    {
      t: "KEUKENRENOVATIE",
      loc: "Antwerpen",
      slug: "keukenrenovatie-antwerpen",
      c: "Complete renovatie",
      photos: [
        "/projects/project-kitchen-3.webp",
        "/projects/project-kitchen-1.webp",
        "/projects/project-kitchen-2.webp",
      ],
    },
    {
      t: "MORTEX BADKAMER",
      loc: "Bornem",
      slug: "mortex-badkamer-bornem",
      c: "Mortex renovatie",
      photos: [
        "/projects/project-mortex-bornem-after-1.webp",
        "/projects/project-mortex-bornem-after-2.webp",
        "/projects/project-mortex-bornem-vanity-detail.webp",
        "/projects/project-mortex-bornem-shower-detail.webp",
        "/projects/project-mortex-bornem-shower-close.webp",
      ],
    },
    {
      t: "MORTEX TOILET",
      loc: "Bornem",
      slug: "mortex-toilet-bornem",
      c: "Mortex renovatie",
      photos: [
        "/projects/project-mortex-toilet-bornem-after-1.webp",
        "/projects/project-mortex-toilet-bornem-before-1.webp",
      ],
    },
    {
      t: "LIVING & BINNENAFWERKING",
      loc: "Antwerpen",
      slug: "living-binnenafwerking-antwerpen",
      c: "Complete renovatie",
      photos: [
        "/projects/project-living-1.webp",
        "/projects/project-living-2.webp",
      ],
    },
  ];

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.black, padding: "76px 0 56px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>PORTFOLIO</span>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(46px, 6vw, 84px)", color: C.white, lineHeight: 0.9, margin: "10px 0 18px" }}>
              ONZE <span style={{ color: C.red }}>PROJECTEN</span>
            </h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.55)", maxWidth: 520, lineHeight: 1.7 }}>
              Bekijk hieronder recente renovatieprojecten van Reno Rangers, uw <Link to="/" style={{ color: "inherit", textDecoration: "underline" }}>aannemer renovatie</Link> in Antwerpen.
            </p>
          </Reveal>
        </div>
      </div>
      <Marquee items={["VOOR & NA", "KWALITEITSWERK", "VAKMANSCHAP", "TEVREDEN KLANTEN"]} />
      <div style={{ padding: "72px 0", background: C.off }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <VideoEmbed
            label="PROJECT VIDEO"
            title="RONDLEIDING: APPARTEMENT DEURNE"
            desc="1,5 minuut inside tour van een totaalrenovatie met nieuwe badkamer, keuken en binnenafwerking."
          />
        </div>
      </div>
      <div style={{ padding: "72px 0", background: C.white }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <STitle label="VOOR & NA" title={"PROJECTEN MET\nVOOR EN NA"} />
          <div className="pg" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {beforeAfterProjects.map(function (p, i) {
              return (
                <Reveal key={i} delay={i * 0.07}>
                  <Link to={"/projecten/" + p.slug} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                  <div style={{ background: C.off, overflow: "hidden", border: "1px solid " + C.ltGray, cursor: "pointer" }}>
                    {p.before ? (
                      <div className="stg" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
                        <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4/5", background: C.dark }}>
                          <img src={p.before} alt={p.t + " voor"} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          <span style={{ position: "absolute", top: 10, left: 10, background: "rgba(10,10,10,0.85)", color: C.white, fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 2, padding: "4px 10px" }}>VOOR</span>
                        </div>
                        <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4/5", background: C.dark }}>
                          <img src={p.after} alt={p.t + " na"} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          <span style={{ position: "absolute", top: 10, right: 10, background: C.red, color: C.white, fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 2, padding: "4px 10px" }}>NA</span>
                        </div>
                      </div>
                    ) : (
                      <div style={{ position: "relative", overflow: "hidden", aspectRatio: "16/9", background: C.dark }}>
                        <img src={p.after} alt={p.t + " na"} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        <span style={{ position: "absolute", top: 10, right: 10, background: C.red, color: C.white, fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 2, padding: "4px 10px" }}>NA</span>
                      </div>
                    )}
                    <div style={{ padding: "22px 24px" }}>
                      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 3, color: C.red }}>Complete renovatie</span>
                      <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, color: C.black, margin: "4px 0 3px", letterSpacing: 0.5 }}>{p.t}</h3>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: C.gray, display: "block", marginBottom: 10 }}>{p.loc}</span>
                      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.65, color: C.gray, margin: "0 0 12px" }}>{p.d}</p>
                      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 2, color: C.red }}>BEKIJK PROJECT →</span>
                    </div>
                  </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{ padding: "72px 0", background: C.off }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <STitle label="RESULTATEN" title={"AFGEWERKTE PROJECTEN\nIN DETAIL"} />
          <div className="pg" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {resultProjects.map(function (project, i) {
              return (
                <Reveal key={project.t} delay={i * 0.08}>
                  <Link to={"/projecten/" + project.slug} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                  <div style={{ background: C.white, border: "1px solid " + C.ltGray, overflow: "hidden", cursor: "pointer" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 6, padding: 6, background: C.dark }}>
                      {project.photos.map(function (photo, photoIndex) {
                        var isLead = photoIndex === 0;
                        return (
                          <div
                            key={photo}
                            style={{
                              overflow: "hidden",
                              background: C.dark,
                              aspectRatio: isLead ? "16/10" : "4/5",
                              gridColumn: isLead ? "1 / -1" : "auto",
                            }}
                          >
                            <img src={photo} alt={project.t + " detail " + (photoIndex + 1)} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          </div>
                        );
                      })}
                    </div>
                    <div style={{ padding: "20px 24px" }}>
                      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 3, color: C.red }}>{project.c}</span>
                      <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, color: C.black, margin: "4px 0 6px", letterSpacing: 0.5 }}>{project.t}</h3>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: C.gray, display: "block", marginBottom: 10 }}>{project.loc}</span>
                      <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 2, color: C.red }}>BEKIJK PROJECT →</span>
                    </div>
                  </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      {/* B2B architect note */}
      <div style={{ padding: "48px 0", background: C.white, borderTop: "1px solid " + C.ltGray }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.gray, lineHeight: 1.7, margin: 0 }}>
            Bent u architect of interieurarchitect en op zoek naar een uitvoeringspartner die dit niveau van afwerking waarmaakt volgens tekening?{" "}
            <Link to={PAGE_PATHS.architecten} style={{ color: "inherit", textDecoration: "underline" }}>Ontdek onze samenwerking als uitvoeringspartner voor architecten en interieurarchitecten</Link>.
          </p>
        </div>
      </div>

      {/* CTA */}
      <section style={{ padding: "90px 0", background: C.red, textAlign: "center" }}>
        <div style={{ maxWidth: 750, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(38px, 5vw, 60px)", color: C.white, lineHeight: 0.93, margin: "0 0 18px" }}>
              EIGEN PROJECT IN GEDACHTEN?
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.8)", margin: "0 0 32px", lineHeight: 1.7 }}>
              Vraag een gratis en vrijblijvend adviesgesprek aan.
            </p>
            <button
              onClick={function () { go("contact"); }}
              style={{ background: C.white, color: C.black, border: "none", cursor: "pointer", fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: 3, padding: "16px 44px", transition: "all 0.2s" }}
            >
              {"NEEM CONTACT OP →"}
            </button>
          </Reveal>
        </div>
      </section>
    </section>
  );
}

/* ── LIGHTBOX ── */
function Lightbox({ photos, startIdx, onClose }) {
  var [idx, setIdx] = useState(startIdx);
  useEffect(function () {
    function handleKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIdx(function (i) { return (i + 1) % photos.length; });
      if (e.key === "ArrowLeft") setIdx(function (i) { return (i - 1 + photos.length) % photos.length; });
    }
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return function () {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [photos.length, onClose]);

  return (
    <div
      onClick={onClose}
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.94)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div onClick={function (e) { e.stopPropagation(); }} style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", maxWidth: "92vw", maxHeight: "92vh" }}>
        <img
          src={photos[idx]}
          alt={"foto " + (idx + 1)}
          style={{ maxWidth: "92vw", maxHeight: "88vh", objectFit: "contain", display: "block" }}
        />
        <button
          onClick={onClose}
          style={{ position: "fixed", top: 18, right: 22, background: "rgba(0,0,0,0.7)", border: "none", color: "#fff", fontFamily: "'Bebas Neue', sans-serif", fontSize: 22, letterSpacing: 1, padding: "6px 14px", cursor: "pointer", zIndex: 10001 }}
        >✕</button>
        {photos.length > 1 && (
          <>
            <button
              onClick={function () { setIdx(function (i) { return (i - 1 + photos.length) % photos.length; }); }}
              style={{ position: "fixed", left: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.7)", border: "none", color: "#fff", fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, padding: "12px 18px", cursor: "pointer", zIndex: 10001 }}
            >‹</button>
            <button
              onClick={function () { setIdx(function (i) { return (i + 1) % photos.length; }); }}
              style={{ position: "fixed", right: 12, top: "50%", transform: "translateY(-50%)", background: "rgba(0,0,0,0.7)", border: "none", color: "#fff", fontFamily: "'Bebas Neue', sans-serif", fontSize: 28, padding: "12px 18px", cursor: "pointer", zIndex: 10001 }}
            >›</button>
          </>
        )}
        <span style={{ position: "fixed", bottom: 18, left: "50%", transform: "translateX(-50%)", fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, color: "rgba(255,255,255,0.6)" }}>
          {idx + 1} / {photos.length}
        </span>
      </div>
    </div>
  );
}

/* ══════════════════════════════════
   PROJECT DETAIL PAGE
   ══════════════════════════════════ */
function ProjectDetail() {
  var params = useParams();
  var slug = params.slug || "";
  var project = PROJECT_PAGES.find(function (p) { return p.slug === slug; });
  var go = useGoToPage();
  var [lbIdx, setLbIdx] = useState(null);

  if (!project) {
    return <Navigate to="/projecten" replace />;
  }

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.black, padding: "76px 0 56px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <Link to="/projecten" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 3, color: C.gray, textDecoration: "none" }}>PROJECTEN</Link>
              <span style={{ color: C.gray, fontSize: 12 }}>›</span>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 3, color: C.red }}>{project.category}</span>
            </div>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(34px, 5vw, 68px)", color: C.white, lineHeight: 0.95, margin: "0 0 10px", maxWidth: 860 }}>
              {project.title}
            </h1>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.gray }}>{project.location}</span>
          </Reveal>
        </div>
      </div>

      {/* Hero before/after */}
      {project.heroBefore && (
        <div style={{ background: C.dark, padding: "0" }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0" }}>
            <div className="stg" style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
              <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4/3", background: C.black }}>
                <img src={project.heroBefore} alt={project.title + " voor"} loading="eager" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                <span style={{ position: "absolute", top: 14, left: 14, background: "rgba(10,10,10,0.85)", color: C.white, fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, padding: "6px 14px" }}>VOOR</span>
              </div>
              <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4/3", background: C.black }}>
                <img src={project.heroAfter} alt={project.title + " na"} loading="eager" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
                <span style={{ position: "absolute", top: 14, right: 14, background: C.red, color: C.white, fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, padding: "6px 14px" }}>NA</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero after only */}
      {!project.heroBefore && (
        <div style={{ overflow: "hidden", aspectRatio: "21/8", background: C.black }}>
          <img src={project.heroAfter} alt={project.title} loading="eager" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      )}

      {/* Story section */}
      <div style={{ padding: "72px 0", background: C.white }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 32px" }}>
          {project.crossSell && (
            <Reveal>
              <div style={{ background: C.off, padding: "18px 22px", marginBottom: 40, borderLeft: "4px solid " + C.red }}>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: "#444", margin: 0 }}>
                  {project.crossSell.text}{" "}
                  {project.crossSell.links.map(function (l, i) {
                    return (
                      <span key={l.to}>
                        <Link to={l.to} style={{ color: C.red, fontWeight: 600, textDecoration: "underline" }}>{l.label}</Link>
                        {i < project.crossSell.links.length - 1 ? " · " : ""}
                      </span>
                    );
                  })}
                </p>
              </div>
            </Reveal>
          )}
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>DE SITUATIE</span>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(26px, 3.5vw, 40px)", color: C.black, margin: "8px 0 18px", lineHeight: 1.05 }}>WAT WAS DE UITGANGSSITUATIE?</h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, lineHeight: 1.85, color: "#444", borderLeft: "4px solid " + C.red, paddingLeft: 18 }}>
              {project.situatie}
            </p>
          </Reveal>

          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red, display: "block", marginTop: 48 }}>WAT HEBBEN WE GEDAAN</span>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(26px, 3.5vw, 40px)", color: C.black, margin: "8px 0 18px", lineHeight: 1.05 }}>ONZE AANPAK</h2>
            <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {project.werkzaamheden.map(function (item, i) {
                return (
                  <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ color: C.red, fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, lineHeight: 1.6, flexShrink: 0 }}>→</span>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: "#444" }}>{item}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal>
            <div style={{ background: C.off, padding: "32px 36px", marginTop: 48, borderLeft: "4px solid " + C.red }}>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red, display: "block", marginBottom: 8 }}>HET RESULTAAT</span>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(22px, 3vw, 34px)", color: C.black, margin: "0 0 14px", lineHeight: 1.05 }}>WAT HEEFT DE KLANT GEKREGEN?</h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.85, color: "#444", margin: 0 }}>
                {project.resultaat}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Photo gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <div style={{ padding: "0 0 72px", background: C.white }}>
          <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
            <Reveal>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>FOTOGALERIJ</span>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(26px, 3.5vw, 40px)", color: C.black, margin: "8px 0 28px", lineHeight: 1.05 }}>ALLE FOTO'S</h2>
            </Reveal>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
              {project.gallery.map(function (photo, i) {
                var isFirst = i === 0;
                return (
                  <Reveal key={photo + i} delay={i * 0.05}>
                    <div
                      onClick={function () { setLbIdx(i); }}
                      style={{ overflow: "hidden", aspectRatio: isFirst && project.gallery.length > 2 ? "16/9" : "4/3", background: C.dark, gridColumn: isFirst && project.gallery.length > 2 ? "1 / -1" : "auto", cursor: "zoom-in", position: "relative" }}
                    >
                      <img src={photo} alt={project.title + " foto " + (i + 1)} loading="lazy" decoding="async"
                        style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s ease" }}
                        onMouseEnter={function (e) { e.currentTarget.style.transform = "scale(1.03)"; }}
                        onMouseLeave={function (e) { e.currentTarget.style.transform = "scale(1)"; }}
                      />
                      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.2s", background: "rgba(0,0,0,0.25)" }}
                        onMouseEnter={function (e) { e.currentTarget.style.opacity = 1; }}
                        onMouseLeave={function (e) { e.currentTarget.style.opacity = 0; }}
                      >
                        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, color: "#fff", background: "rgba(0,0,0,0.6)", padding: "6px 14px" }}>VERGROOT</span>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {lbIdx !== null && (
        <Lightbox photos={project.gallery} startIdx={lbIdx} onClose={function () { setLbIdx(null); }} />
      )}

      {/* CTA */}
      <div style={{ background: C.black, padding: "64px 0" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 32px", textAlign: "center" }}>
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>INTERESSE?</span>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(28px, 4vw, 52px)", color: C.white, margin: "10px 0 18px", lineHeight: 1 }}>
              OOK ZO'N RESULTAAT <span style={{ color: C.red }}>VOOR UW WONING?</span>
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: C.gray, margin: "0 0 28px" }}>
              Reno Rangers verzorgt uw renovatie van A tot Z — vaste prijs, één aanspreekpunt.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <button
                onClick={function () { go("contact"); }}
                style={{ padding: "14px 36px", background: C.red, color: C.white, border: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: 2, cursor: "pointer" }}
              >
                GRATIS OFFERTE AANVRAGEN
              </button>
              <Link to="/projecten" style={{ display: "inline-block", padding: "14px 36px", background: "transparent", color: C.white, border: "1px solid " + C.gray, fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: 2, textDecoration: "none" }}>
                ← TERUG NAAR PROJECTEN
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════
   BLOG PAGE
   ══════════════════════════════════ */
function Blog() {
  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.black, padding: "76px 0 56px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>BLOG</span>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(46px, 6vw, 84px)", color: C.white, lineHeight: 0.9, margin: "10px 0 18px" }}>
              RENOVATIE <span style={{ color: C.red }}>TIPS</span>
            </h1>
          </Reveal>
        </div>
      </div>
      <div style={{ padding: "72px 0", background: C.white }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {BLOG_POSTS.map(function (post, i) {
              return (
                <Reveal key={post.slug} delay={i * 0.08}>
                  <Link to={"/blog/" + post.slug} style={{ textDecoration: "none", color: "inherit" }}>
                    <div className="bg" style={{ display: "grid", gridTemplateColumns: "360px 1fr", gap: 36, alignItems: "center", borderBottom: "1px solid " + C.ltGray, paddingBottom: 40, cursor: "pointer" }}>
                      <div style={{ overflow: "hidden", aspectRatio: "16/10", background: C.dark }}>
                        <img src={post.img} alt={post.title} loading="lazy" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                          onMouseEnter={function (e) { e.currentTarget.style.transform = "scale(1.04)"; }}
                          onMouseLeave={function (e) { e.currentTarget.style.transform = "scale(1)"; }}
                        />
                      </div>
                      <div>
                        <div style={{ display: "flex", gap: 14, marginBottom: 10 }}>
                          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 3, color: C.red }}>{post.category}</span>
                          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: C.gray }}>{post.date}</span>
                        </div>
                        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 24, color: C.black, lineHeight: 1.05, margin: "0 0 14px" }}>{post.title.toUpperCase()}</h2>
                        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.7, color: C.gray, margin: "0 0 18px" }}>{post.excerpt}</p>
                        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 2, color: C.red }}>LEES MEER →</span>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════
   BLOG POST PAGE
   ══════════════════════════════════ */
function BlogPost() {
  var params = useParams();
  var slug = params.slug || "";
  var post = BLOG_POSTS.find(function (p) { return p.slug === slug; });
  var go = useGoToPage();

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  var postIdx = BLOG_POSTS.indexOf(post);
  var prevPost = BLOG_POSTS[postIdx - 1] || null;
  var nextPost = BLOG_POSTS[postIdx + 1] || null;

  function renderBlock(block, i) {
    switch (block.type) {
      case "intro":
        return (
          <p key={i} style={{ fontFamily: "'Inter', sans-serif", fontSize: 17, lineHeight: 1.85, color: "#444", margin: "0 0 28px", fontStyle: "italic", borderLeft: "4px solid " + C.red, paddingLeft: 18 }}>
            {block.text}
          </p>
        );
      case "h2":
        return (
          <h2 key={i} style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(24px, 3vw, 32px)", color: C.black, margin: "36px 0 14px", lineHeight: 1.1 }}>
            {block.text}
          </h2>
        );
      case "p":
        return (
          <p key={i} style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.85, color: "#444", margin: "0 0 22px" }}>
            {block.text}
          </p>
        );
      case "list":
        return (
          <ul key={i} style={{ margin: "0 0 22px", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
            {block.items.map(function (item, j) {
              return (
                <li key={j} style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: "#444" }}>
                  {item}
                </li>
              );
            })}
          </ul>
        );
      case "numbered":
        return (
          <ol key={i} style={{ margin: "0 0 22px", paddingLeft: 22, display: "flex", flexDirection: "column", gap: 10 }}>
            {block.items.map(function (item, j) {
              return (
                <li key={j} style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: "#444" }}>
                  {item}
                </li>
              );
            })}
          </ol>
        );
      case "table":
        return (
          <div key={i} style={{ overflowX: "auto", margin: "0 0 28px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Inter', sans-serif", fontSize: 14 }}>
              {block.rows.map(function (row, ri) {
                var isHeader = ri === 0;
                return (
                  <tr key={ri} style={{ background: isHeader ? C.black : ri % 2 === 0 ? C.off : C.white }}>
                    {row.map(function (cell, ci) {
                      return isHeader
                        ? <th key={ci} style={{ padding: "12px 16px", color: C.white, textAlign: "left", fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 2 }}>{cell}</th>
                        : <td key={ci} style={{ padding: "11px 16px", color: "#444", borderBottom: "1px solid " + C.ltGray }}>{cell}</td>;
                    })}
                  </tr>
                );
              })}
            </table>
          </div>
        );
      case "faq":
        return (
          <div key={i} style={{ margin: "32px 0 28px" }}>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(24px, 3vw, 32px)", color: C.black, margin: "0 0 20px" }}>
              VEELGESTELDE VRAGEN
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {block.items.map(function (item, j) {
                return (
                  <div key={j} style={{ background: C.off, padding: "20px 22px", borderLeft: "4px solid " + C.red }}>
                    <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, color: C.black, margin: "0 0 8px", letterSpacing: 0.5 }}>{item.q}</p>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.75, color: "#555", margin: 0 }}>{item.a}</p>
                  </div>
                );
              })}
            </div>
          </div>
        );
      case "links":
        return (
          <div key={i} style={{ background: C.off, padding: "18px 22px", margin: "0 0 28px", borderLeft: "4px solid " + C.red }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.75, color: "#444", margin: 0 }}>
              {block.text}{" "}
              {block.items.map(function (l, j) {
                return (
                  <span key={l.to}>
                    <Link to={l.to} style={{ color: C.red, fontWeight: 600, textDecoration: "underline" }}>{l.label}</Link>
                    {j < block.items.length - 1 ? " · " : ""}
                  </span>
                );
              })}
            </p>
          </div>
        );
      case "cta":
        return (
          <div key={i} style={{ background: C.black, padding: "32px 36px", margin: "36px 0 0" }}>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, lineHeight: 1.7, color: C.ltGray, margin: "0 0 20px" }}>{block.text}</p>
            <button
              onClick={function () { go("contact"); }}
              style={{ display: "inline-block", padding: "13px 32px", background: C.red, color: C.white, border: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, letterSpacing: 2, cursor: "pointer" }}
            >
              GRATIS OFFERTE AANVRAGEN
            </button>
          </div>
        );
      default:
        return null;
    }
  }

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.black, padding: "76px 0 56px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <Link to="/blog" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 3, color: C.gray, textDecoration: "none" }}>BLOG</Link>
              <span style={{ color: C.gray, fontSize: 12 }}>›</span>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 3, color: C.red }}>{post.category}</span>
            </div>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(34px, 5vw, 68px)", color: C.white, lineHeight: 0.95, margin: "0 0 18px", maxWidth: 860 }}>
              {post.title.toUpperCase()}
            </h1>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.gray }}>{post.date}</span>
          </Reveal>
        </div>
      </div>

      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ aspectRatio: "21/8", overflow: "hidden", background: C.dark, marginBottom: 0 }}>
          <img src={post.img} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="eager" decoding="async" />
        </div>
      </div>

      <div style={{ padding: "64px 0 80px", background: C.white }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <div className="sv2" style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 64, alignItems: "start" }}>
            <div style={{ minWidth: 0 }}>
              {post.content.map(renderBlock)}
            </div>

            <div style={{ position: "sticky", top: 100 }}>
              <div style={{ background: C.off, padding: "28px 24px", marginBottom: 28 }}>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: 2, color: C.black, margin: "0 0 16px" }}>MEER ARTIKELEN</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {BLOG_POSTS.filter(function (p) { return p.slug !== post.slug; }).map(function (p) {
                    return (
                      <Link key={p.slug} to={"/blog/" + p.slug} style={{ textDecoration: "none", display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <div style={{ width: 60, height: 50, flexShrink: 0, overflow: "hidden", background: C.dark }}>
                          <img src={p.img} alt={p.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" decoding="async" />
                        </div>
                        <div>
                          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 2, color: C.red, display: "block", marginBottom: 3 }}>{p.category}</span>
                          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.black, lineHeight: 1.4 }}>{p.title}</span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div style={{ background: C.black, padding: "28px 24px" }}>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: 2, color: C.white, margin: "0 0 10px" }}>GRATIS OFFERTE</h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.ltGray, lineHeight: 1.6, margin: "0 0 16px" }}>Klaar om uw renovatie te starten? Vraag een vrijblijvende offerte aan.</p>
                <button
                  onClick={function () { go("contact"); }}
                  style={{ width: "100%", padding: "12px 0", background: C.red, color: C.white, border: "none", fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, letterSpacing: 2, cursor: "pointer" }}
                >
                  NEEM CONTACT OP
                </button>
              </div>
            </div>
          </div>

          {(prevPost || nextPost) && (
            <div style={{ marginTop: 64, paddingTop: 40, borderTop: "1px solid " + C.ltGray, display: "flex", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
              {prevPost ? (
                <Link to={"/blog/" + prevPost.slug} style={{ textDecoration: "none", maxWidth: 400 }}>
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 3, color: C.gray }}>← VORIG ARTIKEL</span>
                  <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: C.black, margin: "6px 0 0" }}>{prevPost.title.toUpperCase()}</p>
                </Link>
              ) : <div />}
              {nextPost && (
                <Link to={"/blog/" + nextPost.slug} style={{ textDecoration: "none", maxWidth: 400, textAlign: "right" }}>
                  <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 3, color: C.gray }}>VOLGEND ARTIKEL →</span>
                  <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, color: C.black, margin: "6px 0 0" }}>{nextPost.title.toUpperCase()}</p>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════
   CONTACT PAGE
   ══════════════════════════════════ */
function Contact() {
  const [f, sF] = useState({ name: "", email: "", phone: "", service: "", msg: "" });
  const [sent, sSent] = useState(false);
  const [status, sStatus] = useState("idle");
  const [phoneErr, setPhoneErr] = useState(false);
  const formStartedRef = useRef(false);

  function isValidContactPhone(val) {
    var d = (val || "").replace(/\D/g, "");
    if (d.startsWith("0032")) d = d.slice(4);
    else if (d.startsWith("32")) d = d.slice(2);
    else if (d.startsWith("0")) d = d.slice(1);
    return d.length >= 8 && d.length <= 9;
  }

  const handleFormStart = () => {
    if (formStartedRef.current) return;

    formStartedRef.current = true;

    pushDataLayerEvent("form_start", {
      form_name: "contact_form",
      form_location: "contact_page",
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (f.phone && !isValidContactPhone(f.phone)) { setPhoneErr(true); return; }
    setPhoneErr(false);
    sStatus("sending");
    try {
      var fd = new FormData(e.target);
      if (f.phone) {
        var tel = f.phone.trim();
        var fullTel = /^(\+32|0032|32)/.test(tel.replace(/\s/g, "")) ? tel : "+32 " + tel;
        fd.set("phone", fullTel);
      }
      const res = await fetch("https://formspree.io/f/xgopeqeb", {
        method: "POST",
        body: fd,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        pushDataLayerEvent("generate_lead", {
          form_name: "contact_form",
          form_location: "contact_page",
          lead_source: "formspree",
        });

        // Temporary compatibility event.
        // Existing GTM currently listens for form_submit.
        pushDataLayerEvent("form_submit", {
          form_name: "contact_form",
          form_location: "contact_page",
          lead_source: "formspree",
        });

        sSent(true);
        sF({ name: "", email: "", phone: "", service: "", msg: "" });
        sStatus("ok");
      } else {
        sStatus("error");
      }
    } catch (err) {
      console.error("Form submit failed", err);
      sStatus("error");
    }
  };

  const inp = { width: "100%", padding: "13px 16px", border: `1px solid ${C.ltGray}`, fontFamily: "'Inter',sans-serif", fontSize: 14, color: C.black, outline: "none", background: C.white, transition: "border-color .2s", boxSizing: "border-box" };

  return (
    <section style={{ paddingTop: 72 }}>
      <div style={{ background: C.black, padding: "76px 0 56px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>CONTACT</span>
            <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(46px,6vw,84px)", color: C.white, lineHeight: .9, margin: "10px 0" }}>NEEM <span style={{ color: C.red }}>CONTACT</span> OP</h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.55)", maxWidth: 520, lineHeight: 1.7 }}>
              Vraag een vrijblijvende offerte aan bij Reno Rangers, uw <Link to="/" style={{ color: "inherit", textDecoration: "underline" }}>renovatiebedrijf en aannemer in Antwerpen</Link>. We contacteren u binnen 24 uur.
            </p>
          </Reveal>
        </div>
      </div>

      <div style={{ padding: "72px 0", background: C.white }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <div className="svg2" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 56 }}>
            <Reveal>
              <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: C.black, margin: "0 0 20px" }}>CONTACTGEGEVENS</h2>
              <div style={{ width: 44, height: 3, background: C.red, marginBottom: 28 }} />
              <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 36 }}>
                {[{ l: "TELEFOON", v: "+32 465 88 39 19", h: PHONE_HREF }, { l: "E-MAIL", v: "info@renorangers.be", h: "mailto:info@renorangers.be" }, { l: "WHATSAPP", v: "Stuur een bericht", h: "https://wa.me/32465883919" }].map(c => (
                  <a key={c.l} href={c.h} onClick={
                    c.h.startsWith("tel:")
                      ? function (e) { handlePhoneClick(e, c.h); }
                      : c.h.startsWith("mailto:")
                        ? function () { handleEmailClick("info@renorangers.be", "contact_page"); }
                        : undefined
                  } target={c.l === "WHATSAPP" ? "_blank" : undefined} rel="noopener" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 44, height: 44, background: C.black, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, color: C.red }}>{c.l.charAt(0)}</span></div>
                    <div><div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 2, color: C.gray }}>{c.l}</div><div style={{ fontFamily: "'Inter',sans-serif", fontSize: 15, fontWeight: 600, color: C.black }}>{c.v}</div></div>
                  </a>
                ))}
              </div>
              <div style={{ padding: 22, background: C.off, border: `1px solid ${C.ltGray}` }}>
                <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 2, color: C.black, margin: "0 0 10px" }}>OPENINGSUREN</h3>
                <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: C.gray, lineHeight: 1.8 }}>
                  Maandag — Vrijdag: 07:00 — 17:30<br />
                  Zaterdag: 08:30 — 16:00<br />
                  Zondag: Gesloten
                </div>
              </div>
            </Reveal>

            <Reveal delay={.12}>
              <form onSubmit={handleSubmit} onFocusCapture={handleFormStart} action="https://formspree.io/f/xgopeqeb" method="POST" style={{ padding: 36, background: C.off, border: `1px solid ${C.ltGray}` }}>
                {sent ? (
                  <div style={{ textAlign: "center", padding: "44px 0" }}>
                    <div style={{ width: 52, height: 52, background: C.red, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}><span style={{ color: C.white, fontSize: 26 }}>&#10003;</span></div>
                    <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, color: C.black }}>BERICHT VERZONDEN</h3>
                    <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 14, color: C.gray, marginTop: 6 }}>We nemen zo snel mogelijk contact met u op.</p>
                  </div>
                ) : (
                  <>
                    <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 26, color: C.black, margin: "0 0 4px" }}>GRATIS OFFERTE AANVRAGEN</h3>
                    <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: C.gray, margin: "0 0 24px" }}>Vul het formulier in — we contacteren u binnen 24 uur.</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      <input name="name" style={inp} placeholder="Uw naam *" value={f.name} onChange={e => sF({ ...f, name: e.target.value })} onFocus={e => e.target.style.borderColor = C.red} onBlur={e => e.target.style.borderColor = C.ltGray} required />
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                        <input name="email" style={inp} placeholder="E-mailadres *" type="email" value={f.email} onChange={e => sF({ ...f, email: e.target.value })} onFocus={e => e.target.style.borderColor = C.red} onBlur={e => e.target.style.borderColor = C.ltGray} required />
                        <div style={{ position: "relative" }}>
                          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontFamily: "'Inter', sans-serif", fontSize: 14, color: "rgba(10,10,10,0.3)", pointerEvents: "none", userSelect: "none", zIndex: 1 }}>+32</span>
                          <input
                            name="phone"
                            type="tel"
                            value={f.phone}
                            onChange={e => { setPhoneErr(false); sF({ ...f, phone: e.target.value }); }}
                            onFocus={e => e.target.style.borderColor = C.red}
                            onBlur={e => { e.target.style.borderColor = phoneErr ? C.red : C.ltGray; }}
                            style={{ ...inp, paddingLeft: 50, borderColor: phoneErr ? C.red : inp.borderColor, width: "100%", boxSizing: "border-box" }}
                            placeholder="4XX XX XX XX"
                          />
                          {phoneErr && <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: C.red, margin: "3px 0 0" }}>Voer een geldig Belgisch nummer in</p>}
                        </div>
                      </div>
                      <select name="service" style={{ ...inp, color: f.service ? C.black : C.gray, appearance: "none" }} value={f.service} onChange={e => sF({ ...f, service: e.target.value })} onFocus={e => e.target.style.borderColor = C.red} onBlur={e => e.target.style.borderColor = C.ltGray}>
                        <option value="">Selecteer dienst</option>
                        <option>Badkamerrenovatie</option>
                        <option>Totaalrenovatie</option>
                        <option>Binnenafwerking</option>
                        <option>Andere</option>
                      </select>
                      <textarea name="message" style={{ ...inp, minHeight: 110, resize: "vertical" }} placeholder="Beschrijf uw renovatieproject..." value={f.msg} onChange={e => sF({ ...f, msg: e.target.value })} onFocus={e => e.target.style.borderColor = C.red} onBlur={e => e.target.style.borderColor = C.ltGray} />
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        style={{
                          width: "100%",
                          padding: 15,
                          background: status === "sending" ? C.black : C.red,
                          color: C.white,
                          border: "none",
                          fontFamily: "'Bebas Neue',sans-serif",
                          fontSize: 16,
                          letterSpacing: 3,
                          cursor: status === "sending" ? "wait" : "pointer",
                          transition: "all .2s",
                        }}
                        onMouseEnter={e => { if (status !== "sending") e.target.style.background = C.black; }}
                        onMouseLeave={e => { if (status !== "sending") e.target.style.background = C.red; }}
                      >
                        {status === "sending" ? "VERZENDEN..." : "VERSTUUR AANVRAAG"}
                      </button>
                      {status === "error" && (
                        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, color: C.red, margin: "6px 0 0" }}>
                          Verzenden mislukt. Probeer opnieuw of mail ons rechtstreeks op info@renorangers.be.
                        </p>
                      )}
                    </div>
                  </>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════
   FOOTER
   ══════════════════════════════════ */
function Foot() {
  var pageLinks = [
    { l: "Home", to: PAGE_PATHS.home },
    { l: "Diensten", to: PAGE_PATHS.diensten },
    { l: "Badkamerrenovatie", to: PAGE_PATHS.landing },
    { l: "Over ons", to: PAGE_PATHS.over },
    { l: "Projecten", to: PAGE_PATHS.projecten },
    { l: "Blog", to: PAGE_PATHS.blog },
    { l: "Calculator", to: PAGE_PATHS.calculator },
    { l: "Contact", to: PAGE_PATHS.contact },
    { l: "Voor Architecten", to: PAGE_PATHS.architecten },
    { l: "Partners", to: PAGE_PATHS.partners },
  ];
  var serviceLinks = ["Totaalrenovatie", "Badkamerrenovatie", "Binnenafwerking", "Schilderwerken", "Vloeren & tegels"];

  return (
    <footer style={{ background: C.black, borderTop: "3px solid " + C.red }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "56px 32px 28px" }}>
        <div className="fg" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 40, marginBottom: 40 }}>
          <div>
            <Logo light size={0.85} />
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, lineHeight: 1.7, color: "rgba(255,255,255,0.35)", marginTop: 18, maxWidth: 260 }}>
              Renovatiebedrijf in Antwerpen. Vaste prijs, geen verrassingen.
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, color: C.red, margin: "0 0 16px" }}>{"PAGINA'S"}</h4>
            {pageLinks.map(function (link) {
              return (
                <Link key={link.to} to={link.to} style={{ display: "block", padding: "4px 0", fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>
                  {link.l}
                </Link>
              );
            })}
          </div>
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, color: C.red, margin: "0 0 16px" }}>DIENSTEN</h4>
            {serviceLinks.map(function (link) {
              return (
                <Link key={link} to={PAGE_PATHS.diensten} style={{ display: "block", padding: "4px 0", fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>
                  {link}
                </Link>
              );
            })}
          </div>
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, color: C.red, margin: "0 0 16px" }}>CONTACT</h4>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.9 }}>
              <a href={PHONE_HREF} onClick={function (e) { handlePhoneClick(e, PHONE_NUMBER); }} style={{ color: "inherit", textDecoration: "none", display: "block" }}>+32 465 88 39 19</a>
              <a href="mailto:info@renorangers.be" onClick={function () { handleEmailClick("info@renorangers.be", "footer"); }} style={{ color: "inherit", textDecoration: "none", display: "block" }}>info@renorangers.be</a>
              <span style={{ display: "block" }}>{"Antwerpen, Belgi\u00eb"}</span>
            </div>
          </div>
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, color: C.red, margin: "0 0 16px" }}>NUTTIGE LINKS</h4>
            {[
              { l: "Mijn VerbouwPremie", h: "https://www.mijnverbouwpremie.be" },
              { l: "Stad Antwerpen", h: "https://www.antwerpen.be" },
              { l: "Premies & subsidies", h: "https://www.energiesparen.be/premies" },
              { l: "KBO Ondernemingen", h: "https://kbopub.economie.fgov.be" },
            ].map(function (link) {
              return (
                <a key={link.h} href={link.h} target="_blank" rel="noopener noreferrer" style={{ display: "block", padding: "4px 0", fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", textDecoration: "none" }}>
                  {link.l}
                </a>
              );
            })}
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 20, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.2)" }}>{"© 2026 Reno Rangers BV. Alle rechten voorbehouden."}</span>
          <Link
            to={PAGE_PATHS.privacy}
            style={{ color: "rgba(255,255,255,0.8)", fontFamily: "'Inter', sans-serif", fontSize: 11, textDecoration: "none" }}
          >
            Privacybeleid
          </Link>
        </div>
      </div>
    </footer>
  );
}

/* ── FLOATING BUTTONS ── */
function FloatBtns() {
  var _state = useState(false);
  var show = _state[0];
  var setShow = _state[1];

  useEffect(function () {
    var handler = function () { setShow(window.scrollY > 400); };
    window.addEventListener("scroll", handler);
    return function () { window.removeEventListener("scroll", handler); };
  }, []);

  return (
    <div style={{ position: "fixed", bottom: 22, right: 22, zIndex: 9998, display: "flex", flexDirection: "column", gap: 10, opacity: show ? 1 : 0, transform: show ? "none" : "translateY(16px)", transition: "all 0.35s", pointerEvents: show ? "auto" : "none" }}>
      <a href="https://wa.me/32465883919" target="_blank" rel="noopener noreferrer" style={{ width: 50, height: 50, background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(37,211,102,0.35)", textDecoration: "none" }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" /><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492l4.636-1.467A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-2.168 0-4.183-.588-5.927-1.606l-.424-.252-2.75.87.884-2.684-.277-.44A9.77 9.77 0 012.182 12c0-5.423 4.395-9.818 9.818-9.818S21.818 6.577 21.818 12s-4.395 9.818-9.818 9.818z" /></svg>
      </a>
      <a href={PHONE_HREF} onClick={function (e) { handlePhoneClick(e, PHONE_NUMBER); }} style={{ width: 50, height: 50, background: C.red, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(230,51,41,0.35)", textDecoration: "none" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
      </a>
    </div>
  );
}

function RouteEffects() {
  var location = useLocation();

  useEffect(function () {
    ensureConsentDefaultState();
  }, []);

  useEffect(function () {
    if (typeof window === "undefined") return;

    var host = window.location.hostname.toLowerCase();
    var isLocalhost = host === "localhost" || host === "127.0.0.1";
    if (isLocalhost) return;

    var isKnownPublicHost = ALLOWED_HOSTS.indexOf(host) !== -1;
    if (!isKnownPublicHost) return;

    var shouldForceHttps = window.location.protocol !== "https:";
    var shouldForcePrimaryHost = host !== PRIMARY_HOST;
    if (!shouldForceHttps && !shouldForcePrimaryHost) return;

    var secureUrl = SITE_ORIGIN + window.location.pathname + window.location.search + window.location.hash;
    window.location.replace(secureUrl);
  }, []);

  useEffect(function () {
    if (typeof window === "undefined") return;
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(function () {
    if (typeof document === "undefined" || typeof window === "undefined") return;

    var canonicalPath = normalizePathname(location.pathname);
    var routeSeo = getRouteSeo(canonicalPath);
    var isKnownRoute = Boolean(ROUTE_SEO[canonicalPath]) || isBlogPostRoute(canonicalPath) || isProjectPageRoute(canonicalPath);
    var canonicalHref = canonicalPath === "/" ? SITE_ORIGIN + "/" : SITE_ORIGIN + canonicalPath;
    var canonicalEl = document.querySelector('link[rel="canonical"]');
    var ensureMeta = function (selector, attrName, attrValue) {
      var metaEl = document.querySelector(selector);
      if (!metaEl) {
        metaEl = document.createElement("meta");
        metaEl.setAttribute(attrName, attrValue);
        document.head.appendChild(metaEl);
      }
      return metaEl;
    };

    document.title = routeSeo.title;

    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }

    canonicalEl.setAttribute("href", canonicalHref);

    ensureMeta('meta[name="description"]', "name", "description").setAttribute("content", routeSeo.description);
    ensureMeta('meta[property="og:title"]', "property", "og:title").setAttribute("content", routeSeo.ogTitle || routeSeo.title);
    ensureMeta('meta[property="og:description"]', "property", "og:description").setAttribute("content", routeSeo.ogDescription || routeSeo.description);
    ensureMeta('meta[property="og:url"]', "property", "og:url").setAttribute("content", canonicalHref);
    var ogImage = routeSeo.ogImage || SITE_ORIGIN + "/badkamer-hero-desktop.webp";
    ensureMeta('meta[property="og:image"]', "property", "og:image").setAttribute("content", ogImage);
    ensureMeta('meta[name="twitter:title"]', "name", "twitter:title").setAttribute("content", routeSeo.ogTitle || routeSeo.title);
    ensureMeta('meta[name="twitter:description"]', "name", "twitter:description").setAttribute("content", routeSeo.ogDescription || routeSeo.description);
    ensureMeta('meta[name="twitter:image"]', "name", "twitter:image").setAttribute("content", ogImage);
    ensureMeta('meta[name="robots"]', "name", "robots").setAttribute("content", isKnownRoute ? "index, follow" : "noindex, follow");
  }, [location.pathname]);

  return null;
}

function CookieConsentBanner() {
  var _useState4 = useState(false);
  var visible = _useState4[0];
  var setVisible = _useState4[1];
  var _useState5 = useState(false);
  var checked = _useState5[0];
  var setChecked = _useState5[1];
  var _useState6 = useState(null);
  var consentChoice = _useState6[0];
  var setConsentChoice = _useState6[1];

  useEffect(function () {
    var savedChoice = getStoredConsentChoice();
    if (savedChoice) {
      applyConsentMode(savedChoice);
      setConsentChoice(savedChoice);
    }

    setVisible(true);
    setChecked(true);
  }, []);

  var saveChoice = function (choice) {
    setStoredConsentChoice(choice);
    applyConsentMode(choice);
    setConsentChoice(choice);
    setVisible(false);
  };

  if (!checked) return null;

  return (
    <>
      {visible && (
        <>
          {/* Overlay */}
          <div style={{
            position: "fixed",
            inset: 0,
            background: "rgba(10,10,10,0.55)",
            zIndex: 10019,
            backdropFilter: "blur(3px)",
          }} />

          {/* Modal */}
          <div
            role="dialog"
            aria-live="polite"
            aria-label="Cookie instellingen"
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 10020,
              width: "min(520px, calc(100vw - 32px))",
              background: C.white,
              boxShadow: "0 24px 64px rgba(0,0,0,0.22)",
              padding: "40px 36px 32px",
            }}
          >
            {/* Cookie icon */}
            <div style={{ width: 48, height: 48, background: C.black, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#E63329" strokeWidth="1.8" />
                <circle cx="9" cy="10" r="1.5" fill="#E63329" />
                <circle cx="14" cy="8" r="1" fill="#E63329" />
                <circle cx="15" cy="14" r="1.5" fill="#E63329" />
                <circle cx="9.5" cy="15" r="1" fill="#E63329" />
                <circle cx="12" cy="12" r="1" fill="#E63329" />
              </svg>
            </div>

            {/* Accent line */}
            <div style={{ width: 40, height: 3, background: C.red, marginBottom: 18 }} />

            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, color: C.black, letterSpacing: 1, margin: "0 0 10px", lineHeight: 1 }}>
              COOKIE INSTELLINGEN
            </h2>

            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.gray, lineHeight: 1.7, margin: "0 0 10px" }}>
              Wij gebruiken cookies voor een betere website-ervaring en statistieken. U kiest zelf of u analytische cookies toestaat.
            </p>

            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.gray, lineHeight: 1.6, margin: "0 0 24px" }}>
              Lees meer in ons{" "}
              <Link to={PAGE_PATHS.privacy} style={{ color: C.red, textDecoration: "underline", fontWeight: 600 }}>
                privacybeleid
              </Link>.
            </p>

            {Boolean(consentChoice) && (
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: C.gray, margin: "0 0 16px", padding: "8px 12px", background: C.off, borderLeft: "3px solid " + C.red }}>
                Huidige keuze: {consentChoice === "accepted" ? "Alle cookies toegestaan" : "Alleen noodzakelijke cookies"}
              </p>
            )}

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={function () { saveChoice("rejected"); }}
                style={{
                  flex: 1,
                  minWidth: 140,
                  background: C.white,
                  color: C.black,
                  border: "1px solid " + C.ltGray,
                  cursor: "pointer",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 14,
                  letterSpacing: 2,
                  padding: "13px 16px",
                  minHeight: 48,
                  transition: "border-color .2s",
                }}
                onMouseEnter={function (e) { e.currentTarget.style.borderColor = C.black; }}
                onMouseLeave={function (e) { e.currentTarget.style.borderColor = C.ltGray; }}
              >
                Alleen noodzakelijke
              </button>
              <button
                type="button"
                onClick={function () { saveChoice("accepted"); }}
                style={{
                  flex: 1,
                  minWidth: 140,
                  background: C.red,
                  color: C.white,
                  border: "1px solid " + C.red,
                  cursor: "pointer",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: 14,
                  letterSpacing: 2,
                  padding: "13px 16px",
                  minHeight: 48,
                  transition: "opacity .2s",
                }}
                onMouseEnter={function (e) { e.currentTarget.style.opacity = "0.88"; }}
                onMouseLeave={function (e) { e.currentTarget.style.opacity = "1"; }}
              >
                Accepteer cookies
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}

/* ══════════════════════════════════
   BADKAMER CALCULATOR
   ══════════════════════════════════ */
function BadkamerCalculator() {
  var navigate = useNavigate();
  var [step, setStep] = useState(1);
  var [isMobile, setIsMobile] = useState(typeof window !== "undefined" && window.innerWidth < 540);
  useEffect(function () {
    function onResize() { setIsMobile(window.innerWidth < 540); }
    window.addEventListener("resize", onResize);
    return function () { window.removeEventListener("resize", onResize); };
  }, []);
  var [size, setSize] = useState(null);
  var [type, setType] = useState(null);
  var [extras, setExtras] = useState({});
  var [form, setForm] = useState({ naam: "", telefoon: "", email: "", bericht: "" });
  var [status, setStatus] = useState("idle");
  var [phoneError, setPhoneError] = useState(false);

  function isValidPhone(val) {
    var d = (val || "").replace(/\D/g, "");
    if (d.startsWith("0032")) d = d.slice(4);
    else if (d.startsWith("32")) d = d.slice(2);
    else if (d.startsWith("0")) d = d.slice(1);
    return d.length >= 8 && d.length <= 9;
  }

  var BASE_PRICES = {
    klein:  { basis: [4500, 5800],  volledig: [7500, 9500],  luxe: [12000, 15000] },
    middel: { basis: [7500, 9500],  volledig: [13000, 16000], luxe: [21000, 27000] },
    groot:  { basis: [11000, 14000], volledig: [19000, 24000], luxe: [32000, 42000] },
  };
  var EXTRA_PRICES = {
    mortex:         [2800, 3800],
    inloopdouche:   [900,  1500],
    ligbad:         [1600, 2400],
    vloerverwarming:[900,  1400],
    maatwerk:       [1800, 2800],
    verlichting:    [500,  900],
  };
  var EXTRA_LABELS = {
    mortex:         "Mortex afwerking (i.p.v. tegels)",
    inloopdouche:   "Inloopdouche",
    ligbad:         "Vrijstaand ligbad",
    vloerverwarming:"Vloerverwarming",
    maatwerk:       "Maatwerk badkamermeubel",
    verlichting:    "Inbouwverlichting & spots",
  };

  function extraRestriction(k) {
    if (k === "mortex" && type === "basis") return "Enkel bij volledige of luxe renovatie";
    if (k === "ligbad" && size === "klein") return "Niet beschikbaar voor < 4 m²";
    return null;
  }

  function calcPrice() {
    if (!size || !type) return null;
    var lo = BASE_PRICES[size][type][0];
    var hi = BASE_PRICES[size][type][1];
    Object.keys(extras).forEach(function (k) {
      if (!extras[k] || !EXTRA_PRICES[k]) return;
      if (type === "luxe" && (k === "inloopdouche" || k === "mortex" || k === "maatwerk")) return;
      if (extraRestriction(k)) return;
      lo += EXTRA_PRICES[k][0];
      hi += EXTRA_PRICES[k][1];
    });
    // cap: extras on a lower tier can never exceed the luxe price for this size
    if (type !== "luxe") {
      hi = Math.min(hi, BASE_PRICES[size].luxe[1]);
      lo = Math.min(lo, hi);
    }
    return { lo: lo, hi: hi };
  }

  function fmt(n) {
    return "€" + n.toLocaleString("nl-BE");
  }

  var price = calcPrice();
  var TOTAL_STEPS = 4;

  function toggleExtra(k) {
    setExtras(function (prev) {
      var next = Object.assign({}, prev);
      next[k] = !prev[k];
      return next;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isValidPhone(form.telefoon)) { setPhoneError(true); return; }
    setPhoneError(false);
    setStatus("sending");
    var tel = form.telefoon.trim();
    var fullTel = /^(\+32|0032|32)/.test(tel.replace(/\s/g, "")) ? tel : "+32 " + tel;
    var fd = new FormData();
    fd.append("naam", form.naam);
    fd.append("telefoon", fullTel);
    fd.append("email", form.email);
    fd.append("postcode", form.bericht);
    fd.append("_subject", "Calculator lead — " + (size || "") + " " + (type || ""));
    fd.append("calculator_grootte", size || "");
    fd.append("calculator_type", type || "");
    fd.append("calculator_extras", Object.keys(extras).filter(function (k) { return extras[k]; }).join(", "));
    fd.append("calculator_schatting", price ? fmt(price.lo) + " – " + fmt(price.hi) : "");
    try {
      var res = await fetch("https://formspree.io/f/xgopeqeb", { method: "POST", body: fd, headers: { Accept: "application/json" } });
      if (res.ok) {
        setStatus("done");
        pushDataLayerEvent("generate_lead", { form_name: "calculator", lead_source: "formspree" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  }

  var cardBase = {
    border: "2px solid " + C.ltGray,
    borderRadius: 0,
    padding: "24px 20px",
    cursor: "pointer",
    transition: "border-color .2s, background .2s",
    textAlign: "center",
  };
  var cardSelected = { borderColor: C.red, background: "#FFF5F5" };

  function OptionCard({ id, selected, onClick, img, title, sub }) {
    return (
      <div
        onClick={onClick}
        style={Object.assign({}, cardBase, selected ? cardSelected : {}, { padding: 0, textAlign: "left" })}
        onMouseEnter={function (e) { if (!selected) e.currentTarget.style.borderColor = C.gray; }}
        onMouseLeave={function (e) { if (!selected) e.currentTarget.style.borderColor = C.ltGray; }}
      >
        <div style={{ width: "100%", height: 180, overflow: "hidden", position: "relative" }}>
          <img src={img} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          {selected && <div style={{ position: "absolute", inset: 0, background: "rgba(230,51,41,0.18)" }} />}
        </div>
        <div style={{ padding: "12px 14px 14px" }}>
          <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: 2, color: selected ? C.red : C.black, marginBottom: 4 }}>{title}</div>
          {sub && <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: C.gray, lineHeight: 1.5 }}>{sub}</div>}
          {selected && <div style={{ width: 20, height: 3, background: C.red, marginTop: 8 }} />}
        </div>
      </div>
    );
  }

  function CheckBox({ id, label, checked, onChange }) {
    return (
      <label style={{ display: "flex", alignItems: "flex-start", gap: 12, cursor: "pointer", padding: "12px 16px", border: "1px solid " + (checked ? C.red : C.ltGray), background: checked ? "#FFF5F5" : C.white, transition: "border-color .2s" }}>
        <div style={{ width: 20, height: 20, minWidth: 20, border: "2px solid " + (checked ? C.red : C.ltGray), background: checked ? C.red : "transparent", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1, transition: "all .15s" }}>
          {checked && <span style={{ color: C.white, fontSize: 12, lineHeight: 1 }}>✓</span>}
        </div>
        <div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, color: C.black }}>{label}</div>
        </div>
        <input type="checkbox" checked={checked} onChange={onChange} style={{ display: "none" }} />
      </label>
    );
  }

  var inputStyle = {
    width: "100%", padding: "13px 14px", border: "1px solid " + C.ltGray,
    fontFamily: "'Inter', sans-serif", fontSize: 15, color: C.black,
    outline: "none", boxSizing: "border-box", background: C.white,
  };

  return (
    <div style={{ background: C.off, minHeight: "100vh", paddingTop: 72 }}>
      {/* Hero */}
      <div style={{ background: C.black, padding: "56px 24px 48px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, letterSpacing: 4, color: C.red, display: "block", marginBottom: 10 }}>GRATIS TOOL</span>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px,6vw,72px)", color: C.white, lineHeight: 0.92, margin: "0 0 16px" }}>
            BADKAMER<br /><span style={{ color: C.red }}>RENOVATIE</span> CALCULATOR
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.65)", margin: 0, maxWidth: 500, lineHeight: 1.6 }}>
            Bereken in 2 minuten een realistische kostenraming voor uw badkamerrenovatie in Antwerpen en omgeving.
          </p>
        </div>
      </div>

      {/* Card */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 16px 80px" }}>
        <div style={{ background: C.white, borderTop: "4px solid " + C.red, padding: "clamp(24px, 5vw, 48px)" }}>

          {/* Progress */}
          <div style={{ display: "flex", gap: 6, marginBottom: 36 }}>
            {[1, 2, 3, 4].map(function (s) {
              return (
                <div key={s} style={{ flex: 1, height: 4, background: s <= step ? C.red : C.ltGray, transition: "background .3s" }} />
              );
            })}
          </div>

          {/* STEP 1 — SIZE */}
          {step === 1 && (
            <div>
              <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, color: C.red, marginBottom: 8 }}>STAP 1 VAN 4</p>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(26px,4vw,38px)", color: C.black, margin: "0 0 6px", lineHeight: 1 }}>HOE GROOT IS UW BADKAMER?</h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.gray, margin: "0 0 28px" }}>Meettip: lengte × breedte van de vloer</p>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 12 }}>
                <OptionCard id="klein" selected={size === "klein"} onClick={function () { setSize("klein"); setTimeout(function () { setStep(2); }, 250); }} img="/projects/calc-size-klein.webp" title="KLEIN" sub="Minder dan 4 m²" />
                <OptionCard id="middel" selected={size === "middel"} onClick={function () { setSize("middel"); setTimeout(function () { setStep(2); }, 250); }} img="/projects/calc-size-middel.webp" title="MIDDELGROOT" sub="4 tot 8 m²" />
                <OptionCard id="groot" selected={size === "groot"} onClick={function () { setSize("groot"); setTimeout(function () { setStep(2); }, 250); }} img="/projects/calc-size-groot.webp" title="GROOT" sub="Meer dan 8 m²" />
              </div>
            </div>
          )}

          {/* STEP 2 — TYPE */}
          {step === 2 && (
            <div>
              <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, color: C.red, marginBottom: 8 }}>STAP 2 VAN 4</p>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(26px,4vw,38px)", color: C.black, margin: "0 0 6px", lineHeight: 1 }}>WELK TYPE RENOVATIE?</h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.gray, margin: "0 0 28px" }}>Kies het niveau dat het beste past bij uw wens</p>
              <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: 12 }}>
                <OptionCard id="basis" selected={type === "basis"} onClick={function () { setType("basis"); setTimeout(function () { setStep(3); }, 250); }} img="/projects/calc-type-basis.webp"
                  title="BASIS" sub="Nieuwe tegels en sanitair, zelfde indeling" />
                <OptionCard id="volledig" selected={type === "volledig"} onClick={function () { setType("volledig"); setTimeout(function () { setStep(3); }, 250); }} img="/projects/calc-type-volledig.webp"
                  title="VOLLEDIG" sub="Complete renovatie, nieuwe indeling mogelijk" />
                <OptionCard id="luxe" selected={type === "luxe"} onClick={function () { setType("luxe"); setTimeout(function () { setStep(3); }, 250); }} img="/projects/calc-type-luxe.webp"
                  title="LUXE" sub="Premium afwerking, mortex of exclusieve tegels" />
              </div>
            </div>
          )}

          {/* STEP 3 — EXTRAS */}
          {step === 3 && (
            <div>
              <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, color: C.red, marginBottom: 8 }}>STAP 3 VAN 4</p>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(26px,4vw,38px)", color: C.black, margin: "0 0 6px", lineHeight: 1 }}>WELKE EXTRA'S WENST U?</h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.gray, margin: "0 0 24px" }}>Optioneel — selecteer wat op u van toepassing is</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 10 }}>
                {Object.keys(EXTRA_LABELS).map(function (k) {
                  var luxeIncluded = type === "luxe" && (k === "inloopdouche" || k === "mortex" || k === "maatwerk");
                  var restriction  = extraRestriction(k);

                  if (luxeIncluded) {
                    return (
                      <div key={k} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", background: "rgba(10,10,10,0.04)", borderLeft: "3px solid " + C.red, opacity: 0.6 }}>
                        <span style={{ width: 18, height: 18, background: C.red, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="white"><path d="M1 5l3 3 5-6" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </span>
                        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.black }}>
                          {EXTRA_LABELS[k]} <span style={{ fontSize: 11, color: C.red, fontWeight: 600 }}>INBEGREPEN</span>
                        </span>
                      </div>
                    );
                  }

                  if (restriction) {
                    return (
                      <div key={k} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 14px", background: "rgba(10,10,10,0.03)", opacity: 0.45, cursor: "not-allowed" }}>
                        <span style={{ width: 18, height: 18, border: "1.5px solid " + C.ltGray, background: C.white, flexShrink: 0, marginTop: 1 }} />
                        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.gray }}>
                          {EXTRA_LABELS[k]}
                          <span style={{ display: "block", fontSize: 11, color: C.gray, marginTop: 2 }}>{restriction}</span>
                        </span>
                      </div>
                    );
                  }

                  return (
                    <CheckBox key={k} id={k} label={EXTRA_LABELS[k]} checked={!!extras[k]} onChange={function () { toggleExtra(k); }} />
                  );
                })}
              </div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: C.gray, marginTop: 16, lineHeight: 1.5 }}>
                * Prijzen zijn richtprijzen inclusief arbeid en standaard materialen. Exacte prijs na gratis bezoek ter plaatse.
              </p>
            </div>
          )}

          {/* STEP 4 — FORM → price revealed after submit */}
          {step === 4 && status !== "done" && (
            <div>
              <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, color: C.red, marginBottom: 8 }}>STAP 4 VAN 4</p>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(26px,4vw,38px)", color: C.black, margin: "0 0 6px", lineHeight: 1 }}>UW GEGEVENS</h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.gray, margin: "0 0 24px", lineHeight: 1.6 }}>
                Vul uw gegevens in en ontvang direct uw <strong style={{ color: C.black }}>persoonlijke kostenraming</strong> plus een gratis offerte op maat.
              </p>
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 3, color: C.gray, display: "block", marginBottom: 6 }}>NAAM *</label>
                  <input required value={form.naam} onChange={function (e) { setForm(function (p) { return Object.assign({}, p, { naam: e.target.value }); }); }} style={inputStyle} placeholder="Uw naam" />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 3, color: C.gray, display: "block", marginBottom: 6 }}>TELEFOON *</label>
                  <div style={{ position: "relative" }}>
                    <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontFamily: "'Inter', sans-serif", fontSize: 14, color: "rgba(10,10,10,0.3)", pointerEvents: "none", userSelect: "none", zIndex: 1 }}>+32</span>
                    <input
                      required
                      type="tel"
                      value={form.telefoon}
                      onChange={function (e) { setPhoneError(false); setForm(function (p) { return Object.assign({}, p, { telefoon: e.target.value }); }); }}
                      style={Object.assign({}, inputStyle, { paddingLeft: 50, borderColor: phoneError ? C.red : inputStyle.borderColor })}
                      placeholder="4XX XX XX XX"
                    />
                  </div>
                  {phoneError && <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: C.red, margin: "4px 0 0" }}>Voer een geldig Belgisch nummer in (bv. 465 88 39 19)</p>}
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 11, letterSpacing: 3, color: C.gray, display: "block", marginBottom: 6 }}>POSTCODE *</label>
                  <input required value={form.bericht} onChange={function (e) { setForm(function (p) { return Object.assign({}, p, { bericht: e.target.value }); }); }} style={inputStyle} placeholder="bv. 2000" maxLength={10} />
                </div>
                {status === "error" && (
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.red, marginBottom: 12 }}>Er is iets misgegaan. Probeer opnieuw of bel ons op {PHONE_NUMBER}.</p>
                )}
                <button type="submit" disabled={status === "sending"} style={{ width: "100%", background: C.red, color: C.white, border: "none", cursor: "pointer", fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: 3, padding: "18px 24px", opacity: status === "sending" ? 0.7 : 1 }}>
                  {status === "sending" ? "BEREKENEN…" : "BEKIJK MIJN PRIJS →"}
                </button>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: C.gray, marginTop: 10, textAlign: "center" }}>
                  Geen verplichtingen. Wij contacteren u binnen 24 uur.
                </p>
              </form>
            </div>
          )}

          {/* SUCCESS — price revealed here */}
          {step === 4 && status === "done" && (
            <div style={{ padding: "8px 0" }}>
              <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 13, letterSpacing: 3, color: C.red, marginBottom: 8 }}>UW PERSOONLIJKE SCHATTING</p>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(28px,4vw,42px)", color: C.black, margin: "0 0 20px", lineHeight: 1 }}>AANVRAAG ONTVANGEN!</h2>
              {price && (
                <div style={{ background: C.black, padding: "28px 24px", marginBottom: 24 }}>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: 1, marginBottom: 6 }}>INDICATIEVE KOSTPRIJS</div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(28px,5vw,48px)", color: C.white, lineHeight: 1 }}>
                    {fmt(price.lo)} <span style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.55em" }}>tot</span> {fmt(price.hi)}
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 10, lineHeight: 1.5 }}>
                    Gebaseerd op: {size === "klein" ? "kleine badkamer" : size === "middel" ? "middelgrote badkamer" : "grote badkamer"} · {type === "basis" ? "basisrenovatie" : type === "volledig" ? "volledige renovatie" : "luxerenovatie"}
                    {Object.keys(extras).filter(function (k) { return extras[k]; }).length > 0 && " · " + Object.keys(extras).filter(function (k) { return extras[k]; }).map(function (k) { return EXTRA_LABELS[k]; }).join(", ")}
                  </div>
                </div>
              )}
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: C.gray, lineHeight: 1.7, margin: "0 0 24px" }}>
                Bedankt, {form.naam || "u"}! Wij contacteren u zo snel mogelijk voor een gratis bezoek ter plaatse en een exacte offerte op maat.
              </p>
              <button onClick={function () { navigate(PAGE_PATHS.projecten); }} style={{ background: C.black, color: C.white, border: "none", cursor: "pointer", fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, letterSpacing: 3, padding: "15px 32px" }}>
                BEKIJK ONZE PROJECTEN →
              </button>
            </div>
          )}

          {/* NAV BUTTONS */}
          {status !== "done" && (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 36, paddingTop: 24, borderTop: "1px solid " + C.ltGray }}>
              {step > 1
                ? <button onClick={function () { setStep(step - 1); }} style={{ background: "transparent", color: C.black, border: "1px solid " + C.ltGray, cursor: "pointer", fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, letterSpacing: 3, padding: "13px 28px" }}>← VORIGE</button>
                : <div />
              }
              {step < TOTAL_STEPS && (
                <button
                  onClick={function () { setStep(step + 1); }}
                  disabled={(step === 1 && !size) || (step === 2 && !type)}
                  style={{ background: C.red, color: C.white, border: "none", cursor: "pointer", fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, letterSpacing: 3, padding: "13px 28px", opacity: ((step === 1 && !size) || (step === 2 && !type)) ? 0.4 : 1 }}
                >
                  VOLGENDE →
                </button>
              )}
            </div>
          )}
        </div>

        {/* Trust badges */}
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center", padding: "24px 0", borderTop: "1px solid " + C.ltGray, marginTop: 2 }}>
          {["✓ Vaste prijs", "✓ Gratis adviesgesprek", "✓ Geen verborgen kosten", "✓ Erkend renovatiebedrijf"].map(function (t) {
            return <span key={t} style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: C.gray }}>{t}</span>;
          })}
        </div>
      </div>

      {/* SEO content — invisible except JSON-LD */}
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 16px 0" }}>

      </div>

      {/* JSON-LD FAQ schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "Wat kost een kleine badkamerrenovatie?", "acceptedAnswer": { "@type": "Answer", "text": "Een kleine badkamer (minder dan 4 m²) renoveren kost tussen €4.500 en €15.000, afhankelijk van het type renovatie. Een basisrenovatie start vanaf €4.500. Voor een luxe afwerking met mortex rekent u op €12.000 tot €15.000." } },
          { "@type": "Question", "name": "Wat kost een mortex badkamer?", "acceptedAnswer": { "@type": "Answer", "text": "Een mortex afwerking kost €2.800 tot €3.800 extra. Voor een volledige mortex badkamer rekent u op €13.000 tot €27.000 afhankelijk van de grootte." } },
          { "@type": "Question", "name": "Hoe lang duurt een badkamerrenovatie?", "acceptedAnswer": { "@type": "Answer", "text": "Een volledige badkamerrenovatie duurt gemiddeld 1 tot 3 weken. Reno Rangers werkt met een vaste planning die vooraf op papier wordt vastgelegd." } },
          { "@type": "Question", "name": "Werkt Reno Rangers in heel Antwerpen en omgeving?", "acceptedAnswer": { "@type": "Answer", "text": "Ja, wij renoveren badkamers in Antwerpen, Merksem, Bornem, Londerzeel, Mechelen, Schoten, Kapellen, Brasschaat, Sint-Niklaas, Lier, Duffel en omliggende gemeenten." } },
          { "@type": "Question", "name": "Hoe vraag ik een gratis offerte aan?", "acceptedAnswer": { "@type": "Answer", "text": "Gebruik de gratis badkamercalculator, vul naam en telefoonnummer in en klik op Bekijk mijn prijs. Wij contacteren u binnen 24 uur." } },
          { "@type": "Question", "name": "Hoeveel kost een badkamerrenovatie in Antwerpen?", "acceptedAnswer": { "@type": "Answer", "text": "In Antwerpen kost een badkamerrenovatie gemiddeld €7.500 tot €27.000, afhankelijk van grootte en afwerking. Kleine badkamer renoveren in Antwerpen start vanaf €4.500. Reno Rangers werkt in alle Antwerpse districten." } },
          { "@type": "Question", "name": "Hoeveel kost een badkamerrenovatie in Mechelen en omgeving?", "acceptedAnswer": { "@type": "Answer", "text": "Een badkamerrenovatie in Mechelen, Willebroek of Bonheiden kost tussen €4.500 en €42.000. Reno Rangers hanteert vaste tarieven in de regio Mechelen, identiek aan die in Antwerpen." } },
          { "@type": "Question", "name": "Wat kost een badkamerrenovatie per m²?", "acceptedAnswer": { "@type": "Answer", "text": "Een badkamerrenovatie kost gemiddeld €750 tot €2.500 per m². Basisrenovatie: €750–€1.200/m². Volledige renovatie: €1.200–€1.800/m². Luxe afwerking met mortex: €1.800–€2.500/m²." } },
          { "@type": "Question", "name": "Wat is inbegrepen in een totale badkamerrenovatie bij Reno Rangers?", "acceptedAnswer": { "@type": "Answer", "text": "Een totale badkamerrenovatie bij Reno Rangers omvat sloop, loodgieterswerk, elektriciteit, tegelwerk, plaatsing sanitair en meubels, schilderwerk en afwerking — alles uit één hand met vaste prijsafspraak." } },
          { "@type": "Question", "name": "Hoeveel kost een badkamerrenovatie in Bornem, Londerzeel of omgeving?", "acceptedAnswer": { "@type": "Answer", "text": "In Bornem, Londerzeel, Putte en Duffel rekent Reno Rangers dezelfde tarieven. Een volledige renovatie van een middelgrote badkamer kost €13.000–€16.000." } },
        ],
      }) }} />
    </div>
  );
}

function NotFound() {
  var navigate = useNavigate();

  return (
    <section style={{ paddingTop: 72, minHeight: "70vh", background: C.off }}>
      <div style={{ background: C.black, padding: "76px 0 56px" }}>
        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 32px" }}>
          <Reveal>
            <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, letterSpacing: 4, color: C.red }}>404</span>
            <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: "clamp(46px,6vw,84px)", color: C.white, lineHeight: .9, margin: "10px 0" }}>
              PAGINA <span style={{ color: C.red }}>NIET GEVONDEN</span>
            </h1>
          </Reveal>
        </div>
      </div>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "48px 32px" }}>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 16, color: C.gray, margin: "0 0 22px", lineHeight: 1.7 }}>
          De pagina die u zoekt bestaat niet of is verplaatst.
        </p>
        <button
          onClick={function () { navigate(PAGE_PATHS.home); }}
          style={{ background: C.red, color: C.white, border: "none", cursor: "pointer", fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, letterSpacing: 3, padding: "16px 32px" }}
        >
          TERUG NAAR HOME
        </button>
      </div>
    </section>
  );
}

/* ══════════════════════════════════
   APP ROOT
   ══════════════════════════════════ */
export default function App() {
  var location = useLocation();
  var isStandaloneLanding = normalizePathname(location.pathname) === normalizePathname(PAGE_PATHS.landing);

  return (
    <div style={{ background: C.white, minHeight: "100vh" }}>
      <style>{globalCSS}</style>
      <RouteEffects />
      {!isStandaloneLanding && <CookieConsentBanner />}
      {!isStandaloneLanding && <Nav />}
      <Routes>
        <Route path={PAGE_PATHS.home} element={<Home />} />
        <Route path={PAGE_PATHS.landing} element={<BadkamerLandingStaticPage />} />
        <Route path={PAGE_PATHS.over} element={<Over />} />
        <Route path={PAGE_PATHS.diensten} element={<Diensten />} />
        <Route path={PAGE_PATHS.contact} element={<Contact />} />
        <Route path={PAGE_PATHS.projecten} element={<Projecten />} />
        <Route path="/projecten/:slug" element={<ProjectDetail />} />
        <Route path={PAGE_PATHS.blog} element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path={PAGE_PATHS.privacy} element={<Privacy />} />
        <Route path={PAGE_PATHS.architecten} element={<ArchitectenPartner />} />
        <Route path={PAGE_PATHS.calculator} element={<BadkamerCalculator />} />
        <Route path={PAGE_PATHS.partners} element={<Partners />} />
        <Route path="/over" element={<Navigate to={PAGE_PATHS.over} replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isStandaloneLanding && <Foot />}
      {!isStandaloneLanding && <FloatBtns />}
    </div>
  );
}
