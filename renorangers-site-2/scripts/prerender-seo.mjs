import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const { render } = await import(pathToFileURL(path.resolve('.ssr/entry-server.js')).href);

const dist = path.resolve('dist');
const indexPath = path.join(dist, 'index.html');
if (!fs.existsSync(indexPath)) throw new Error(`Missing Vite output: ${indexPath}`);

const baseHtml = fs.readFileSync(indexPath, 'utf8');
const origin = 'https://www.renorangers.be';
const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function stripUnverifiedSearchAction(html) {
  return html.replace(/\s*<!-- JSON-LD: WebSite \+ SearchAction -->[\s\S]*?<script type="application\/ld\+json">[\s\S]*?"potentialAction"[\s\S]*?<\/script>/i, '');
}

// The registered business address (Sint-Pieters-Leeuw) differs from the
// marketed Antwerpen service area, so address/geo are stripped rather than
// published as if the business were physically located in Antwerpen.
function stripUnverifiedBusinessFacts(html) {
  return html.replace(/\s*"address"\s*:\s*\{[\s\S]*?\}\s*,\s*"geo"\s*:\s*\{[\s\S]*?\}\s*,/i, '');
}

// The FAQPage JSON-LD only matches the visible FAQ accordion on the bathroom-cost
// blog post. Strip it from every other route so structured data never claims
// content that isn't actually visible on that page.
const FAQ_PAGE_ROUTE = '/blog/wat-kost-badkamerrenovatie-antwerpen-2026';
function stripFaqPageExceptRoute(html, route) {
  if (route === FAQ_PAGE_ROUTE) return html;
  return html.replace(/\s*<!-- JSON-LD: FAQPage[\s\S]*?-->[\s\S]*?<script type="application\/ld\+json">[\s\S]*?"@type":\s*"FAQPage"[\s\S]*?<\/script>/i, '');
}

// Shared link sets
const mainLinks = [
  { href: '/', text: 'Home' },
  { href: '/diensten', text: 'Diensten' },
  { href: '/projecten', text: 'Projecten' },
  { href: '/over-ons', text: 'Over Ons' },
  { href: '/contact', text: 'Contact' },
  { href: '/blog', text: 'Blog' },
];

const projectLinks = [
  { href: '/projecten/badkamerrenovatie-antwerpen', text: 'WC Renovatie Antwerpen' },
  { href: '/projecten/mortex-badkamer-merksem', text: 'Mortex Badkamer Merksem' },
  { href: '/projecten/mortex-badkamer-antwerpen', text: 'Mortex Badkamer Antwerpen' },
  { href: '/projecten/mortex-badkamer-bornem', text: 'Mortex Badkamer Bornem' },
  { href: '/projecten/mortex-toilet-bornem', text: 'Mortex Toilet Bornem' },
  { href: '/projecten/volledige-badkamer-antwerpen', text: 'Volledige Badkamerrenovatie Antwerpen' },
  { href: '/projecten/badkamer-paars-meubel-merksem', text: 'Badkamer Paars Meubel Merksem' },
  { href: '/projecten/keukenrenovatie-antwerpen', text: 'Keukenrenovatie Antwerpen' },
  { href: '/projecten/living-binnenafwerking-antwerpen', text: 'Living & Binnenafwerking Antwerpen' },
  { href: '/projecten/badkamerrenovatie-londerzeel', text: 'Badkamerrenovatie Londerzeel' },
];

const blogLinks = [
  { href: '/blog/mortex-vs-tegels-wat-kiezen', text: 'Mortex of tegels: wat kiest u voor uw badkamer?' },
  { href: '/blog/subsidies-renovatie-antwerpen-2026', text: 'Subsidies voor renovatie in Antwerpen in 2026' },
  { href: '/blog/hoe-lang-duurt-badkamerrenovatie', text: 'Hoe lang duurt een badkamerrenovatie?' },
  { href: '/blog/badkamerrenovatie-kostprijs-per-m2', text: 'Badkamerrenovatie kostprijs per m²' },
  { href: '/blog/wat-kost-badkamerrenovatie-antwerpen-2026', text: 'Wat kost een badkamerrenovatie in Antwerpen?' },
  { href: '/blog/totaalrenovatie-alles-wat-u-moet-weten', text: 'Totaalrenovatie: alles wat u moet weten' },
  { href: '/blog/trends-binnenafwerking-belgische-woningen-2026', text: 'Trends in binnenafwerking 2026' },
  { href: '/blog/hoe-juiste-renovatie-aannemer-kiezen', text: 'Hoe kiest u de juiste renovatie-aannemer?' },
];

