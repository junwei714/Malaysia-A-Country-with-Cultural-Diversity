/*
  Static cultural content for the website.
  Data is separated from app.js so arrays, objects, map(), filter(), and find()
  can be demonstrated clearly during a course demo or viva.
*/

const culturalGroups = [
  {
    id: "malay",
    name: "Malay",
    area: "Peninsular",
    intro: "A major community whose language, institutions, arts, and hospitality shape Malaysia's national identity.",
    fact: "Bahasa Melayu is the national language and a shared language across communities.",
    region: "Peninsular Malaysia, Sabah, Sarawak",
    greeting: "Selamat datang",
    language: "Bahasa Melayu",
    attire: "Baju Melayu, baju kurung, kebaya",
    food: "Nasi lemak, rendang, satay",
    image: "https://images.unsplash.com/photo-1573767291321-c0af2eaf5266?auto=format&fit=crop&w=1200&q=80",
    alt: "Decorative woven textile pattern representing traditional Malaysian craft",
    traditions: [
      "Respect for elders and community harmony are important values.",
      "Open houses during festive periods welcome family, friends, and neighbours.",
      "Traditional arts include silat, dikir barat, kompang, and batik craft."
    ]
  },
  {
    id: "chinese",
    name: "Chinese",
    area: "Peninsular",
    intro: "A diverse Malaysian community with many dialect groups, strong family traditions, and influential food and business heritage.",
    fact: "Penang and Malacca preserve many historic Chinese and Peranakan cultural influences.",
    region: "Nationwide, with historic communities in Penang, Perak, Kuala Lumpur, and Malacca",
    greeting: "Ni hao",
    language: "Mandarin, Cantonese, Hokkien, Hakka, Teochew and other varieties",
    attire: "Cheongsam, samfu",
    food: "Char kway teow, bak kut teh, mooncakes",
    image: "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=1200&q=80",
    alt: "Red lanterns hanging above a street, often associated with Chinese festive celebrations",
    traditions: [
      "Family reunion meals are central during Chinese New Year.",
      "Lion dance and dragon dance performances are common during celebrations.",
      "Ancestral remembrance and temple visits remain meaningful to many families."
    ]
  },
  {
    id: "indian",
    name: "Indian",
    area: "Peninsular",
    intro: "A community with Tamil, Malayalee, Telugu, Punjabi, and other roots, contributing rich religious, food, music, and textile traditions.",
    fact: "Kolam patterns are often made at entrances during festive seasons as a sign of welcome.",
    region: "Nationwide, especially urban and plantation-linked histories in Peninsular Malaysia",
    greeting: "Vanakkam",
    language: "Tamil, Malayalam, Telugu, Punjabi, Hindi and others",
    attire: "Saree, kurta, veshti, salwar kameez",
    food: "Roti canai, banana leaf rice, thosai",
    image: "https://images.unsplash.com/photo-1606298855672-3efb63017be8?auto=format&fit=crop&w=1200&q=80",
    alt: "Colourful powders arranged for a South Asian cultural celebration",
    traditions: [
      "Deepavali celebrates the triumph of light over darkness.",
      "Kolam designs are created with rice flour or coloured powder at entrances.",
      "Classical music, dance, temple festivals, and family gatherings are important cultural expressions."
    ]
  },
  {
    id: "iban",
    name: "Iban",
    area: "Sarawak",
    intro: "An indigenous Dayak community of Sarawak, known for longhouse life, weaving, beadwork, oral history, and harvest celebrations.",
    fact: "Many Iban families maintain strong cultural links to longhouse community life.",
    region: "Sarawak",
    greeting: "Selamat datai",
    language: "Iban",
    attire: "Ngepan Iban and beadwork ornaments",
    food: "Pansuh dishes, tuak in ceremonial contexts, jungle produce",
    image: "https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?auto=format&fit=crop&w=1200&q=80",
    alt: "A lush tropical rainforest landscape representing Sarawak's natural environment",
    traditions: [
      "Longhouse life reflects community cooperation and shared responsibility.",
      "Gawai Dayak is a harvest festival celebrated with visits, food, music, and dance.",
      "Traditional weaving, beadwork, and oral storytelling preserve cultural memory."
    ]
  },
  {
    id: "kadazan-dusun",
    name: "Kadazan-Dusun",
    area: "Sabah",
    intro: "One of Sabah's largest indigenous communities, closely associated with rice culture, music, dance, and the Kaamatan harvest festival.",
    fact: "Sumazau dance is one of the best-known cultural performances associated with Kadazan-Dusun heritage.",
    region: "Sabah",
    greeting: "Kopivosian",
    language: "Kadazan-Dusun languages",
    attire: "Black velvet traditional attire with gold trimming",
    food: "Hinava, bambangan, tuhau",
    image: "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1200&q=80",
    alt: "Mount Kinabalu landscape representing Sabah",
    traditions: [
      "Kaamatan is a harvest festival connected to gratitude and community renewal.",
      "The Unduk Ngadau cultural pageant celebrates identity, language, and heritage.",
      "Music and dance such as sumazau are important during festive gatherings."
    ]
  },
  {
    id: "melanau",
    name: "Melanau",
    area: "Sarawak",
    intro: "A coastal and riverine community of Sarawak with distinctive food traditions, sago heritage, and the Kaul Festival.",
    fact: "Sago has long been important in Melanau food culture and local livelihood.",
    region: "Coastal Sarawak, including Mukah and surrounding areas",
    greeting: "Selamat datang",
    language: "Melanau language varieties",
    attire: "Traditional woven and ceremonial clothing varies by community",
    food: "Umai, sago-based dishes",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    alt: "A coastal landscape representing communities living near river and sea environments",
    traditions: [
      "Kaul Festival is associated with community wellbeing and coastal heritage.",
      "Sago processing is historically important to Melanau food culture and livelihood.",
      "Oral traditions, fishing heritage, and riverine life shape many cultural practices."
    ]
  }
];

