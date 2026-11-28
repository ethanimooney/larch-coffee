export interface CoffeeShop {
  id: string;
  name: string;
  neighborhood: string;
  blurb: string;
  note?: string;
  lat: number;
  lng: number;
  mapsUrl: string;
  image?: string;
  imageFit?: "cover" | "contain";
}

const mapsSearch = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const GOOGLE_MAPS_LIST_URL = "https://maps.app.goo.gl/Y52qkR4Jtie8E7Rk9";

export const seattleCoffeeShops: CoffeeShop[] = [
  // Capitol Hill
  {
    id: "little-oddfellows",
    name: "Little Oddfellows",
    neighborhood: "Capitol Hill",
    blurb:
      "Cozy espresso counter tucked inside Elliott Bay Book Company—hard to beat a latte surrounded by stacks of books.",
    lat: 47.61435,
    lng: -122.31954,
    mapsUrl: mapsSearch("Little Oddfellows Seattle"),
  },
  {
    id: "open-form",
    name: "Open Form",
    neighborhood: "Capitol Hill",
    blurb:
      "Design-forward Pike Street loft cafe rooted in Persian hospitality, serving specialty coffee, matcha, and tea service.",
    lat: 47.61414,
    lng: -122.32543,
    mapsUrl: mapsSearch("Open Form Seattle"),
    image:
      "https://openform.space/cdn/shop/files/LOGO_64fef7b6-b780-43c9-ac3d-1fa4556acc4a.png?v=1778335059",
    imageFit: "contain",
  },
  {
    id: "overcast-coffee-company",
    name: "Overcast Coffee Company",
    neighborhood: "Capitol Hill",
    blurb:
      "Bright, community-minded 12th Ave shop spotlighting local roasters, pastries, and neighborhood art.",
    lat: 47.61433,
    lng: -122.31693,
    mapsUrl: mapsSearch("Overcast Coffee Company Seattle"),
  },
  {
    id: "porchlight-coffee-and-records",
    name: "Porchlight Coffee & Records",
    neighborhood: "Capitol Hill",
    blurb:
      "Laid-back Capitol Hill hangout pairing Herkimer espresso with crates of new and used vinyl.",
    lat: 47.61435,
    lng: -122.31431,
    mapsUrl: mapsSearch("Porchlight Coffee & Records Seattle"),
    image:
      "https://www.porchlightrecords.com/uploads/3/9/2/8/39281243/tomo-ocean-display_orig.jpg",
    imageFit: "cover",
  },
  {
    id: "realfine-coffee",
    name: "Realfine Coffee",
    neighborhood: "Capitol Hill",
    blurb:
      "Unpretentious, sunlit neighborhood staple on Pine Street with friendly hospitality and consistently dialed-in espresso.",
    lat: 47.61528,
    lng: -122.32425,
    mapsUrl: mapsSearch("Realfine Coffee Seattle"),
    image:
      "https://realfinecoffee.com/dev/wp-content/uploads/2017/12/about-1.png",
    imageFit: "cover",
  },
  {
    id: "seasmith",
    name: "Seasmith",
    neighborhood: "Capitol Hill",
    blurb:
      "Scandinavian-styled all-day cafe right above the Capitol Hill light rail station serving specialty coffee and light fare.",
    lat: 47.61899,
    lng: -122.32078,
    mapsUrl: mapsSearch("Seasmith Seattle"),
    image:
      "https://static1.squarespace.com/static/65c09f4bcd2f526dbd52b83e/t/687fe3d993bf012d86434ec2/1753211865661/Seasmith+Interim+Logo.png?format=1500w",
    imageFit: "contain",
  },
  {
    id: "victrola-coffee-roasters",
    name: "Victrola Coffee Roasters",
    neighborhood: "Capitol Hill",
    blurb:
      "Classic Seattle roaster since 2000 with an iconic Pike Street roastery cafe and sustainably sourced single-origins.",
    lat: 47.61404,
    lng: -122.3277,
    mapsUrl: mapsSearch("Victrola Coffee Roasters Seattle"),
  },

  // Fremont
  {
    id: "fremont-coffee-company",
    name: "Fremont Coffee Company",
    neighborhood: "Fremont",
    blurb:
      "Warm, homey cafe inside a historic Fremont house with a wrap-around porch, in-house roasted beans, and breakfast burritos.",
    lat: 47.65179,
    lng: -122.35275,
    mapsUrl: mapsSearch("Fremont Coffee Company Seattle"),
    image:
      "https://static1.squarespace.com/static/62aba40d235a075e47fda685/t/66c0f7b51ef1755109eaac2d/1723922357471/FCC-LOGO.png?format=1500w",
    imageFit: "contain",
  },
  {
    id: "lighthouse-roasters",
    name: "Lighthouse Roasters",
    neighborhood: "Fremont",
    blurb:
      "Pioneer Fremont roastery since 1993 where beans are roasted daily in a vintage cast-iron roaster right behind the counter.",
    lat: 47.65902,
    lng: -122.3543,
    mapsUrl: mapsSearch("Lighthouse Roasters Seattle"),
    image:
      "https://lighthouseroasters.com/cdn/shop/files/Social_Share_Template.jpg?v=1695764201",
    imageFit: "cover",
  },
  {
    id: "milstead-and-co",
    name: "Milstead & Co.",
    neighborhood: "Fremont",
    blurb:
      "Premier multi-roaster bar by the Fremont Bridge with a rotating lineup of top national roasters and precise manual brews.",
    lat: 47.64943,
    lng: -122.34847,
    mapsUrl: mapsSearch("Milstead & Co. Seattle"),
    image: "https://milsteadandco.com/wp-content/uploads/2015/12/MCoTextLogo.png",
    imageFit: "contain",
  },

  // Ballard
  {
    id: "caffe-fiore",
    name: "Caffe Fiore",
    neighborhood: "Ballard",
    blurb:
      "Seattle's first certified organic coffeehouse—cozy dark-wood interior and classic Italian-style espresso.",
    lat: 47.66694,
    lng: -122.38256,
    mapsUrl: mapsSearch("Caffe Fiore Seattle"),
  },
  {
    id: "homage-coffee",
    name: "Homage Coffee",
    neighborhood: "Ballard",
    blurb:
      "Plant-filled Ballard gem focused on meticulous espresso, single-origin pour-overs, and local artisan ceramics.",
    lat: 47.66556,
    lng: -122.38205,
    mapsUrl: mapsSearch("Homage Coffee Seattle"),
    image:
      "https://images.squarespace-cdn.com/content/v1/674bcd667aabb216489a2acc/ec439d85-21fc-42be-8d4b-881fda71905b/DSC08780.jpg",
    imageFit: "cover",
  },
  {
    id: "valentinas-cafe",
    name: "Valentinas Cafe",
    neighborhood: "Ballard",
    blurb:
      "Warm, Mexican-inspired Ballard cafe known for condensed milk lattes, Mexican chocolate mochas, and coffee flights.",
    lat: 47.66564,
    lng: -122.38102,
    mapsUrl: mapsSearch("Valentinas Cafe Ballard Seattle"),
    image:
      "https://images.getbento.com/accounts/80125d7dfbecec91ce4677c91b460528/media/images/87190logo.png?w=1200&fit=fill&auto=compress,format&cs=origin&h=600&bg=EDEDF1&pad=100",
    imageFit: "contain",
  },

  // Belltown & Downtown
  {
    id: "fulcrum-cafe",
    name: "Fulcrum Café",
    neighborhood: "Belltown",
    blurb:
      "Modern Belltown flagship for Fulcrum Coffee Roasters featuring direct-trade pour-overs and inventive seasonal drinks.",
    lat: 47.61664,
    lng: -122.3424,
    mapsUrl: mapsSearch("Fulcrum Cafe Seattle"),
    image:
      "https://www.fulcrumcoffee.com/cdn/shop/files/Fulcrum-Coffee-Roasters-Logotype.png?height=628&pad_color=fff&v=1683736136&width=1200",
    imageFit: "contain",
  },
  {
    id: "slow-day-coffee",
    name: "Slow Day Coffee",
    neighborhood: "Belltown",
    blurb:
      "Minimalist walk-up coffee bar on 3rd Ave laser-focused on micro-lot single-origins, pour-overs, and dialed-in milk ratios.",
    lat: 47.61317,
    lng: -122.34234,
    mapsUrl: mapsSearch("Slow Day Coffee Seattle"),
    image:
      "https://static1.squarespace.com/static/58ab00a017bffc6029daa2be/t/67f5c3393453c54c0b272063/1744159545600/Slow+Day+Coffee+-+Post.png?format=1500w",
    imageFit: "cover",
  },
  {
    id: "the-shop-by-porter",
    name: "The Shop by Porter",
    neighborhood: "Downtown",
    blurb:
      "Refined all-day downtown lounge and workspace pairing craft coffee with seasonal food and curated home goods.",
    lat: 47.6066,
    lng: -122.33655,
    mapsUrl: mapsSearch("The Shop by Porter Seattle"),
    image:
      "https://byporter.com/wp-content/uploads/hero-hospitality_1920x690-1024x368.jpg",
    imageFit: "cover",
  },

  // Central District & Madrona
  {
    id: "push-pull-on-union",
    name: "Push Pull on Union",
    neighborhood: "Central District",
    blurb:
      "Seattle outpost of the acclaimed Portland roaster, known for bright naturals, co-ferments, and house-made baked goods.",
    lat: 47.61289,
    lng: -122.30127,
    mapsUrl: mapsSearch("Push Pull on Union Seattle"),
    image:
      "https://pushxpullcoffee.com/cdn/shop/files/Artboard_2.svg?height=628&pad_color=fff&v=1694024280&width=1200",
    imageFit: "contain",
  },
  {
    id: "the-usual",
    name: "The Usual",
    neighborhood: "Central District",
    blurb:
      "Mid-century modern cafe on Yesler Way with velvet booths, great work seating, and signature shaken espresso drinks.",
    lat: 47.60174,
    lng: -122.30997,
    mapsUrl: mapsSearch("The Usual Coffee Seattle"),
  },
  {
    id: "visible-coffee-roasters",
    name: "Visible Coffee Roasters",
    neighborhood: "Madrona",
    blurb:
      "Cozy neighborhood roaster-cafe on E Madison serving house-roasted beans and scratch-made syrups.",
    lat: 47.62335,
    lng: -122.29625,
    mapsUrl: mapsSearch("Visible Coffee Roasters Seattle"),
    image:
      "https://visiblecoffeeroasters.com/cdn/shop/files/Social_Share_Template.jpg?v=1730494895",
    imageFit: "cover",
  },

  // North Seattle
  {
    id: "bens-bread-co",
    name: "Ben's Bread Co.",
    neighborhood: "Phinney Ridge",
    blurb:
      "Neighborhood sourdough bakery turning out stone-milled loaves, pastries, and breakfast sandwiches alongside a full espresso bar.",
    lat: 47.67976,
    lng: -122.35541,
    mapsUrl: mapsSearch("Ben's Bread Co. Seattle"),
    image:
      "https://static1.squarespace.com/static/62e2e524156a9b556ec8349f/t/649a61e59e01020193cf6a4d/1664469497842/19601D6B-5B8D-4FCD-B095-6E05C92804FC.jpg?format=1500w",
    imageFit: "cover",
  },
  {
    id: "blue-ridge-coffee-house",
    name: "Blue Ridge Coffee House",
    neighborhood: "Blue Ridge",
    blurb:
      "Family-run neighborhood gathering spot housed in a restored 1932 building with espresso, pastries, and a relaxed pace.",
    lat: 47.70188,
    lng: -122.37668,
    mapsUrl: mapsSearch("Blue Ridge Coffee House Seattle"),
  },
  {
    id: "mas-cafe",
    name: "Mas Cafe",
    neighborhood: "Wallingford",
    blurb:
      "Beloved Wallingford breakfast and lunch spot serving Mukilteo Coffee Roasters alongside Mexican-inspired dishes and breakfast burritos.",
    lat: 47.64809,
    lng: -122.33504,
    mapsUrl: mapsSearch("Mas Cafe Wallingford Seattle"),
    image:
      "https://d2gqo3h0psesgi.cloudfront.net/auto/mas-cafe-q7np4lcz-logo.png",
    imageFit: "contain",
  },
  {
    id: "preserve-and-gather",
    name: "Preserve and Gather",
    neighborhood: "Greenwood",
    blurb:
      "Warm, Wi-Fi-free Greenwood staple serving Fulcrum coffee with scratch-made biscuits, seasonal toasts, and pastries.",
    lat: 47.69068,
    lng: -122.36122,
    mapsUrl: mapsSearch("Preserve and Gather Seattle"),
  },

  // Other Seattle Neighborhoods
  {
    id: "hello-em-viet-coffee",
    name: "Hello Em Việt Coffee & Roastery",
    neighborhood: "Little Saigon",
    blurb:
      "Little Saigon micro-roastery spotlighting single-origin fine robusta from Vietnam alongside rich egg and coconut coffees.",
    lat: 47.59744,
    lng: -122.31658,
    mapsUrl: mapsSearch("Hello Em Viet Coffee & Roastery Seattle"),
    image:
      "https://static1.squarespace.com/static/68ba74eb73ac54697b9b35e8/t/68e88859ba6541743583ba0d/1760069721353/Hello-Em_classic-caphe-sua-da.jpg?format=1500w",
    imageFit: "cover",
  },
  {
    id: "kakao",
    name: "kakao",
    neighborhood: "South Lake Union",
    blurb:
      "Airy South Lake Union cafe serving Herkimer espresso and customizable single-origin drinking chocolates on a community-minded model.",
    lat: 47.62225,
    lng: -122.33854,
    mapsUrl: mapsSearch("kakao Coffee Seattle"),
    image:
      "https://static1.squarespace.com/static/5c7735a14d546e2b486ae2e9/t/615242c488d6bd5af3f83094/1632780996794/kakaologos_finals-02.png?format=1500w",
    imageFit: "contain",
  },
  {
    id: "the-outer-rim",
    name: "The Outer Rim",
    neighborhood: "Magnolia",
    blurb:
      "Playful mid-century sci-fi themed coffee house in Magnolia with creative signature drinks and a fun neighborhood vibe.",
    lat: 47.6494,
    lng: -122.3905,
    mapsUrl: mapsSearch("The Outer Rim Coffee Seattle"),
  },

  // Multiple Locations
  {
    id: "anchorhead-coffee",
    name: "Anchorhead Coffee",
    neighborhood: "Multiple",
    blurb:
      "Sleek local roaster with Downtown and Capitol Hill cafes serving dialed-in espresso, pour-overs, and their signature Quaffles.",
    lat: 47.61273,
    lng: -122.33429,
    mapsUrl: mapsSearch("Anchorhead Coffee Seattle"),
    image: "https://anchorheadcoffee.com/cdn/shop/files/12th_Ave.jpg?v=1777610432",
    imageFit: "cover",
  },
  {
    id: "broadcast-coffee",
    name: "Broadcast Coffee",
    neighborhood: "Multiple",
    blurb:
      "Bright, minimalist cafes across the Central District and Roosevelt serving thoughtfully sourced house roasts and seasonal lattes.",
    lat: 47.60173,
    lng: -122.30737,
    mapsUrl: mapsSearch("Broadcast Coffee Seattle"),
    image:
      "https://broadcastcoffeeroasters.com/cdn/shop/files/Social-Share.jpg?v=1650902195",
    imageFit: "cover",
  },
  {
    id: "caffe-umbria",
    name: "Caffe Umbria",
    neighborhood: "Multiple",
    blurb:
      "Italian-style espresso bar with a historic Pioneer Square flagship, exposed brick, and smooth house-roasted blends.",
    note: "Good coffee, had oat maple latte.",
    lat: 47.59984,
    lng: -122.3328,
    mapsUrl: mapsSearch("Caffe Umbria Seattle"),
  },
  {
    id: "herkimer-coffee",
    name: "Herkimer Coffee",
    neighborhood: "Multiple",
    blurb:
      "Long-running direct-trade micro-roastery anchored in Phinney Ridge where you can watch beans roast right inside the shop.",
    lat: 47.68199,
    lng: -122.35522,
    mapsUrl: mapsSearch("Herkimer Coffee Seattle"),
    image:
      "https://herkimercoffee.com/cdn/shop/files/Text_Web_Image_FINAL_2.jpg?v=1790967665",
    imageFit: "cover",
  },

  // Just North of Seattle
  {
    id: "liturgy-coffee",
    name: "Liturgy Coffee",
    neighborhood: "Shoreline",
    blurb:
      "Welcoming Shoreline coffeehouse built around hospitality and daily rhythms, with great espresso and a spacious patio.",
    lat: 47.76325,
    lng: -122.34623,
    mapsUrl: mapsSearch("Liturgy Coffee Shoreline WA"),
    image:
      "https://static1.squarespace.com/static/67e1e1d65b52ba26c48a458e/t/68ae217180a1ca66b5398681/1756242289774/Liturgy+Long+White.png?format=1500w",
    imageFit: "cover",
  },
  {
    id: "narrative-coffee",
    name: "Narrative Coffee",
    neighborhood: "Everett",
    blurb:
      "Destination multi-roaster cafe and scratch kitchen in downtown Everett that's well worth the trip north.",
    lat: 47.97888,
    lng: -122.20713,
    mapsUrl: mapsSearch("Narrative Coffee Everett WA"),
    image:
      "https://static1.squarespace.com/static/574e228260b5e91da0e8dbd0/t/5a4ecd3553450ac4a90d38ac/1735589738618/Photo+logo.jpg?format=1500w",
    imageFit: "cover",
  },
];