const routes = [
  {
    route: '/',
    title: 'Renovatiebedrijf & Aannemer Antwerpen | Reno Rangers',
    description: 'Renovatiebedrijf Antwerpen voor renovatie: totaalrenovatie, badkamerrenovatie & binnenafwerking. Vaste prijs, één aanspreekpunt. Gratis offerte.',
    h1: 'Renovatiebedrijf Antwerpen — Aannemer voor Renovatie',
    bodyText: 'Reno Rangers is uw renovatiebedrijf Antwerpen en aannemer voor renovatie in Antwerpen en omgeving. Wij zijn gespecialiseerd in badkamerrenovatie, totaalrenovatie en kwalitatieve binnenafwerking. Met één aanspreekpunt, een vaste prijs en een duidelijke planning bezorgen wij u een zorgeloze renovatie-ervaring. Onze vakmensen werken nauwkeurig en respecteren altijd de afgesproken deadline. Of u nu een badkamer wilt vernieuwen, een volledige woning wilt aanpakken of enkel de binnenafwerking wilt verbeteren — Reno Rangers staat voor u klaar als aannemer renovatie Antwerpen. Vraag vandaag nog gratis een offerte aan.',
    links: [...mainLinks, ...projectLinks.slice(0, 3), ...projectLinks.slice(-4), ...blogLinks.slice(0, 2),
      { href: 'https://www.antwerpen.be', text: 'Stad Antwerpen' },
      { href: 'https://www.mijnverbouwpremie.be', text: 'Verbouwpremie aanvragen' },
    ],
  },
  {
    route: '/badkamerrenovatie-antwerpen',
    title: 'Badkamerrenovatie Antwerpen | Reno Rangers',
    description: 'Badkamerrenovatie in Antwerpen door Reno Rangers. Eén aanspreekpunt, vaste prijs en duidelijke planning. Vraag gratis een offerte aan voor uw badkamer.',
    h1: 'Badkamerrenovatie in Antwerpen',
    bodyText: 'Reno Rangers verzorgt volledige badkamerrenovaties in Antwerpen en omgeving. Van de sloop van uw oude badkamer tot de oplevering van een nieuwe, strakke ruimte — wij regelen alles. U heeft één aanspreekpunt, betaalt een vaste prijs en weet vooraf precies wat de planning is. Wij plaatsen nieuwe tegels, sanitair, douches, wastafels en meubels. Onze aanpak is efficiënt, netjes en kwalitatief. Vraag gratis een offerte aan voor uw badkamerrenovatie.',
    links: [...mainLinks, ...projectLinks.slice(0, 4),
      { href: 'https://www.mijnverbouwpremie.be', text: 'Premie aanvragen' },
      { href: 'https://energiesparen.be', text: 'Energiepremies' },
    ],
  },
  {
    route: '/diensten',
    title: 'Totaalrenovatie & Renovatiediensten Antwerpen | Reno Rangers',
    description: 'Totaalrenovatie Antwerpen voor woning of appartement: badkamerrenovatie en binnenafwerking door Reno Rangers. Vaste prijs, één aanspreekpunt.',
    h1: 'Totaalrenovatie Antwerpen',
    bodyText: 'Reno Rangers biedt een breed aanbod aan renovatiediensten in Antwerpen en omgeving, voor zowel een woning als een appartement. Onze hoofddiensten zijn badkamerrenovatie, totaalrenovatie en hoogwaardige binnenafwerking. Ook voor een appartement dat u wilt verhuren of een investeringspand dat u wilt doorverkopen, nemen wij de volledige renovatie uit handen — met dezelfde vaste prijs, één aanspreekpunt en transparante planning als bij elke andere opdracht. Wij nemen de volledige coördinatie op ons, van ontwerp tot oplevering. Neem contact op voor een gratis offerte.',
    links: [...mainLinks, ...projectLinks.slice(0, 3),
      { href: '/', text: 'Renovatiebedrijf Antwerpen' },
      { href: '/badkamerrenovatie-antwerpen', text: 'Badkamerrenovatie Antwerpen' },
      { href: '/blog/hoe-juiste-renovatie-aannemer-kiezen', text: 'Hoe kiest u de juiste renovatie-aannemer?' },
      { href: '/blog/totaalrenovatie-alles-wat-u-moet-weten', text: 'Totaalrenovatie: alles wat u moet weten' },
      { href: '/projecten/keukenrenovatie-antwerpen', text: 'Keukenrenovatie Antwerpen' },
      { href: '/projecten/living-binnenafwerking-antwerpen', text: 'Living & Binnenafwerking Antwerpen' },
      { href: 'https://energiesparen.be', text: 'Energiebesparende renovatie' },
      { href: 'https://www.mijnverbouwpremie.be', text: 'Verbouwpremie' },
    ],
  },
  {
    route: '/projecten',
    title: 'Projecten | Reno Rangers Antwerpen',
    description: 'Bekijk gerealiseerde projecten van Reno Rangers in Antwerpen: badkamerrenovaties, keukenrenovaties, mortex afwerkingen en totaalrenovaties.',
    h1: 'Gerealiseerde Renovatieprojecten van Reno Rangers',
    bodyText: 'Reno Rangers heeft in Antwerpen en omgeving talrijke renovatieprojecten succesvol afgerond. Bekijk onze portfolio van badkamerrenovaties, keukenrenovaties, mortex afwerkingen en binnenafwerking. Elk project toont ons vakmanschap en onze nette uitvoering. Van kleine badkamerverbouwingen in Merksem tot volledige appartementsrenovaties in Antwerpen. Laat u inspireren door onze voor-en-na foto\'s en neem contact op voor uw eigen renovatieproject.',
    links: [...mainLinks, ...projectLinks,
      { href: '/', text: 'Aannemer renovatie Antwerpen' },
      { href: '/aannemer-voor-architecten', text: 'Uitvoeringspartner voor Architecten' },
      { href: 'https://www.antwerpen.be', text: 'Stad Antwerpen' },
    ],
  },
  {
    route: '/contact',
    title: 'Contact | Reno Rangers Antwerpen',
    description: 'Neem contact op met Reno Rangers voor een gratis offerte of advies over uw renovatieproject in Antwerpen. Wij reageren binnen 24 uur op uw aanvraag.',
    h1: 'Neem Contact op met Reno Rangers',
    bodyText: 'Heeft u een renovatieproject gepland in Antwerpen of omgeving? Neem contact op met Reno Rangers voor een gratis en vrijblijvende offerte. Wij zijn bereikbaar via ons contactformulier, per telefoon of e-mail. Onze adviseurs luisteren naar uw wensen en bezorgen u een duidelijke offerte op maat. Wij reageren altijd binnen 24 uur. Reno Rangers werkt in Antwerpen, Merksem, Berchem, Wilrijk, Borgerhout, Londerzeel en omgeving.',
    links: [...mainLinks,
      { href: 'https://www.antwerpen.be', text: 'Stad Antwerpen' },
      { href: 'https://www.mijnverbouwpremie.be', text: 'Verbouwpremie aanvragen' },
    ],
  },
  {
    route: '/over-ons',
    title: 'Over Ons | Reno Rangers Renovatiebedrijf Antwerpen',
    description: 'Leer Reno Rangers kennen: renovatieaannemer in Antwerpen met focus op vakmanschap en klanttevredenheid. Eén aanspreekpunt voor uw renovatie.',
    h1: 'Over Reno Rangers — Uw Renovatieaannemer in Antwerpen',
    bodyText: 'Reno Rangers is een gedreven renovatiebedrijf gevestigd in Antwerpen. Ons team bestaat uit ervaren vakmensen met passie voor kwaliteit en afwerking. Wij geloven in eerlijke communicatie, een vaste prijs en een efficiënte aanpak. Bij elke renovatie is er één aanspreekpunt dat verantwoordelijkheid neemt van begin tot einde. Onze klanten waarderen onze proactieve communicatie, netheid op de werf en de kwaliteit van het eindresultaat. Wij werken ook als uitvoeringspartner samen met architecten en interieurarchitecten op basis van hun tekeningen en planning. Vertrouw op Reno Rangers voor uw volgende renovatieproject.',
    links: [...mainLinks, ...projectLinks.slice(0, 3),
      { href: '/', text: 'Renovatiebedrijf Antwerpen' },
      { href: '/aannemer-voor-architecten', text: 'Aannemer voor Architecten & Interieurarchitecten' },
      { href: 'https://kbopub.economie.fgov.be', text: 'KBO Bedrijfsinformatie' },
    ],
  },
  {
    route: '/blog',
    title: 'Blog | Reno Rangers Renovatietips',
    description: 'Lees renovatietips van Reno Rangers over badkamerrenovatie, totaalrenovatie en binnenafwerking. Praktisch advies voor uw renovatie in Antwerpen.',
    h1: 'Renovatietips en Informatie van Reno Rangers',
    bodyText: 'De blog van Reno Rangers staat vol met nuttige informatie voor iedereen die een renovatie plant. Lees over de kostprijs van een badkamerrenovatie in Antwerpen, ontdek de nieuwste trends in binnenafwerking en leer hoe u de juiste renovatie-aannemer kiest. Wij delen onze expertise om u te helpen de juiste keuzes te maken voor uw renovatieproject. Bekijk onze artikelen en neem contact op als u vragen heeft.',
    links: [...mainLinks, ...blogLinks,
      { href: 'https://energiesparen.be', text: 'Energiepremies' },
    ],
  },
  {
    route: '/aannemer-voor-architecten',
    title: 'Uitvoeringspartner voor Architecten Antwerpen | Reno Rangers',
    description: 'Reno Rangers — uitvoeringspartner voor architecten in Antwerpen. Uitvoering per tekening, één aanspreekpunt en duidelijke coördinatie.',
    h1: 'Uitvoeringspartner voor Architecten en Interieurarchitecten in Antwerpen',
    bodyText: 'Reno Rangers werkt als uitvoerende aannemer samen met architecten en interieurarchitecten in Antwerpen en omgeving (ongeveer 25 km), op basis van de tekeningen en specificaties die zij aanleveren. Wij coördineren de uitvoering op de werf via één vast aanspreekpunt, stemmen de planning af op de projecttijdlijn en leveren op volgens de afgesproken specificaties. Dit geldt voor totaalrenovaties, badkamerrenovaties en binnenafwerking van woningen en appartementen, in opdracht van de klant van de architect of interieurarchitect. Neem contact op om een project te bespreken.',
    links: [...mainLinks, ...projectLinks.slice(0, 3),
      { href: '/over-ons', text: 'Over Reno Rangers' },
      { href: 'https://kbopub.economie.fgov.be', text: 'KBO Bedrijfsinformatie' },
    ],
  },
  {
    route: '/badkamercalculator',
    title: 'Badkamerrenovatie Kostprijs Calculator 2026 | Reno Rangers',
    description: 'Bereken gratis de kostprijs van uw badkamerrenovatie in Antwerpen. Van €4.500 tot €42.000 — uw persoonlijke schatting op maat in 2 minuten.',
    h1: 'Badkamerrenovatie Kostprijs Berekenen — Gratis Calculator 2026',
    bodyText: 'Wat kost een badkamerrenovatie in België? Gebruik onze gratis badkamercalculator en ontdek de kostprijs van uw renovatie. Reno Rangers werkt in Antwerpen, Merksem, Hoboken, Wilrijk, Berchem, Deurne, Ekeren, Schoten, Kapellen, Brasschaat, Mechelen, Willebroek, Bornem, Londerzeel, Putte, Duffel, Rumst, Lier, Sint-Niklaas en omliggende gemeenten. Hoeveel kost een badkamerrenovatie in Antwerpen? Een kleine badkamerrenovatie start in Antwerpen vanaf €4.500 voor een basisrenovatie. Een volledige badkamerrenovatie van een middelgrote badkamer kost gemiddeld €13.000 tot €16.000. Hoeveel kost een badkamerrenovatie in Mechelen? Dezelfde tarieven als in Antwerpen: €4.500 tot €42.000. Hoeveel kost badkamerrenovatie in Bornem? Een volledige renovatie kost €13.000–€16.000. Badkamerrenovatie kostprijs per m² ligt tussen €750 en €2.500 afhankelijk van het type afwerking. Badkamer verbouwen budget: basisrenovatie €750–€1.200/m², volledige renovatie €1.200–€1.800/m², luxe mortex afwerking €1.800–€2.500/m². Wat kost een mortex badkamer? Wat kost een inloopdouche plaatsen? Wat kost vloerverwarming in de badkamer? Wat kost een douche plaatsen? Complete badkamerrenovatie offerte aanvragen — gratis bezoek ter plaatse binnen 24 uur. Sanitair plaatsen prijs Antwerpen, tegels leggen badkamer prijs, badkamer verbouwen kleine badkamer kosten 2026.',
    links: [
      { href: '/', text: 'Home' },
      { href: '/diensten', text: 'Badkamerrenovatie diensten' },
      { href: '/contact', text: 'Gratis offerte aanvragen' },
      { href: '/projecten', text: 'Gerealiseerde projecten' },
      { href: '/blog/wat-kost-badkamerrenovatie-antwerpen-2026', text: 'Wat kost badkamerrenovatie 2026' },
      { href: '/projecten/mortex-badkamer-bornem', text: 'Mortex badkamer Bornem' },
    ],
  },
  {
    route: '/privacybeleid',
    title: 'Privacybeleid | Reno Rangers',
    description: 'Lees het privacybeleid van Reno Rangers. Wij verwerken uw persoonsgegevens veilig en conform de Belgische en Europese privacywetgeving (AVG/GDPR).',
    h1: 'Privacybeleid van Reno Rangers',
    bodyText: 'Reno Rangers respecteert uw privacy en verwerkt uw persoonsgegevens zorgvuldig conform de Belgische en Europese wetgeving, inclusief de Algemene Verordening Gegevensbescherming (AVG of GDPR). Wij verzamelen enkel de gegevens die noodzakelijk zijn voor het verwerken van uw offerteaanvraag of contactopname. Uw gegevens worden niet gedeeld met derden zonder uw toestemming. U heeft het recht op inzage, correctie en verwijdering van uw persoonsgegevens. Neem contact op voor vragen over uw privacy.',
    links: [{ href: '/', text: 'Home' }, { href: '/contact', text: 'Contact' }, { href: '/diensten', text: 'Diensten' }],
  },
  // ── PROJECT DETAIL PAGES ──
  {
    route: '/projecten/badkamerrenovatie-antwerpen',
    title: 'WC Renovatie Antwerpen | Reno Rangers Project',
    description: 'WC renovatie Antwerpen: van verouderde toiletruimte naar strakke moderne afwerking met nieuw sanitair en tijdloze tegels. Project door Reno Rangers.',
    h1: 'WC Renovatie in Antwerpen — Project door Reno Rangers',
    bodyText: 'Bij dit project in Antwerpen renoveerde Reno Rangers een verouderde toiletruimte volledig. De bestaande tegels, sanitair en leidingwerk werden vervangen door nieuwe, kwalitatieve materialen. De klant kreeg een strakke, lichte WC-ruimte met modern toilet, fonteintje en waterdichte afwerking. Reno Rangers verzorgde de volledige uitvoering van sloop tot sleuteloverdracht. Bekijk de voor-en-na foto\'s en vraag een offerte aan voor uw eigen WC renovatie. Op zoek naar een volledige badkamerrenovatie in Antwerpen in plaats van een WC-renovatie? Bekijk onze badkamerrenovatiediensten.',
    links: [
      ...mainLinks,
      ...projectLinks.filter(l => l.href !== '/projecten/badkamerrenovatie-antwerpen'),
      { href: '/diensten', text: 'Badkamerrenovatiediensten Antwerpen' },
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://www.mijnverbouwpremie.be', text: 'Verbouwpremie' },
    ],
  },
  {
    route: '/projecten/mortex-badkamer-merksem',
    title: 'Mortex Badkamer Merksem | Reno Rangers Project',
    description: 'Mortex badkamer Merksem door Reno Rangers: van witte badkamer naar luxueuze designbadkamer met zwarte accenten en inloopdouche. Bekijk voor en na.',
    h1: 'Mortex Badkamer in Merksem — Project door Reno Rangers',
    bodyText: 'In Merksem transformeerde Reno Rangers een gewone witte badkamer naar een sfeervolle mortex designbadkamer. De klant koos voor donkergrijs mortex op wanden en vloer, gecombineerd met een inloopdouche, zwart sanitair en een ronde LED spiegel. Ook de aparte toiletruimte werd volledig afgewerkt in mortex met zwarte accenten. Een complete transformatie naar een luxueuze, hotelachtige badkamer. Vraag een offerte aan voor uw mortex badkamer.',
    links: [
      ...mainLinks,
      ...projectLinks.filter(l => l.href !== '/projecten/mortex-badkamer-merksem'),
      { href: '/blog/mortex-vs-tegels-wat-kiezen', text: 'Mortex vs tegels vergelijken' },
      { href: '/blog/badkamerrenovatie-kostprijs-per-m2', text: 'Kostprijs per m²' },
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://energiesparen.be', text: 'Energiepremies' },
    ],
  },
  {
    route: '/projecten/mortex-badkamer-antwerpen',
    title: 'Mortex Badkamer Antwerpen | Reno Rangers Project',
    description: 'Mortex badkamer Antwerpen: vrijstaand bad, LED spiegel en beige afwerking met zwarte accenten. Project Reno Rangers.',
    h1: 'Mortex Badkamer in Antwerpen — Project door Reno Rangers',
    bodyText: 'Voor een klant in Antwerpen realiseerde Reno Rangers een tijdloze mortex badkamer in warme beige tinten. Wanden en vloer zijn volledig bekleed met mortex, gecombineerd met een vrijstaand bad en mat zwart sanitair. Een organisch gevormde LED spiegel en ingebouwde verlichtingsniche maken de afwerking af. Een badkamer die rust, warmte en luxe uitstraalt. Neem contact op voor uw eigen mortex renovatie in Antwerpen.',
    links: [
      ...mainLinks,
      ...projectLinks.filter(l => l.href !== '/projecten/mortex-badkamer-antwerpen'),
      { href: '/blog/mortex-vs-tegels-wat-kiezen', text: 'Mortex vs tegels vergelijken' },
      { href: '/blog/badkamerrenovatie-kostprijs-per-m2', text: 'Kostprijs per m²' },
      { href: '/diensten', text: 'Badkamerrenovatiediensten' },
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://www.antwerpen.be', text: 'Stad Antwerpen' },
    ],
  },
  {
    route: '/projecten/volledige-badkamer-antwerpen',
    title: 'Volledige Badkamerrenovatie Antwerpen | Reno Rangers',
    description: 'Volledige badkamerrenovatie Antwerpen met donkere tegels en maatwerk. Reno Rangers leverde een luxueuze, tijdloze afwerking. Bekijk voor en na.',
    h1: 'Volledige Badkamerrenovatie in Antwerpen — Project door Reno Rangers',
    bodyText: 'Reno Rangers realiseerde een volledige badkamerrenovatie in Antwerpen met donkere wandtegels en vloertegels in visgraatpatroon. Maatwerk meubilair, een ruime inloopdouche met regensproeier en op maat gemaakte spiegels completeren de luxueuze afwerking. De verouderde badkamer werd volledig gesloopt en heropgebouwd. Het resultaat is een tijdloze, elegante badkamer die het dagelijkse comfort aanzienlijk verhoogt.',
    links: [
      ...mainLinks,
      ...projectLinks.filter(l => l.href !== '/projecten/volledige-badkamer-antwerpen'),
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://www.mijnverbouwpremie.be', text: 'Verbouwpremie aanvragen' },
    ],
  },
  {
    route: '/projecten/badkamer-paars-meubel-merksem',
    title: 'Badkamer met Paars Meubel Merksem | Reno Rangers',
    description: 'Badkamerrenovatie Merksem met uniek paars meubel als blikvanger. Reno Rangers realiseerde een karaktervolle badkamer volledig op maat van de klant.',
    h1: 'Badkamer met Paars Meubel in Merksem — Project door Reno Rangers',
    bodyText: 'Voor een klant in Merksem renoveerde Reno Rangers een badkamer met een uniek en persoonlijk karakter. Het paarse badkamermeubel is de absolute blikvanger en geeft de ruimte een eigen identiteit. Bijpassende wandtegels, vloer en verlichting werden zorgvuldig afgestemd op de gekozen stijl. Reno Rangers toont dat een badkamer niet standaard hoeft te zijn — karakter en kwaliteit gaan perfect samen. Bekijk ons project en vraag uw eigen offerte aan.',
    links: [
      ...mainLinks,
      ...projectLinks.filter(l => l.href !== '/projecten/badkamer-paars-meubel-merksem'),
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://energiesparen.be', text: 'Energiepremies' },
    ],
  },
  {
    route: '/projecten/keukenrenovatie-antwerpen',
    title: 'Keukenrenovatie Antwerpen | Reno Rangers Project',
    description: 'Keukenrenovatie Antwerpen door Reno Rangers: maatwerk kasten, nieuwe indeling en moderne afwerking. Van gedateerde keuken naar functionele kookruimte.',
    h1: 'Keukenrenovatie in Antwerpen — Project door Reno Rangers',
    bodyText: 'Reno Rangers renoveerde een volledige keuken in Antwerpen voor een klant die meer functionaliteit en een frisse uitstraling wou. De bestaande keuken werd volledig gesloopt en heropgebouwd met maatwerk kasten, een nieuw werkblad, moderne inbouwapparatuur en vernieuwd tegelwerk. De nieuwe indeling biedt meer werkruimte en betere opberging. Het resultaat is een moderne, praktische keuken die perfect aansluit bij de levensstijl van de klant.',
    links: [
      ...mainLinks,
      ...projectLinks.filter(l => l.href !== '/projecten/keukenrenovatie-antwerpen'),
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://www.mijnverbouwpremie.be', text: 'Verbouwpremie' },
    ],
  },
  {
    route: '/projecten/living-binnenafwerking-antwerpen',
    title: 'Living & Binnenafwerking Antwerpen | Reno Rangers',
    description: 'Living en binnenafwerking gerenoveerd Antwerpen: gladde muren, nieuwe vloer en frisse afwerking door Reno Rangers. Strakke woonruimte van hoge kwaliteit.',
    h1: 'Living & Binnenafwerking in Antwerpen — Project door Reno Rangers',
    bodyText: 'Bij een volledig appartement in Antwerpen verzorgde Reno Rangers ook de renovatie van de living en binnenafwerking. Muren werden gladgepleisterd en geschilderd, een nieuwe vloer werd gelegd over de volledige woonruimte en plinten, deuromlijstingen en binnendeuren werden vernieuwd. Plafondafwerking en ingebouwde verlichting zorgen voor een afgewerkt geheel. Het resultaat is een frisse, strakke woonruimte die rust en kwaliteit uitstraalt.',
    links: [
      ...mainLinks,
      ...projectLinks.filter(l => l.href !== '/projecten/living-binnenafwerking-antwerpen'),
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://www.antwerpen.be', text: 'Stad Antwerpen' },
    ],
  },
  {
    route: '/projecten/mortex-toilet-bornem',
    title: 'Mortex Toilet Bornem | Reno Rangers Project',
    description: 'Mortex toilet Bornem door Reno Rangers: beige mortex met mat zwart wand-WC, ronde opzetwastafel en eiken meubel. Bekijk voor en na.',
    h1: 'Mortex Toilet in Bornem — Project door Reno Rangers',
    bodyText: 'In Bornem renoveerde Reno Rangers een verouderde toiletruimte met witte metro tegels naar een strakke beige mortex ruimte. Een mat zwart wand-WC met ingebouwde stortbak en zwarte bedieningsplaat, een compact eiken meubel met ronde zwarte opzetwastafel en een ronde LED spiegel maken het geheel af. Inbouwspots in het plafond zorgen voor sfeervolle verlichting. De toiletruimte sluit perfect aan bij de bijhorende mortex badkamer in Bornem.',
    links: [
      ...mainLinks,
      ...projectLinks.filter(l => l.href !== '/projecten/mortex-toilet-bornem'),
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://www.mijnverbouwpremie.be', text: 'Verbouwpremie aanvragen' },
    ],
  },
  {
    route: '/projecten/badkamerrenovatie-londerzeel',
    title: 'Badkamerrenovatie Londerzeel | Reno Rangers Project',
    description: 'Badkamerrenovatie Londerzeel door Reno Rangers: van verouderde badkamer naar lichte, moderne ruimte met nieuw sanitair. Bekijk voor en na.',
    h1: 'Badkamerrenovatie in Londerzeel — Project door Reno Rangers',
    bodyText: 'In Londerzeel renoveerde Reno Rangers een badkamer die toe was aan een volledige make-over. De verouderde indeling werd volledig aangepakt met nieuwe leidingen, lichte wandtegels en vloertegels en modern sanitair. Een nieuwe douche, wasmeubel en toilet werden geplaatst met aandacht voor waterdichtheid en duurzaamheid. Het resultaat is een heldere, ruimtevoelende badkamer die de klant dagelijks met plezier gebruikt en nog jaren meegaat.',
    links: [
      ...mainLinks,
      ...projectLinks.filter(l => l.href !== '/projecten/badkamerrenovatie-londerzeel'),
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://energiesparen.be', text: 'Energiepremies' },
    ],
  },
  {
    route: '/projecten/mortex-badkamer-bornem',
    title: 'Mortex Badkamer Bornem | Reno Rangers Project',
    description: 'Mortex badkamer Bornem door Reno Rangers: zolderbadkamer omgebouwd naar beige mortex met eiken meubel en inloopdouche. Bekijk voor en na.',
    h1: 'Mortex Badkamer in Bornem — Project door Reno Rangers',
    bodyText: 'In Bornem transformeerde Reno Rangers een verouderde zolderbadkamer volledig. De oude witte tegels, het bad en de blauwe vloertegels maakten plaats voor warme beige mortex op alle wanden — ook in de douchezone. Een eiken maatwerk meubel met geïntegreerde wastafel en een organische ovale spiegel geven de ruimte een luxueuze uitstraling. De inloopdouche met glazen wand en ronde regen douchekop maakt het plaatje compleet. Vraag een offerte aan voor uw eigen mortex badkamer.',
    links: [
      ...mainLinks,
      ...projectLinks.filter(l => l.href !== '/projecten/mortex-badkamer-bornem'),
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://www.mijnverbouwpremie.be', text: 'Verbouwpremie aanvragen' },
    ],
  },
  {
    route: '/partners',
    title: 'Onze Partners | Reno Rangers Antwerpen',
    description: 'Reno Rangers werkt samen met Isoprotech (gevels, daken, ramen, deuren, asbest) en Isopromat als materiaalpartner voor uw renovatie.',
    h1: 'Onze Partners — Isoprotech & Isopromat',
    bodyText: 'Reno Rangers werkt samen met betrouwbare vakpartners voor een totale aanpak van uw renovatieproject. Isoprotech is onze partner voor gevels, daken, ramen, deuren en asbestverwijdering. Met hun technische expertise en gecertificeerde aanpak zorgen zij voor een energiezuinige en veilige woning. Isopromat.be is onze vaste materiaalpartner voor hoogwaardige bouwmaterialen en afwerkingsproducten. Dankzij deze samenwerkingen bieden wij u een compleet renovatieaanbod met de beste specialisten.',
    links: [
      ...mainLinks,
      { href: '/diensten', text: 'Onze diensten' },
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://www.isoprotech.be', text: 'Isoprotech — gevels, daken, ramen, deuren & asbest' },
      { href: 'https://www.isopromat.be', text: 'Isopromat — materiaalpartner' },
    ],
  },
  // ── BLOG POSTS ──
  {
    route: '/blog/wat-kost-badkamerrenovatie-antwerpen-2026',
    title: 'Badkamerrenovatie Kosten Antwerpen 2026 | Reno Rangers',
    description: 'Wat kost een badkamerrenovatie in Antwerpen in 2026? Ontdek de kostprijs, welke factoren de prijs bepalen en vraag gratis een offerte aan.',
    h1: 'Wat kost een badkamerrenovatie in Antwerpen in 2026?',
    bodyText: 'De kostprijs van een badkamerrenovatie in Antwerpen hangt af van meerdere factoren: de grootte van de badkamer, de kwaliteit van de materialen, de complexiteit van de leidingen en de gewenste afwerking. Reno Rangers biedt transparante, vaste prijzen zonder verrassingen achteraf. In dit artikel leest u alles over de gemiddelde prijzen voor badkamerrenovaties in Antwerpen in 2026 en vraagt u vrijblijvend een offerte aan.',
    links: [
      ...mainLinks,
      ...blogLinks.filter(l => l.href !== '/blog/wat-kost-badkamerrenovatie-antwerpen-2026'),
      { href: '/contact', text: 'Gratis offerte aanvragen' },
      { href: 'https://www.mijnverbouwpremie.be', text: 'Verbouwpremie aanvragen' },
    ],
  },
  {
    route: '/blog/totaalrenovatie-alles-wat-u-moet-weten',
    title: 'Totaalrenovatie: alles wat u moet weten | Reno Rangers',
    description: 'Alles over een totaalrenovatie: van budget en vergunningen tot de volgorde van werken. De complete gids van Reno Rangers voor uw renovatie.',
    h1: 'Totaalrenovatie: alles wat u moet weten',
    bodyText: 'Een totaalrenovatie is een grote investering die vraagt om een goede planning. Reno Rangers helpt u van begin tot einde: van het bepalen van het budget en het aanvragen van vergunningen tot de coördinatie van alle aannemers en de uiteindelijke oplevering. In dit artikel leest u alles over het aanpakken van een totaalrenovatie in België, inclusief tips over de volgorde van werken en het vermijden van veelgemaakte fouten.',
    links: [
      ...mainLinks,
      ...blogLinks.filter(l => l.href !== '/blog/totaalrenovatie-alles-wat-u-moet-weten'),
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://energiesparen.be', text: 'Energiepremies bekijken' },
    ],
  },
  {
    route: '/blog/trends-binnenafwerking-belgische-woningen-2026',
    title: 'Trends Binnenafwerking 2026 | Reno Rangers Antwerpen',
    description: 'Ontdek trends in binnenafwerking voor Belgische woningen in 2026: mortex, microcement en warme aardetinten. Inspiratie en advies van Reno Rangers.',
    h1: 'Trends in binnenafwerking voor Belgische woningen 2026',
    bodyText: 'De wereld van binnenafwerking evolueert snel. In 2026 zijn mortex, microcement en warme natuurtinten bijzonder populair in Belgische woningen. Reno Rangers volgt alle trends op de voet en past ze toe in onze projecten. Van minimalistische badkamers met mortex afwerking tot warme livings met houten accenten — wij realiseren het. Lees in dit artikel welke trends dit jaar domineren en hoe u ze kunt toepassen in uw eigen woning.',
    links: [
      ...mainLinks,
      ...blogLinks.filter(l => l.href !== '/blog/trends-binnenafwerking-belgische-woningen-2026'),
      { href: '/diensten', text: 'Onze diensten bekijken' },
      { href: '/contact', text: 'Offerte aanvragen' },
    ],
  },
  {
    route: '/blog/hoe-juiste-renovatie-aannemer-kiezen',
    title: 'Hoe kiest u de juiste renovatie-aannemer? | Reno Rangers',
    description: 'Waar u op moet letten bij het kiezen van een renovatie-aannemer in Antwerpen: vaste prijzen, referenties en kwaliteit. Praktische tips van Reno Rangers.',
    h1: 'Hoe kiest u de juiste renovatie-aannemer?',
    bodyText: 'Het kiezen van de juiste renovatie-aannemer is een van de belangrijkste beslissingen bij uw renovatie. Reno Rangers geeft eerlijk advies: let op vaste prijzen zonder verborgen kosten, vraag referenties op en bekijk afgewerkte projecten. Een goede aannemer communiceert proactief, respecteert de planning en garandeert de kwaliteit van de afwerking. In dit artikel vindt u alle tips om de beste keuze te maken voor uw renovatieproject in Antwerpen en omgeving.',
    links: [
      ...mainLinks,
      ...blogLinks.filter(l => l.href !== '/blog/hoe-juiste-renovatie-aannemer-kiezen'),
      { href: '/contact', text: 'Reno Rangers contacteren' },
      { href: 'https://kbopub.economie.fgov.be', text: 'Aannemer controleren via KBO' },
    ],
  },
  {
    route: '/blog/mortex-vs-tegels-wat-kiezen',
    title: 'Mortex of Tegels in de Badkamer? | Reno Rangers',
    description: 'Mortex of tegels voor uw badkamer? Ontdek de voor- en nadelen, kosten en welk materiaal het beste past bij uw renovatie in Antwerpen.',
    h1: 'Mortex of tegels: wat kiest u voor uw badkamer?',
    bodyText: 'Mortex en tegels zijn de twee meest gevraagde afwerkingsmaterialen voor de badkamer in Antwerpen. Mortex geeft een naadloze, minimalistische uitstraling zonder voeglijnen, maar vereist periodieke impregnering. Tegels zijn duurzamer en onderhoudsarmer, maar voegen doorbreken de visuele rust. Reno Rangers plaatst beide materialen en adviseert u op basis van uw budget, smaak en de specifieke staat van uw badkamer. Lees hier wanneer mortex wint, wanneer tegels de betere keuze zijn en hoe de twee te combineren.',
    links: [
      ...mainLinks,
      ...blogLinks.filter(l => l.href !== '/blog/mortex-vs-tegels-wat-kiezen'),
      { href: '/projecten/mortex-badkamer-antwerpen', text: 'Mortex badkamer Antwerpen' },
      { href: '/projecten/mortex-badkamer-merksem', text: 'Mortex badkamer Merksem' },
      { href: '/diensten', text: 'Onze diensten bekijken' },
      { href: '/contact', text: 'Offerte aanvragen' },
    ],
  },
  {
    route: '/blog/subsidies-renovatie-antwerpen-2026',
    title: 'Subsidies Renovatie Antwerpen 2026 | Reno Rangers',
    description: 'Welke subsidies en premies krijgt u voor renovatie in Antwerpen in 2026? Mijn VerbouwPremie, 6% btw en gemeentelijke premies op een rij.',
    h1: 'Subsidies voor renovatie in Antwerpen in 2026',
    bodyText: 'Wie renoveert in Antwerpen in 2026 heeft recht op een reeks financiële voordelen: de Vlaamse Mijn VerbouwPremie voor energiebesparende maatregelen, het verlaagd btw-tarief van 6% voor woningen ouder dan 10 jaar, renteloze renovatieleningen via het Stadsloket Wonen Antwerpen en stedelijke premies voor gevelrenovatie en dakisolatie. Veel premies zijn combineerbaar en kunnen de nettokostprijs van een renovatie met 20 tot 30% verlagen. Reno Rangers helpt u de juiste premies te identificeren voor uw project.',
    links: [
      ...mainLinks,
      ...blogLinks.filter(l => l.href !== '/blog/subsidies-renovatie-antwerpen-2026'),
      { href: '/contact', text: 'Offerte aanvragen' },
      { href: 'https://www.mijnverbouwpremie.be', text: 'Mijn VerbouwPremie aanvragen' },
      { href: 'https://www.antwerpen.be', text: 'Stedelijke premies Antwerpen' },
    ],
  },
  {
    route: '/blog/hoe-lang-duurt-badkamerrenovatie',
    title: 'Hoe Lang Duurt een Badkamerrenovatie? | Reno Rangers',
    description: 'Hoe lang duurt een badkamerrenovatie? Van 5 tot 15 werkdagen afhankelijk van type en complexiteit. Reno Rangers legt de doorlooptijd uit.',
    h1: 'Hoe lang duurt een badkamerrenovatie?',
    bodyText: 'Een badkamerrenovatie duurt gemiddeld 5 tot 15 werkdagen, afhankelijk van het type ingreep. Een eenvoudige basisrenovatie (tegels en sanitair, geen leidingwerk) is klaar in 5 à 7 werkdagen. Een volledige renovatie met sloop, nieuwe leidingen en tegels neemt 8 tot 12 werkdagen in beslag. Een luxerenovatie met mortex, maatwerkmeubilair en inloopdouche vraagt 12 tot 20 werkdagen. Reno Rangers werkt met een strakke planning en één aanspreekpunt zodat uw badkamer zo snel mogelijk weer gebruiksklaar is.',
    links: [
      ...mainLinks,
      ...blogLinks.filter(l => l.href !== '/blog/hoe-lang-duurt-badkamerrenovatie'),
      { href: '/badkamercalculator', text: 'Prijs berekenen' },
      { href: '/contact', text: 'Offerte aanvragen' },
    ],
  },
  {
    route: '/blog/badkamerrenovatie-kostprijs-per-m2',
    title: 'Badkamerrenovatie Prijs per m² 2026 | Reno Rangers',
    description: 'Wat kost een badkamerrenovatie per m² in Antwerpen? Duidelijke prijzen per type renovatie en grootte van de badkamer, inclusief arbeidskosten.',
    h1: 'Badkamerrenovatie kostprijs per m²: wat betaalt u?',
    bodyText: 'De kostprijs van een badkamerrenovatie per m² in Antwerpen varieert van 750 euro voor een basisrenovatie tot meer dan 2.500 euro per m² voor een luxerenovatie met maatwerkmeubilair en mortex. Een volledige renovatie van een standaard badkamer van 8 m² kost gemiddeld 8.800 tot 14.400 euro. Kleine badkamers kosten meer per m² omdat de vaste kosten (sloop, sanitair, loodgieterij) worden gedeeld over een kleiner oppervlak. Reno Rangers biedt vaste, transparante prijzen op maat.',
    links: [
      ...mainLinks,
      ...blogLinks.filter(l => l.href !== '/blog/badkamerrenovatie-kostprijs-per-m2'),
      { href: '/badkamercalculator', text: 'Prijs berekenen' },
      { href: '/contact', text: 'Gratis offerte aanvragen' },
    ],
  },
];