const festivals = [
  {
    id: "hari-raya",
    name: "Hari Raya Aidilfitri",
    group: "Malay",
    season: "After Ramadan",
    type: "Religious and family celebration",
    image: "https://images.unsplash.com/photo-1569369926169-9ee7fb80adeb?auto=format&fit=crop&w=1000&q=80",
    description: "A celebration marked by prayers, forgiveness, family visits, open houses, and traditional food.",
    significance: "It encourages renewal of relationships, generosity, and community hospitality."
  },
  {
    id: "cny",
    name: "Chinese New Year",
    group: "Chinese",
    season: "January or February",
    type: "Lunar new year festival",
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=80",
    description: "Centred on reunion meals, family visits, red packets, lion dances, and hopes for prosperity.",
    significance: "It highlights family continuity, good wishes, and shared festive public spaces."
  },
  {
    id: "deepavali",
    name: "Deepavali",
    group: "Indian",
    season: "October or November",
    type: "Festival of lights",
    image: "https://images.unsplash.com/photo-1606298855672-3efb63017be8?auto=format&fit=crop&w=1000&q=80",
    description: "Celebrated with prayers, oil lamps, kolam, new clothing, sweets, and family gatherings.",
    significance: "It symbolises light, hope, and the victory of good over darkness."
  },
  {
    id: "gawai",
    name: "Gawai Dayak",
    group: "Iban and other Dayak communities",
    season: "1 June",
    type: "Harvest festival",
    image: "https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?auto=format&fit=crop&w=1000&q=80",
    description: "A Sarawak harvest celebration with longhouse visits, food, music, dance, and thanksgiving.",
    significance: "It honours harvest gratitude and strengthens longhouse and community bonds."
  },
  {
    id: "kaamatan",
    name: "Kaamatan",
    group: "Kadazan-Dusun and other Sabah communities",
    season: "May",
    type: "Harvest festival",
    image: "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1000&q=80",
    description: "A Sabah harvest festival that honours rice culture, community identity, music, dance, and language.",
    significance: "It protects Sabah cultural identity through language, music, dance, and rice heritage."
  },
  {
    id: "kaul",
    name: "Kaul Festival",
    group: "Melanau",
    season: "Usually March or April",
    type: "Community and coastal heritage festival",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80",
    description: "Associated with Melanau heritage, community wellbeing, river and coastal life, and traditional games.",
    significance: "It reflects coastal identity, local memory, and community wellbeing."
  }
];

const foodClothing = [
  { id: "nasi-lemak", name: "Nasi Lemak", category: "Food", group: "Malay", region: "Nationwide", detail: "Coconut rice with sambal, anchovies, peanuts, egg, and cucumber.", ingredients: "Coconut rice, sambal, egg, cucumber", dietary: "Often halal when prepared without non-halal ingredients" },
  { id: "char-kway-teow", name: "Char Kway Teow", category: "Food", group: "Chinese", region: "Penang", detail: "Stir-fried flat rice noodles strongly associated with Penang hawker culture.", ingredients: "Flat noodles, egg, bean sprouts, chives", dietary: "Check ingredients because recipes vary" },
  { id: "banana-leaf", name: "Banana Leaf Rice", category: "Food", group: "Indian", region: "Peninsular Malaysia", detail: "Rice served on banana leaf with curries, vegetables, pickles, and papadum.", ingredients: "Rice, curry, vegetables, papadum", dietary: "Vegetarian options are common" },
  { id: "pansuh", name: "Pansuh", category: "Food", group: "Iban", region: "Sarawak", detail: "Meat or fish cooked in bamboo with herbs and aromatics.", ingredients: "Meat or fish, bamboo, local herbs", dietary: "Depends on protein used" },
  { id: "hinava", name: "Hinava", category: "Food", group: "Kadazan-Dusun", region: "Sabah", detail: "A raw fish dish cured with lime and mixed with ginger, chilli, and local ingredients.", ingredients: "Fish, lime, ginger, chilli", dietary: "Seafood dish" },
  { id: "umai", name: "Umai", category: "Food", group: "Melanau", region: "Sarawak", detail: "A fresh raw fish salad associated with Melanau coastal food traditions.", ingredients: "Fish, lime, onion, chilli", dietary: "Seafood dish" },
  { id: "baju-kurung", name: "Baju Kurung", category: "Clothing", group: "Malay", region: "Nationwide", detail: "A modest traditional outfit commonly worn for formal and festive occasions.", occasion: "Festivals, school events, official ceremonies" },
  { id: "cheongsam", name: "Cheongsam", category: "Clothing", group: "Chinese", region: "Nationwide", detail: "A fitted dress often worn during celebrations such as Chinese New Year.", occasion: "Chinese New Year, dinners, formal gatherings" },
  { id: "saree", name: "Saree", category: "Clothing", group: "Indian", region: "Nationwide", detail: "A draped garment worn in many styles across South Asian communities.", occasion: "Weddings, Deepavali, temple visits, formal events" },
  { id: "ngepan", name: "Ngepan Iban", category: "Clothing", group: "Iban", region: "Sarawak", detail: "Ceremonial Iban attire with beadwork, silver ornaments, and woven details.", occasion: "Gawai, ceremonies, cultural performances" },
  { id: "sinuangga", name: "Kadazan-Dusun Attire", category: "Clothing", group: "Kadazan-Dusun", region: "Sabah", detail: "Traditional black clothing decorated with gold trimming and accessories.", occasion: "Kaamatan, cultural performances, formal ceremonies" },
  { id: "melanau-attire", name: "Melanau Traditional Wear", category: "Clothing", group: "Melanau", region: "Sarawak", detail: "Ceremonial clothing styles vary by Melanau area and occasion.", occasion: "Kaul Festival, cultural showcases, ceremonies" }
];

const quizQuestions = [
  {
    question: "Which festival is widely associated with the Kadazan-Dusun harvest celebration in Sabah?",
    options: ["Kaamatan", "Deepavali", "Chinese New Year", "Thaipusam"],
    answer: "Kaamatan"
  },
  {
    question: "Which Malaysian state is strongly associated with Iban longhouse culture?",
    options: ["Sarawak", "Perlis", "Selangor", "Melaka"],
    answer: "Sarawak"
  },
  {
    question: "Which dish is commonly linked to Melanau coastal food heritage?",
    options: ["Umai", "Rendang", "Mooncake", "Roti jala"],
    answer: "Umai"
  },
  {
    question: "What does Deepavali commonly celebrate?",
    options: ["The triumph of light over darkness", "The rice harvest in Sabah", "A lunar new year", "The end of the monsoon"],
    answer: "The triumph of light over darkness"
  },
  {
    question: "Which API powers the live weather section on this website?",
    options: ["Open-Meteo", "REST Countries", "GitHub API", "Wikipedia API"],
    answer: "Open-Meteo"
  }
];

const weatherLocations = [
  { name: "Kuala Lumpur", state: "Federal Territory", latitude: 3.139, longitude: 101.6869, description: "A capital city where mosques, temples, churches, markets, museums, and modern towers sit close together.", image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1000&q=80" },
  { name: "Penang", state: "Penang", latitude: 5.4141, longitude: 100.3288, description: "Known for George Town heritage streets, hawker food, temples, mosques, clan houses, and creative culture.", image: "https://images.unsplash.com/photo-1585036156171-384164a8c675?auto=format&fit=crop&w=1000&q=80" },
  { name: "Kuching", state: "Sarawak", latitude: 1.5533, longitude: 110.3592, description: "A Sarawak gateway to riverfront heritage, museums, Dayak cultures, food traditions, and rainforest landscapes.", image: "https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?auto=format&fit=crop&w=1000&q=80" },
  { name: "Kota Kinabalu", state: "Sabah", latitude: 5.9804, longitude: 116.0735, description: "A coastal city connected to Mount Kinabalu, island life, night markets, and Sabah indigenous cultures.", image: "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1000&q=80" }
];