function buildLinksHtml(links) {
  return links.map(l =>
    l.href.startsWith('http')
      ? `<a href="${esc(l.href)}" rel="noopener noreferrer">${esc(l.text)}</a>`
      : `<a href="${esc(l.href)}">${esc(l.text)}</a>`
  ).join(' | ');
}

// Served as its own static page (public/badkamerrenovatie-antwerpen.html); the app only frames it.
const STATIC_LANDING_ROUTE = '/badkamerrenovatie-antwerpen';

function buildHtml(routeData) {
  const { route, title, description, h1, bodyText, links } = routeData;
  const canonical = route === '/' ? `${origin}/` : `${origin}${route}`;
  let html = stripFaqPageExceptRoute(stripUnverifiedBusinessFacts(stripUnverifiedSearchAction(baseHtml)), route);

  // Update meta tags
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?\s*>/i, `<meta name="description" content="${esc(description)}" />`);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?\s*>/i, `<link rel="canonical" href="${canonical}" />`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?\s*>/i, `<meta property="og:url" content="${canonical}" />`);
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?\s*>/i, `<meta property="og:title" content="${esc(title)}" />`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?\s*>/i, `<meta property="og:description" content="${esc(description)}" />`);
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?\s*>/i, `<meta name="twitter:title" content="${esc(title)}" />`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?\s*>/i, `<meta name="twitter:description" content="${esc(description)}" />`);
  html = html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?\s*>/i, '<meta name="robots" content="index, follow" />');
  html = html.replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?\s*>/i, '<meta property="og:type" content="website" />');
  html = html.replace(/<meta\s+name="twitter:card"\s+content="[^"]*"\s*\/?\s*>/i, '<meta name="twitter:card" content="summary_large_image" />');

  // Put the real, visible page content in the HTML. React replaces it when it starts.
  if (route !== STATIC_LANDING_ROUTE) {
    const content = render(route);
    return html.replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
  }

  // Inject SEO prerender block: H1, descriptive text, and internal/external links.
  // Uses sr-only positioning so it doesn't affect visual layout once React hydrates.
  const seoBlock = `<div id="seo-prerender" style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;"><h1>${esc(h1)}</h1><p>${esc(bodyText)}</p><nav>${buildLinksHtml(links)}</nav></div>`;
  html = html.replace('<div id="root">', seoBlock + '\n<div id="root">');

  return html;
}

for (const routeData of routes) {
  const html = buildHtml(routeData);
  if (routeData.route === '/') {
    fs.writeFileSync(indexPath, html);
  } else {
    const outDir = path.join(dist, routeData.route.slice(1));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html);
  }
}

console.log(`Generated full-text HTML for ${routes.length} indexable routes.`);
