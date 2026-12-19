import { PrismaClient, DestinationCategory, VerificationStatus, StateType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Kerala data...')
  
  const india = await prisma.country.findUnique({ where: { code: 'IN' } })
  if (!india) throw new Error('India not found')

  const kerala = await prisma.state.upsert({
    where: { slug: 'kerala' },
    update: {},
    create: {
      name: 'Kerala',
      slug: 'kerala',
      code: 'KL',
      type: StateType.STATE,
      countryId: india.id,
      description: 'Kerala, "God\'s Own Country," is a tropical paradise of backwaters, beaches, hill stations, and Ayurveda. From the serene houseboats of Alleppey to the tea gardens of Munnar, from the wildlife of Periyar to the historic port of Kochi, Kerala offers a perfect blend of nature, culture, and wellness.',
      shortIntro: 'God\'s Own Country - backwaters, beaches, Ayurveda, hill stations & wildlife.',
      heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200',
      destinationCount: 0,
      isLaunched: true,
      sortOrder: 6,
    },
  })

  const districtsData = [
    { name: 'Thiruvananthapuram', slug: 'thiruvananthapuram', lat: 8.5241, lng: 76.9366 },
    { name: 'Kollam', slug: 'kollam', lat: 8.8932, lng: 76.6141 },
    { name: 'Pathanamthitta', slug: 'pathanamthitta', lat: 9.2648, lng: 76.7872 },
    { name: 'Alappuzha', slug: 'alappuzha', lat: 9.4981, lng: 76.3388 },
    { name: 'Kottayam', slug: 'kottayam', lat: 9.5916, lng: 76.5222 },
    { name: 'Idukki', slug: 'idukki', lat: 9.8499, lng: 76.9750 },
    { name: 'Ernakulam', slug: 'ernakulam', lat: 9.9816, lng: 76.2999 },
    { name: 'Thrissur', slug: 'thrissur', lat: 10.5276, lng: 76.2144 },
    { name: 'Palakkad', slug: 'palakkad', lat: 10.7867, lng: 76.6548 },
    { name: 'Malappuram', slug: 'malappuram', lat: 11.0706, lng: 76.0749 },
    { name: 'Kozhikode', slug: 'kozhikode', lat: 11.2588, lng: 75.7804 },
    { name: 'Wayanad', slug: 'wayanad', lat: 11.6854, lng: 76.1320 },
    { name: 'Kannur', slug: 'kannur', lat: 11.8745, lng: 75.3704 },
    { name: 'Kasaragod', slug: 'kasaragod', lat: 12.4996, lng: 74.9869 },
  ]

  const districts: Array<{ id: string; name: string; slug: string; stateId: string; latitude: number | null; longitude: number | null }> = []
  for (const d of districtsData) {
    const district = await prisma.district.upsert({
      where: { stateId_slug: { stateId: kerala.id, slug: d.slug } },
      update: {},
      create: { name: d.name, slug: d.slug, stateId: kerala.id, latitude: d.lat, longitude: d.lng, destinationCount: 0 },
    })
    districts.push(district)
  }
  console.log(`✅ Created ${districts.length} districts`)

  const getDistrict = (slug: string) => districts.find(d => d.slug === slug)!

  const citiesData = [
    { name: 'Thiruvananthapuram', slug: 'thiruvananthapuram', districtSlug: 'thiruvananthapuram', lat: 8.5241, lng: 76.9366 },
    { name: 'Kochi', slug: 'kochi', districtSlug: 'ernakulam', lat: 9.9312, lng: 76.2673 },
    { name: 'Kozhikode', slug: 'kozhikode', districtSlug: 'kozhikode', lat: 11.2588, lng: 75.7804 },
    { name: 'Thrissur', slug: 'thrissur', districtSlug: 'thrissur', lat: 10.5276, lng: 76.2144 },
    { name: 'Kollam', slug: 'kollam', districtSlug: 'kollam', lat: 8.8932, lng: 76.6141 },
    { name: 'Kottayam', slug: 'kottayam', districtSlug: 'kottayam', lat: 9.5916, lng: 76.5222 },
    { name: 'Palakkad', slug: 'palakkad', districtSlug: 'palakkad', lat: 10.7867, lng: 76.6548 },
    { name: 'Kannur', slug: 'kannur', districtSlug: 'kannur', lat: 11.8745, lng: 75.3704 },
  ]

  const cities: Array<{ id: string; name: string; slug: string; districtId: string }> = []
  for (const c of citiesData) {
    const district = getDistrict(c.districtSlug)
    const city = await prisma.city.upsert({
      where: { districtId_slug: { districtId: district.id, slug: c.slug } },
      update: {},
      create: { name: c.name, slug: c.slug, districtId: district.id, latitude: c.lat, longitude: c.lng },
    })
    cities.push(city)
  }
  console.log('✅ Created major cities')

  const getCity = (slug: string) => cities.find(c => c.slug === slug)

  const destinationsData = [
    // ALLEPPEY BACKWATERS
    {
      name: 'Alleppey (Alappuzha) Backwaters',
      slug: 'alleppey-backwaters',
      category: DestinationCategory.LAKE,
      subCategory: 'backwaters',
      stateId: kerala.id,
      districtId: getDistrict('alappuzha').id,
      cityId: null,
      address: 'Alleppey, Alappuzha District, Kerala 688001',
      latitude: 9.4981,
      longitude: 76.3388,
      shortDescription: 'Venice of the East - serene houseboat cruises through palm-fringed canals, paddy fields, and village life.',
      fullDescription: `Alleppey (Alappuzha), the "Venice of the East," is the heart of Kerala's backwaters - a labyrinth of canals, rivers, lakes, and lagoons stretching over 900 km. The quintessential Kerala experience is a houseboat cruise (kettuvallam) through these tranquil waterways, passing palm-fringed shores, emerald paddy fields, coconut groves, and traditional villages.

The backwaters are formed by the confluence of several rivers (Pamba, Achankovil, Manimala) flowing into the Vembanad Lake, India's longest lake. Houseboats range from basic to luxury, offering overnight stays with fresh Kerala cuisine cooked onboard. The Nehru Trophy Snake Boat Race (August) on Punnamada Lake is a spectacular annual event.

Beyond houseboats, Alleppey offers the 150-year-old Alleppey Beach with its pier, the historic Krishnapuram Palace, and the ancient Ambalappuzha Sri Krishna Temple famous for its payasam (sweet pudding).`,
      history: `Ancient port town. Raja Kesavadas developed canals 1762. "Venice of East" - Lord Curzon. Houseboats evolved from rice barges (kettuvallam). Nehru Trophy 1952. Major backwater tourism hub.`,
      significance: 'Venice of the East. Houseboat capital. Vembanad Lake - longest in India. Snake boat race. Kuttanad - rice bowl of Kerala (below sea level).',
      bestTimeToVisit: 'October to March; Monsoon (Jun-Sep) for lush greenery; Nehru Trophy (Aug)',
      visitDuration: '1-2 nights on houseboat',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (houseboat ₹7,000-25,000/night)',
      entryFeeVerified: true,
      howToReachRoad: '53 km from Kochi via NH66. 155 km from Thiruvananthapuram. Excellent rail/road connectivity.',
      nearestRailway: 'Alappuzha (in town) - major station',
      nearestAirport: 'Kochi (85 km) / Thiruvananthapuram (155 km)',
      localTransport: 'Houseboats, shikaras, auto-rickshaws, taxis, local buses, ferries.',
      facilities: ['parking', 'restroom', 'drinking_water', 'houseboat_booking', 'shikara_rides', 'beach', 'palace', 'temple'],
      accessibility: 'Houseboats vary - some with ramps. Shikaras accessible. Village paths uneven.',
      accommodation: 'Houseboats (overnight), lakeside resorts, homestays, budget hotels. Book early.',
      foodOptions: 'Kerala seafood (karimeen pollichathu), toddy, appam-stew. Houseboat meals included. Toddyshops.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Alleppey houseboat backwaters', caption: 'Houseboat cruising through palm-fringed canals', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Book houseboat in advance (especially Dec-Jan). 2. Day cruise vs overnight - overnight better. 3. Carry mosquito repellent. 4. Try toddy (palm wine) at toddy shops. 5. Visit Kuttanad - farming below sea level. 6. Carry light cotton clothes.',
      safetyInfo: 'Safe. Houseboats have life jackets. Water calm. Monsoon - check weather. Emergency: Alappuzha hospital.',
      officialWebsite: 'https://alleppeytourism.org',
      sourceReferences: ['https://alleppeytourism.org/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-15'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-01'),
    },
    // MUNNAR
    {
      name: 'Munnar',
      slug: 'munnar',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'tea_hills',
      stateId: kerala.id,
      districtId: getDistrict('idukki').id,
      cityId: null,
      address: 'Munnar, Idukki District, Kerala 685612',
      latitude: 10.0889,
      longitude: 77.0595,
      shortDescription: 'South India\'s tea capital - rolling hills of tea gardens, misty valleys, Eravikulam National Park (Nilgiri tahr), and colonial bungalows at 1,600m.',
      fullDescription: `Munnar, the "Kashmir of South India," is a breathtaking hill station in the Western Ghats at 1,600 meters, where three mountain streams (Mudrapuzha, Nallathanni, Kundala) converge. Once the summer resort of the British government, Munnar is famous for its endless rolling tea gardens (spread over 80,000 acres), mist-covered valleys, and colonial-era bungalows.

Key attractions include the Tata Tea Museum (showcasing tea processing), Eravikulam National Park (home to endangered Nilgiri tahr - blooms of Neelakurinji flower every 12 years), Mattupetty Dam (boating), Top Station (panoramic views), Attukal Waterfalls, and the rare Neelakurinji flower that carpets hills blue every 12 years (next bloom 2030).

The region's tea estates (Tata, Harrison Malayalam, KDHP) produce some of India's finest orthodox tea. The cool climate, rolling hills, and aroma of tea make Munnar a perfect retreat.`,
      history: `Discovered by British 1870s. Tea cultivation 1880s. Summer capital of British in Travancore. KDHP formed 1964. Highest tea estates in world. Neelakurinji blooms 12-year cycle.`,
      significance: 'Kashmir of South India. Tea capital (80,000 acres). Eravikulam NP - Nilgiri tahr. Neelakurinji 12-year bloom. Colonial bungalows. Highest tea estates.',
      bestTimeToVisit: 'September to March; Monsoon (Jun-Sep) for lush greenery, leeches; Neelakurinji bloom 2030',
      visitDuration: '3-4 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (Eravikulam ₹125 Indians, ₹420 Foreigners)',
      entryFeeVerified: true,
      howToReachRoad: '130 km from Kochi via NH85 (3.5 hrs). 110 km from Coimbatore. Ghat roads. Regular KSRTC buses.',
      nearestRailway: 'Aluva (110 km) / Ernakulam (130 km)',
      nearestAirport: 'Kochi (110 km) / Coimbatore (110 km)',
      localTransport: 'Taxis, auto-rickshaws, jeeps for estates. KSRTC buses. Private vehicle for waterfalls/viewpoints.',
      facilities: ['parking', 'restroom', 'drinking_water', 'tea_museum', 'tea_factory', 'national_park', 'viewpoints', 'waterfalls', 'trekking'],
      accessibility: 'Limited. Ghat roads with hairpin bends. Tea estates uneven. Park has some accessible trails.',
      accommodation: 'Tea estate bungalows (colonial), luxury resorts, budget hotels, homestays. Book early.',
      foodOptions: 'Kerala cuisine, appam-stew, fresh tea. Estate dining. Local toddy.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Munnar tea gardens misty', caption: 'Misty tea gardens at sunrise', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit Eravikulam early (7 AM) for tahr sightings. 2. Tea Museum for processing demo. 3. Top Station for sunrise. 3. Carry woolens - chilly. 4. Avoid monsoon - landslides, leeches. 5. Book estate bungalow for authentic experience.',
      safetyInfo: 'Safe. Ghat roads careful. Monsoon - landslides, leeches. Wildlife - keep distance. Emergency: Munnar hospital.',
      officialWebsite: 'https://munnar.tourism.kerala.gov.in',
      sourceReferences: ['https://munnar.tourism.kerala.gov.in/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-14'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-10'),
    },
    // KOCHI (COCHIN)
    {
      name: 'Kochi (Cochin)',
      slug: 'kochi',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'heritage_port',
      stateId: kerala.id,
      districtId: getDistrict('ernakulam').id,
      cityId: getCity('kochi')?.id,
      address: 'Kochi, Ernakulam District, Kerala 682001',
      latitude: 9.9312,
      longitude: 76.2673,
      shortDescription: 'Queen of Arabian Sea - historic Fort Kochi, Chinese fishing nets, Jewish synagogue, spice markets, and Kathakali performances.',
      fullDescription: `Kochi (Cochin), the "Queen of the Arabian Sea," is a vibrant port city with a rich history of spice trade dating back 600+ years. The city blends Portuguese, Dutch, British, Jewish, Arab, and Chinese influences in its architecture, cuisine, and culture.

Fort Kochi, the historic heart, features the iconic Chinese Fishing Nets (cheena vala), St. Francis Church (India's oldest European church, 1503), the Dutch Palace (Mattancherry) with Ramayana murals, the Paradesi Synagogue (1568, oldest in Commonwealth), and the Jew Town spice markets. The Kerala Kathakali Centre offers nightly performances of this classical dance-drama.

Modern Kochi includes Marine Drive (sunset promenade), Lulu Mall (India's largest), and the Kochi-Muziris Biennale (contemporary art festival, every 2 years). The city is the gateway to Kerala's backwaters and hill stations.`,
      history: `Ancient spice port (Muziris). Portuguese 1500 (Vasco da Gama). Dutch 1663. British 1795. Jewish community since 1st cent. CE. Spice trade hub. "Queen of Arabian Sea."`,
      significance: 'Queen of Arabian Sea. Fort Kochi heritage. Chinese fishing nets. Oldest European church (St. Francis). Oldest synagogue (Paradesi). Spice markets. Kathakali. Biennale.',
      bestTimeToVisit: 'October to March; Biennale (Dec-Mar, every 2 years); Onam (Aug/Sep)',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-22:00', tue: '6:00-22:00', wed: '6:00-22:00', thu: '6:00-22:00', fri: '6:00-22:00', sat: '6:00-22:00', sun: '6:00-22:00' }),
      entryFee: 'Free (individual attractions charge)',
      entryFeeVerified: true,
      howToReachRoad: 'Well connected by NH66, NH544. 200 km from Thiruvananthapuram. Excellent rail/air connectivity.',
      nearestRailway: 'Ernakulam Junction / Ernakulam Town - major stations',
      nearestAirport: 'Kochi International Airport (28 km) - 4th busiest in India',
      localTransport: 'Metro (Kochi Metro), buses, auto-rickshaws, taxis, ferries, app cabs.',
      facilities: ['parking', 'restroom', 'drinking_water', 'metro', 'ferries', 'heritage_walk', 'kathakali', 'spice_markets', 'mall'],
      accessibility: 'Good accessibility. Metro accessible. Heritage areas have some steps. Ferries accessible.',
      accommodation: 'Heritage hotels (Brunton Boatyard, Old Harbour), luxury, budget, homestays. Fort Kochi area best.',
      foodOptions: 'Seafood (karimeen, prawns), appam-stew, beef fry, toddy. Jew Town cafes. Fine dining.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Kochi Chinese fishing nets', caption: 'Iconic Chinese fishing nets at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Fort Kochi heritage walk (morning). 2. Chinese nets at sunset. 3. Kathakali performance (evening). 3. Jew Town spice shopping. 4. Marine Drive sunset. 5. Day trip to Alleppey (53 km). 6. Biennale if happening.',
      safetyInfo: 'Very safe. Tourist-friendly. Metro safe. Kochi Biennale area busy. Emergency: 112.',
      officialWebsite: 'https://kochi.tourism.kerala.gov.in',
      sourceReferences: ['https://kochi.tourism.kerala.gov.in/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-13'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-15'),
    },
    // PERIYAR NATIONAL PARK
    {
      name: 'Periyar National Park (Thekkady)',
      slug: 'periyar-national-park',
      category: DestinationCategory.FOREST_WILDLIFE,
      subCategory: 'tiger_reserve',
      stateId: kerala.id,
      districtId: getDistrict('idukki').id,
      cityId: null,
      address: 'Thekkady, Idukki District, Kerala 685509',
      latitude: 9.5833,
      longitude: 77.1333,
      shortDescription: 'Premier tiger reserve around Periyar Lake - boat safaris for elephant herds, bamboo rafting, jungle trekking, and spice plantations.',
      fullDescription: `Periyar National Park, centered around the picturesque Periyar Lake (formed by Mullaperiyar Dam, 1895), is one of South India's premier wildlife destinations. Spread across 925 sq km in the Cardamom Hills, this tiger reserve is famous for its boat safaris on the lake where large elephant herds come to drink and bathe.

The park's diverse ecosystems - tropical evergreen, moist deciduous, and grasslands - support: 40+ tigers, 1,000+ elephants (one of India's largest populations), gaur, sambar, wild boar, lion-tailed macaques (endemic), and 260+ bird species including the great hornbill.

Activities include boat safaris (2 hours) on Periyar Lake, bamboo rafting (3 hours), guided jungle treks (day/night), border hiking, spice plantation visits, and tribal village visits. The Periyar Tiger Reserve is one of India's best-managed parks with community-based ecotourism.`,
      history: `Royal hunting ground of Travancore Maharajas. Game reserve 1934. Wildlife sanctuary 1950. Tiger Reserve 1978 (Project Tiger). Mullaperiyar Dam 1895 created lake. Community ecotourism model.`,
      significance: 'Premier tiger reserve. Periyar Lake boat safaris. 1,000+ elephants. Bamboo rafting. Spice plantations. Community ecotourism model. Accessible wildlife.',
      bestTimeToVisit: 'October to March (best); Summer (Apr-May) for wildlife at lake; Monsoon closed (Jun-Sep)',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹500 (boat safari) / ₹2,500 (bamboo rafting) / ₹1,500 (jungle trek)',
      entryFeeVerified: true,
      howToReachRoad: '190 km from Kochi via NH85 (4.5 hrs). 110 km from Madurai. Ghat roads. Regular KSRTC buses.',
      nearestRailway: 'Kottayam (110 km) / Madurai (140 km)',
      nearestAirport: 'Kochi (140 km) / Madurai (140 km)',
      localTransport: 'Boat safari (book at reception). Bamboo rafting (book ahead). Taxis, jeeps for plantations.',
      facilities: ['parking', 'restroom', 'drinking_water', 'boat_safari', 'bamboo_rafting', 'jungle_trek', 'spice_plantation', 'interpretation_center', 'souvenir_shop'],
      accessibility: 'Boat safari accessible. Lake paths flat. Trekking/rafting strenuous. Lake viewpoint accessible.',
      accommodation: 'KTDC Hotel (Lake Palace, Aranya Nivas). Jungle lodges. Thekkady town hotels. Kumily hotels (4 km).',
      foodOptions: 'Kerala cuisine. Spice plantation meals. Kumily town for more options.',
      images: [
        { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200', altText: 'Periyar Lake elephant herd', caption: 'Elephant herd at Periyar Lake', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Book boat safari early (morning 7:30 AM best). 2. Bamboo rafting for intimate experience. 3. Jungle trek with tribal guide. 3. Visit spice plantations (cardamom, pepper). 4. Wear earth colors. 5. No plastic. 6. Carry binoculars.',
      safetyInfo: 'Safe on boat/raft. Follow guide. No getting off boat. No feeding. Emergency: Thekkady hospital.',
      officialWebsite: 'https://periyartigerreserve.org',
      sourceReferences: ['https://periyartigerreserve.org/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-12'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-20'),
    },
    // WAYANAD
    {
      name: 'Wayanad',
      slug: 'wayanad',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'hill_station',
      stateId: kerala.id,
      districtId: getDistrict('wayanad').id,
      cityId: null,
      address: 'Wayanad, Kerala 673121',
      latitude: 11.6854,
      longitude: 76.1320,
      shortDescription: 'Pristine hill district in Western Ghats - Edakkal Caves (Neolithic), Chembra Peak, Banasura Sagar Dam, and tribal culture.',
      fullDescription: `Wayanad, a pristine hill district in the Western Ghats at 700-2,100 meters, is Kerala's hidden gem with misty mountains, dense forests, spice plantations, and rich tribal heritage. This district is a biodiversity hotspot with wildlife sanctuaries, ancient caves, and stunning landscapes.

Key attractions include Edakkal Caves (Neolithic petroglyphs, 6,000+ years old), Chembra Peak (2,100m - highest, heart-shaped lake), Banasura Sagar Dam (largest earth dam in India), Muthanga Wildlife Sanctuary (elephant corridor), Soochipara Falls (three-tiered), Pookode Lake (boating), and the ancient Thirunelli Temple.

Wayanad is home to several tribal communities (Paniyas, Adiyas, Kurichyas) with unique traditions. The region produces premium coffee, pepper, cardamom, and honey. The Kurichya tribe's traditional archery and the Adiya tribe's folk dances are cultural treasures.`,
      history: `Ancient tribal land. Edakkal Caves - Neolithic (6000+ years). Pazhassi Raja (Kerala's Lion) guerrilla war 1790s. British plantations 19th cent. Wildlife sanctuaries 1970s.`,
      significance: 'Pristine Western Ghats. Edakkal Caves (Neolithic). Chembra Peak heart lake. Banasura Dam (largest earth dam). Tribal culture. Coffee/pepper. Muthanga elephant corridor.',
      bestTimeToVisit: 'October to March; Monsoon (Jun-Sep) for waterfalls, leeches',
      visitDuration: '3-4 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (individual attractions charge)',
      entryFeeVerified: true,
      howToReachRoad: '280 km from Kochi via NH766 (6 hrs). 130 km from Kozhikode. 110 km from Mysuru. Ghat roads with hairpin bends.',
      nearestRailway: 'Kozhikode (90 km) / Mysuru (110 km)',
      nearestAirport: 'Kozhikode (90 km) / Kannur (100 km) / Bengaluru (280 km)',
      localTransport: 'Private vehicle essential. Jeeps for estates/sanctuaries. KSRTC buses connect towns.',
      facilities: ['parking', 'restroom', 'drinking_water', 'caves', 'waterfalls', 'dam', 'sanctuary', 'viewpoints', 'trekking', 'tribal_village'],
      accessibility: 'Limited. Ghat roads. Caves have steps. Sanctuary terrain uneven. Dam accessible.',
      accommodation: 'Eco-resorts (Vythiri, Windflower), plantation bungalows, homestays, budget hotels. Book early.',
      foodOptions: 'Wayanad cuisine (bamboo rice, fish curry). Tribal food. Coffee, pepper, honey. Homestay meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Wayanad misty hills', caption: 'Misty Western Ghats in Wayanad', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Edakkal Caves - trek 1.5 km uphill. 2. Chembra Peak - permission needed, heart lake. 3. Banasura Dam - boating. 3. Muthanga Safari (book ahead). 4. Carry leech socks monsoon. 5. Respect tribal culture. 6. Carry woolens.',
      safetyInfo: 'Safe. Ghat roads careful. Monsoon - landslides, leeches. Wildlife - follow guide. Emergency: Kalpetta hospital.',
      officialWebsite: 'https://wayanad.tourism.kerala.gov.in',
      sourceReferences: ['https://wayanad.tourism.kerala.gov.in/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-11'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-25'),
    },
    // KOVALAM BEACH
    {
      name: 'Kovalam Beach',
      slug: 'kovalam-beach',
      category: DestinationCategory.BEACH,
      subCategory: 'crescent_beach',
      stateId: kerala.id,
      districtId: getDistrict('thiruvananthapuram').id,
      cityId: getCity('thiruvananthapuram')?.id,
      address: 'Kovalam, Thiruvananthapuram District, Kerala 695527',
      latitude: 8.4004,
      longitude: 76.9787,
      shortDescription: 'Iconic crescent beaches - Lighthouse, Hawah, Samudra - with Ayurveda resorts, catamaran rides, and stunning sunsets.',
      fullDescription: `Kovalam, Kerala's most famous beach destination, features three crescent-shaped beaches separated by rocky headlands: Lighthouse Beach (largest, named after Vizhinjam Lighthouse), Hawah Beach (Eve's Beach), and Samudra Beach (quieter, fishing harbor).

The beaches are lined with coconut palms and offer Ayurveda resorts, yoga centers, and catamaran rides. The Vizhinjam Lighthouse (36m) offers panoramic views. The beach is famous for its stunning sunsets, Ayurvedic treatments, and the annual Kovalam Literary Festival.

The nearby Vizhinjam Fishing Harbor is one of India's deepest natural harbors. The Kovalam Art Gallery and the ancient Halcyon Castle (now a luxury hotel) add to the charm. The beach is 16 km from Thiruvananthapuram city.`,
      history: `Traditional fishing village. European tourists 1930s. Hippie trail 1970s. LTTE training 1980s. Ayurveda boom 1990s. Lighthouse 1972. Major beach tourism hub.`,
      significance: 'Kerala\'s most famous beach. Three crescent beaches. Lighthouse Beach. Ayurveda capital. Catamaran rides. Sunset point. 16 km from Trivandrum.',
      bestTimeToVisit: 'September to March; avoid monsoon (rough seas)',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-20:00', tue: '6:00-20:00', wed: '6:00-20:00', thu: '6:00-20:00', fri: '6:00-20:00', sat: '6:00-20:00', sun: '6:00-20:00' }),
      entryFee: 'Free (lighthouse ₹10)',
      entryFeeVerified: true,
      howToReachRoad: '16 km from Thiruvananthapuram via NH66. Excellent road/rail/air connectivity.',
      nearestRailway: 'Thiruvananthapuram Central (16 km)',
      nearestAirport: 'Thiruvananthapuram International Airport (10 km)',
      localTransport: 'Auto-rickshaws, taxis, local buses, catamarans, app cabs.',
      facilities: ['parking', 'restroom', 'drinking_water', 'ayurveda_centers', 'yoga_centers', 'catamaran_rides', 'lighthouse', 'surfing'],
      accessibility: 'Good accessibility. Beaches flat. Lighthouse has steps. Resorts accessible.',
      accommodation: 'Ayurveda resorts (Somatheeram, Kairali), luxury hotels (Leela, Taj), budget hotels, homestays.',
      foodOptions: 'Seafood (karimeen, prawns), appam-stew, toddy. Beach shacks. Ayurveda diet.',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Kovalam Lighthouse Beach sunset', caption: 'Lighthouse Beach at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Lighthouse Beach for activity, Samudra for quiet. 2. Ayurveda treatment (book 3+ days). 3. Catamaran ride at sunset. 3. Lighthouse climb (36m). 4. Vizhinjam harbor for fishing boats. 5. Carry sunscreen. 6. Avoid monsoon - rough seas.',
      safetyInfo: 'Safe. Lifeguards on duty. Strong currents - swim in designated zones. Ayurveda centers certified. Emergency: Trivandrum medical college.',
      officialWebsite: 'https://kovalam.tourism.kerala.gov.in',
      sourceReferences: ['https://kovalam.tourism.kerala.gov.in/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-10'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-01'),
    },
    // GURUVAYUR TEMPLE
    {
      name: 'Guruvayur Temple',
      slug: 'guruvayur-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'krishna',
      stateId: kerala.id,
      districtId: getDistrict('thrissur').id,
      cityId: null,
      address: 'Guruvayur, Thrissur District, Kerala 680101',
      latitude: 10.5951,
      longitude: 76.0389,
      shortDescription: 'Dwaraka of South India - ancient Krishna temple with 5,000+ daily devotees, elephant sanctuary, and strict dress code.',
      fullDescription: `The Guruvayur Sri Krishna Temple, often called the "Dwaraka of South India," is one of the most important Krishna temples in India. Dedicated to Lord Guruvayurappan (Krishna), this ancient temple attracts millions of devotees annually, with 5,000-50,000 daily visitors.

The temple's unique feature is its strict traditional dress code (men: mundu/dhoti, no shirts; women: saree/long skirt). The deity is a four-armed Krishna standing with conch, discus, mace, and lotus. The temple owns over 50 elephants at the Punnathur Kotta Elephant Sanctuary (3 km), the world's largest captive elephant population.

The temple follows strict rituals - the day begins with Nirmalyam (3 AM) and ends with Trippuka (10 PM). The annual Ekadasi festival (Nov/Dec) and the Guruvayur Utsavam (Feb/Mar) are grand. The temple's annadanam feeds 10,000+ daily. The temple's wealth and gold reserves are among the highest in India.`,
      history: `Ancient temple (pre-16th cent.). Current structure 1638 CE. "Dwaraka of South." 5,000-50,000 daily devotees. 50+ elephants at Punnathur Kotta. Wealthy temple. Strict dress code.`,
      significance: 'Dwaraka of South India. 51st Shakti Peetha nearby. 50+ elephants (Punnathur Kotta). Strict dress code. 5,000-50,000 daily devotees. Wealthy temple. Annadanam 10k+ daily.',
      bestTimeToVisit: 'October to March; Ekadasi (Nov/Dec), Utsavam (Feb/Mar) for festivals',
      visitDuration: '3-4 hours (including darshan queue)',
      visitingHours: JSON.stringify({ mon: '3:00-21:30', tue: '3:00-21:30', wed: '3:00-21:30', thu: '3:00-21:30', fri: '3:00-21:30', sat: '3:00-21:30', sun: '3:00-21:30' }),
      entryFee: 'Free (special darshan ₹250-1000)',
      entryFeeVerified: true,
      howToReachRoad: '29 km from Thrissur. 80 km from Kochi. 290 km from Thiruvananthapuram. Excellent connectivity.',
      nearestRailway: 'Guruvayur (in town) / Thrissur (29 km)',
      nearestAirport: 'Kochi (80 km) / Kozhikode (80 km)',
      localTransport: 'Auto-rickshaws, taxis, temple buses. Walking distance in temple town.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'annadanam', 'elephant_sanctuary', 'museum', 'shoe_stand', 'wheelchair', 'special_darshan'],
      accessibility: 'Good accessibility. Ramps at entrances. Special darshan for elderly. Wheelchair assistance. Elephant sanctuary accessible.',
      accommodation: 'Temple devaswom accommodation, hotels, dharamshalas. Book online via devaswom portal.',
      foodOptions: 'Free annadanam (10k+ daily). Prasadam (palpayasam, appam). Vegetarian hotels. Guruvayur famous for banana chips.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Guruvayur Temple gopuram', caption: 'Ancient Krishna temple - Dwaraka of South', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Strict dress code: men - mundu/dhoti (no shirt), women - saree/long skirt. 2. Early morning (3-5 AM) for shortest queue. 3. Visit Punnathur Kotta (elephants). 3. Free annadanam - don\'t miss. 4. Book special darshan online. 5. Respect traditions.',
      safetyInfo: 'Very safe. Temple well-managed. Crowded festivals. Free meals. Medical facilities. Emergency: Thrissur medical college.',
      officialWebsite: 'https://guruvayurdevaswom.org',
      sourceReferences: ['https://guruvayurdevaswom.org/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-09'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-10'),
    },
    // BEKAL FORT
    {
      name: 'Bekal Fort',
      slug: 'bekal-fort',
      category: DestinationCategory.FORT,
      subCategory: 'coastal',
      stateId: kerala.id,
      districtId: getDistrict('kasaragod').id,
      cityId: null,
      address: 'Bekal Fort, Kasaragod District, Kerala 671318',
      latitude: 12.3833,
      longitude: 75.0333,
      shortDescription: 'Largest fort in Kerala - 300-year-old keyhole-shaped coastal fort with observation towers, beach, and Arabian Sea views.',
      fullDescription: `Bekal Fort, the largest fort in Kerala, is a magnificent 300-year-old keyhole-shaped coastal fort spread over 40 acres on the Arabian Sea coast. Built by Shivappa Nayaka of Bednore in 1650 CE, this fort was strategically positioned to monitor the coastal trade routes.

The fort's unique keyhole shape, massive laterite walls (12m high), 15 observation towers, and the sea bastion with cannon emplacements make it architecturally unique. The fort's zigzag entrance and surrounding moat were designed for defense. The Hanuman Temple at the entrance and the ancient mosque inside reflect religious harmony.

The adjacent Bekal Beach is pristine with golden sands. The fort's observation towers offer panoramic views of the Arabian Sea, the Lakshadweep islands (on clear days), and the surrounding coconut groves. The fort is beautifully illuminated at night.`,
      history: `Built 1650 by Shivappa Nayaka (Bednore). Mysore, British, Tipu Sultan occupations. Largest fort in Kerala. Keyhole shape. Coastal defense. ASI protected.`,
      significance: 'Largest fort in Kerala. Keyhole shape. Coastal location. 15 observation towers. 300+ years old. Bekal Beach. Night illumination. Coastal defense history.',
      bestTimeToVisit: 'October to March; early morning/late afternoon for light',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '8:00-17:30', tue: '8:00-17:30', wed: '8:00-17:30', thu: '8:00-17:30', fri: '8:00-17:30', sat: '8:00-17:30', sun: '8:00-17:30' }),
      entryFee: '₹25 Indians, ₹300 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '16 km from Kasaragod. 65 km from Mangaluru. 120 km from Kannur. NH66 passes nearby.',
      nearestRailway: 'Kasaragod (16 km) / Kanhangad (10 km)',
      nearestAirport: 'Mangaluru (65 km) / Kannur (120 km)',
      localTransport: 'Auto-rickshaws, taxis from Kasaragod/Kanhangad. Beach accessible by road.',
      facilities: ['parking', 'restroom', 'drinking_water', 'towers', 'beach', 'temple', 'mosque', 'cafeteria', 'souvenir_shop'],
      accessibility: 'Partially accessible. Main pathways paved. Towers have steps. Beach accessible. Ramp at entrance.',
      accommodation: 'Taj Bekal Resort (luxury), Neeleshwar Hermitage, budget hotels in Kasaragod/Kanhangad.',
      foodOptions: 'Kerala cuisine, seafood, neer dosa, kasaragod idli. Beach shacks. Resort dining.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Bekal Fort observation tower', caption: 'Keyhole-shaped coastal fort at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit late afternoon for sunset from towers. 2. Beach walk after fort. 3. Night illumination beautiful. 4. Combine with Chandragiri Fort (15 km). 4. Bekal Beach for swimming. 5. Carry water, sunscreen.',
      safetyInfo: 'Safe. ASI site. Towers have railings. Beach currents - swim designated areas. Emergency: Kasaragod hospital.',
      officialWebsite: 'https://bekalfort.kerala.gov.in',
      sourceReferences: ['https://bekalfort.kerala.gov.in/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-08'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-01'),
    },
    // KOZHIKODE
    {
      name: 'Kozhikode (Calicut)',
      slug: 'kozhikode',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'historic_port',
      stateId: kerala.id,
      districtId: getDistrict('kozhikode').id,
      cityId: getCity('kozhikode')?.id,
      address: 'Kozhikode, Kerala 673001',
      latitude: 11.2588,
      longitude: 75.7804,
      shortDescription: 'Historic spice port where Vasco da Gama landed - Kappad Beach, SM Street, Mishkal Mosque, and Malabar cuisine.',
      fullDescription: `Kozhikode (Calicut), the historic port where Vasco da Gama landed in 1498 opening the sea route to India, is a city steeped in maritime history. The Zamorin rulers made it the capital of Malabar and a major spice trading center.

Key attractions include Kappad Beach (Vasco da Gama landing site, 1498), SM Street (Sweet Meat Street - famous for Kozhikode halwa and banana chips), Mishkal Mosque (14th century, largest wooden mosque in Kerala), Tali Temple (14th century, laterite architecture), and the Pazhassiraja Museum.

The city is famous for its Malabar cuisine - Kozhikode biryani, banana chips, halwa, and seafood. The Beypore port nearby builds traditional uru (Arabian trading vessels). The annual Malabar Mahotsav showcases the region's culture.`,
      history: `Capital of Zamorins. Vasco da Gama 1498 - sea route to India. Major spice port. Portuguese, Dutch, British factories. "City of Spices." Malabar cuisine origin.`,
      significance: 'Vasco da Gama landing (1498). Spice trade capital. SM Street (halwa/chips). Mishkal Mosque (wooden). Malabar cuisine. Beypore uru building.',
      bestTimeToVisit: 'October to March; Malabar Mahotsav (Jan) for culture',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-22:00', tue: '6:00-22:00', wed: '6:00-22:00', thu: '6:00-22:00', fri: '6:00-22:00', sat: '6:00-22:00', sun: '6:00-22:00' }),
      entryFee: 'Free (individual attractions charge)',
      entryFeeVerified: true,
      howToReachRoad: '380 km from Kochi via NH66. 410 km from Thiruvananthapuram. Excellent rail/air connectivity.',
      nearestRailway: 'Kozhikode (major station)',
      nearestAirport: 'Kozhikode International Airport (28 km)',
      localTransport: 'City buses, auto-rickshaws, taxis, app cabs.',
      facilities: ['parking', 'restroom', 'drinking_water', 'beach', 'mosque', 'museum', 'sweet_meat_street', 'port', 'halwa_shops'],
      accessibility: 'Good accessibility. City well-connected. Beach accessible. Mosque has steps.',
      accommodation: 'Luxury hotels (The Gateway, Raviz), mid-range, budget. Beachside resorts.',
      foodOptions: 'Kozhikode biryani, halwa, banana chips, seafood. SM Street snacks. Malabar cuisine.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Kozhikode Kappad Beach', caption: 'Vasco da Gama landing site', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Kappad Beach - Vasco da Gama monument. 2. SM Street for halwa/chips. 3. Mishkal Mosque architecture. 3. Beypore port - uru building. 4. Try Kozhikode biryani. 5. Pazhassiraja Museum.',
      safetyInfo: 'Very safe. City well-managed. Emergency: 112.',
      officialWebsite: 'https://kozhikode.nic.in',
      sourceReferences: ['https://kozhikode.nic.in/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-07'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-08-10'),
    },
    // ATHIRAPALLY WATERFALLS
    {
      name: 'Athirappilly Waterfalls',
      slug: 'athirappilly-waterfalls',
      category: DestinationCategory.WATERFALL,
      subCategory: 'niagara_india',
      stateId: kerala.id,
      districtId: getDistrict('thrissur').id,
      cityId: null,
      address: 'Athirappilly, Thrissur District, Kerala 680721',
      latitude: 10.2872,
      longitude: 76.5717,
      shortDescription: 'Niagara of India - 80ft waterfall on Chalakudy River, Western Ghats biodiversity, filming location for Bahubali.',
      fullDescription: `Athirappilly Waterfalls, the "Niagara of India," is an 80-foot (24m) wide waterfall on the Chalakudy River, originating from the Anamudi mountains in the Western Ghats. This spectacular waterfall, surrounded by lush tropical forests, is the largest waterfall in Kerala and a popular filming location (Bahubali, Raavan, Guru).

The waterfall is most spectacular during monsoon (June-September) when the Chalakudy River is in full flow. The surrounding Sholayar forest range is part of the Western Ghats biodiversity hotspot, home to endangered species like the lion-tailed macaque, great hornbill, and Nilgiri langur.

The Vazhachal Waterfalls (5 km downstream) and the Charpa Falls are nearby. The Athirappilly-Vazhachal area is an Important Bird Area (IBA) with 150+ bird species. The forest department offers guided treks and the Dream World Water Park is nearby.`,
      history: `Chalakudy River from Anamudi. Hydroelectric projects 1960s. Filming location (Bahubali, Raavan, Guru). Biodiversity hotspot. Western Ghats UNESCO. Important Bird Area.`,
      significance: 'Niagara of India. Largest waterfall in Kerala. Bahubali filming location. Western Ghats biodiversity. Vazhachal nearby. Important Bird Area.',
      bestTimeToVisit: 'Monsoon (Jun-Sep) for full flow; Oct-Feb for pleasant weather',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '8:00-18:00', tue: '8:00-18:00', wed: '8:00-18:00', thu: '8:00-18:00', fri: '8:00-18:00', sat: '8:00-18:00', sun: '8:00-18:00' }),
      entryFee: '₹50 Indians, ₹100 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '63 km from Kochi via NH544. 30 km from Chalakudy. 90 km from Coimbatore. Regular KSRTC buses.',
      nearestRailway: 'Chalakudy (30 km) / Angamaly (40 km)',
      nearestAirport: 'Kochi (55 km) / Coimbatore (90 km)',
      localTransport: 'Taxis, auto-rickshaws, KSRTC buses. Private vehicle for Vazhachal (5 km).',
      facilities: ['parking', 'restroom', 'drinking_water', 'viewpoint', 'cafeteria', 'souvenir_shop', 'trekking_guide'],
      accessibility: 'Partially accessible. Viewpoint near parking. Steps to base. Slippery in monsoon.',
      accommodation: 'Rainforest resorts (Athirappilly Green Trees), budget hotels in Chalakudy. Jungle lodges.',
      foodOptions: 'Kerala cuisine, freshwater fish. Simple meals at cafeteria. Chalakudy for more options.',
      images: [
        { url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200', altText: 'Athirappilly Waterfalls monsoon', caption: 'Niagara of India in full flow', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Monsoon (Jun-Sep) for full flow. 2. Vazhachal Falls (5 km) also visit. 3. Wildlife - lion-tailed macaque, hornbill. 3. Dream World Water Park nearby. 4. Carry raincoat monsoon. 5. Slippery rocks - caution.',
      safetyInfo: 'Safe. Viewpoint railings. Monsoon - strong flow, slippery. No swimming. Emergency: Chalakudy hospital.',
      officialWebsite: 'https://athirappilly.kerala.gov.in',
      sourceReferences: ['https://athirappilly.kerala.gov.in/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-06'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-15'),
    },
    // VARKALA BEACH
    {
      name: 'Varkala Beach (Papanasam Beach)',
      slug: 'varkala-beach',
      category: DestinationCategory.BEACH,
      subCategory: 'cliff_beach',
      stateId: kerala.id,
      districtId: getDistrict('thiruvananthapuram').id,
      cityId: null,
      address: 'Varkala, Thiruvananthapuram District, Kerala 695141',
      latitude: 8.7361,
      longitude: 76.7150,
      shortDescription: 'Unique cliff-side beach with laterite cliffs, natural spring, Janardanaswamy Temple, and stunning Arabian Sea sunsets.',
      fullDescription: `Varkala Beach (Papanasam Beach) is unique in Kerala - a stunning beach backed by dramatic laterite cliffs (15-30m high) overlooking the Arabian Sea. The cliff-top promenade offers breathtaking views, with cafes, shops, and yoga centers lining the edge.

The beach is considered sacred (Papanasam = destroyer of sins) with a natural mineral spring believed to have medicinal properties. The 2,000-year-old Janardanaswamy Temple (Vishnu) sits atop the cliffs. The Sivagiri Mutt (ashram of Sree Narayana Guru) is nearby.

The beach offers paragliding, surfing, and Ayurveda treatments. The sunset from the cliff-top cafes is spectacular. The annual Varkala Festival (Jan/Feb) features cultural performances. The beach is 50 km from Thiruvananthapuram.`,
      history: `Papanasam - sacred beach (sins washed away). Janardanaswamy Temple 2000 years. Sree Narayana Guru Sivagiri Mutt 1904. Geological wonder - laterite cliffs. Cliff-top development recent.`,
      significance: 'Unique cliff-side beach. Papanasam - sacred. Janardanaswamy Temple. Sivagiri Mutt (Narayana Guru). Mineral spring. Paragliding. Stunning sunsets.',
      bestTimeToVisit: 'October to March; avoid monsoon (rough seas, cliff erosion)',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-20:00', tue: '6:00-20:00', wed: '6:00-20:00', thu: '6:00-20:00', fri: '6:00-20:00', sat: '6:00-20:00', sun: '6:00-20:00' }),
      entryFee: 'Free (temple free)',
      entryFeeVerified: true,
      howToReachRoad: '50 km from Thiruvananthapuram via NH66. 160 km from Kochi. Good rail/road connectivity.',
      nearestRailway: 'Varkala (on Trivandrum-Kollam line)',
      nearestAirport: 'Thiruvananthapuram (50 km)',
      localTransport: 'Auto-rickshaws, taxis, cliff-top walkway. Beach accessible via stairs/lift.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cliff_walkway', 'paragliding', 'surfing', 'ayurveda', 'yoga', 'temple', 'spring'],
      accessibility: 'Partially accessible. Cliff walkway flat. Stairs/lift to beach. Temple has steps. Cafes accessible.',
      accommodation: 'Cliff-top cafes with rooms, Ayurveda resorts, budget hotels, homestays. Book early.',
      foodOptions: 'Seafood, Kerala cuisine, toddy. Cliff-top cafes (continental, Israeli). Spring water.',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Varkala Beach cliffs sunset', caption: 'Laterite cliffs at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Cliff-top walk for sunset views. 2. Papanasam beach dip (sacred). 3. Janardanaswamy Temple. 4. Sivagiri Mutt (Narayana Guru). 4. Paragliding (book ahead). 5. Cliff-top cafes for sunset. 6. Avoid monsoon - cliff erosion.',
      safetyInfo: 'Safe. Lifeguards. Cliff edges - stay behind railings. Monsoon - rough seas, erosion. Spring water - drink. Emergency: Varkala hospital.',
      officialWebsite: 'https://varkala.tourism.kerala.gov.in',
      sourceReferences: ['https://varkala.tourism.kerala.gov.in/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-05'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-15'),
    },
    // THIRUVANANTHAPURAM
    {
      name: 'Thiruvananthapuram (Trivandrum)',
      slug: 'thiruvananthapuram',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'capital_city',
      stateId: kerala.id,
      districtId: getDistrict('thiruvananthapuram').id,
      cityId: getCity('thiruvananthapuram')?.id,
      address: 'Thiruvananthapuram, Kerala 695001',
      latitude: 8.5241,
      longitude: 76.9366,
      shortDescription: 'Capital of Kerala - Padmanabhaswamy Temple (world\'s richest), Napier Museum, Kuthiramalika Palace, and gateway to Kovalam/Kanyakumari.',
      fullDescription: `Thiruvananthapuram (Trivandrum), the capital of Kerala, is a city of temples, palaces, museums, and beaches. Built on seven hills, the city gets its name from "Thiru-Anantha-Puram" (City of Lord Anantha/Vishnu).

The crown jewel is the Sree Padmanabhaswamy Temple - the world's richest temple with vaults containing billions in gold, jewels, and artifacts. The temple's 100-foot gopuram and intricate Dravidian architecture are magnificent. Other attractions include the Napier Museum (Indo-Saracenic architecture), Kuthiramalika Palace (horse palace), the Kanakakunnu Palace, and the nearby beaches (Kovalam 16km, Varkala 50km, Shanghumugham).

The city is a major IT hub (Technopark), educational center, and the gateway to Kerala's southern attractions. The annual Nishagandhi Dance Festival and the Onam celebrations are cultural highlights.`,
      history: `Ancient Anantha Padmanabha temple. Travancore capital 1745. Padmanabhaswamy Temple - richest. British residency. Post-independence: Kerala capital. IT hub (Technopark). Seven hills city.`,
      significance: 'Kerala capital. Padmanabhaswamy Temple - world\'s richest. Seven hills. IT hub. Museums, palaces. Gateway to Kovalam/Kanyakumari. Cultural festivals.',
      bestTimeToVisit: 'October to March; Onam (Aug/Sep), Temple festivals',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-22:00', tue: '6:00-22:00', wed: '6:00-22:00', thu: '6:00-22:00', fri: '6:00-22:00', sat: '6:00-22:00', sun: '6:00-22:00' }),
      entryFee: 'Free (temple free, special darshan charge)',
      entryFeeVerified: true,
      howToReachRoad: 'Well connected by NH66, NH544. Excellent rail/air connectivity. 220 km from Kochi.',
      nearestRailway: 'Thiruvananthapuram Central - major station',
      nearestAirport: 'Thiruvananthapuram International Airport (4 km)',
      localTransport: 'City buses, auto-rickshaws, taxis, app cabs, metro (under construction).',
      facilities: ['parking', 'restroom', 'drinking_water', 'temple', 'museum', 'palace', 'beaches_nearby', 'it_park', 'festivals'],
      accessibility: 'Good accessibility. Temple has special darshan. Museums accessible. Metro under construction.',
      accommodation: 'Luxury hotels (Taj, Vivanta), mid-range, budget, homestays. Beachside at Kovalam.',
      foodOptions: 'Kerala cuisine (sadya, appam-stew), seafood, beef fry. Temple prasadam. Street food.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Trivandrum Padmanabhaswamy Temple', caption: 'World\'s richest temple - Padmanabhaswamy', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Padmanabhaswamy Temple - strict dress code (men: mundu, women: saree). 2. Special darshan booking online. 3. Napier Museum, Kuthiramalika Palace. 3. Kovalam (16 km), Varkala (50 km), Kanyakumari (85 km). 4. Onam festival (Aug/Sep). 5. Technopark for IT.',
      safetyInfo: 'Very safe. Capital city. Well-managed. Temple security high. Emergency: 112, Medical college.',
      officialWebsite: 'https://thiruvananthapuram.nic.in',
      sourceReferences: ['https://thiruvananthapuram.nic.in/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-04'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-08-20'),
    },
    // SILENT VALLEY NATIONAL PARK
    {
      name: 'Silent Valley National Park',
      slug: 'silent-valley-national-park',
      category: DestinationCategory.FOREST_WILDLIFE,
      subCategory: 'rainforest',
      stateId: kerala.id,
      districtId: getDistrict('palakkad').id,
      cityId: null,
      address: 'Silent Valley, Palakkad District, Kerala 678581',
      latitude: 11.1333,
      longitude: 76.4333,
      shortDescription: 'Pristine tropical rainforest - last undisturbed tract in Western Ghats, lion-tailed macaque, 1,000+ flowering plants, Kunthi River.',
      fullDescription: `Silent Valley National Park is one of India's last remaining tracts of undisturbed tropical rainforest in the Western Ghats. This 89.5 sq km core zone (148 sq km buffer) in the Nilgiri Hills was saved from a hydroelectric project in the 1970s by a historic people's movement - India's first major environmental campaign.

The park's 236 sq km (core + buffer) harbors incredible biodiversity: 1,000+ flowering plants, 34 mammal species (lion-tailed macaque - endemic, Nilgiri langur, tiger, elephant), 200+ bird species (Malabar pied hornbill, Ceylon frogmouth), 128 butterfly species, and numerous reptiles/amphibians. The Kunthi River flows crystal clear through the valley.

The park is a living laboratory for rainforest ecology. The famous Sairandhri (Draupadi) is said to have stayed here during exile. Access is strictly controlled - only guided tours from Mukkali (23 km trek/jeep). The park's silence (absence of cicadas) gives it its name.`,
      history: `Saved from hydroelectric project 1970s (people's movement - India's first env campaign). National Park 1984. UNESCO Biosphere Reserve 2000 (Nilgiri). Core 89.5 sq km. Lion-tailed macaque stronghold.`,
      significance: 'Last pristine rainforest in Western Ghats. Lion-tailed macaque stronghold. 1,000+ flowering plants. Kunthi River. Saved by people\'s movement. Biodiversity hotspot.',
      bestTimeToVisit: 'December to April; Monsoon closed (Jun-Nov)',
      visitDuration: 'Full day (guided tour only)',
      visitingHours: JSON.stringify({ mon: '8:00-13:00', tue: '8:00-13:00', wed: '8:00-13:00', thu: '8:00-13:00', fri: '8:00-13:00', sat: '8:00-13:00', sun: '8:00-13:00' }),
      entryFee: '₹500 (guided tour with jeep/trek)',
      entryFeeVerified: true,
      howToReachRoad: '80 km from Coimbatore via Anaikatti. 60 km from Palakkad. 40 km from Mannarkkad. Mukkali base camp.',
      nearestRailway: 'Palakkad (60 km) / Coimbatore (80 km)',
      nearestAirport: 'Coimbatore (80 km) / Kozhikode (100 km)',
      localTransport: 'Guided jeep/trek from Mukkali (book at office). No private vehicles inside.',
      facilities: ['parking', 'restroom', 'drinking_water', 'guided_tour', 'interpretation_center', 'watchtower', 'nature_trail', 'souvenir_shop'],
      accessibility: 'Guided tour only. Jeep/trek strenuous. Watchtower accessible. No wheelchair access inside core.',
      accommodation: 'Forest rest house at Mukkali. Hotels in Mannarkkad (40 km) / Palakkad (60 km). Coimbatore (80 km).',
      foodOptions: 'Forest canteen (simple). Mannarkkad for meals. Carry snacks/water.',
      images: [
        { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200', altText: 'Silent Valley rainforest canopy', caption: 'Pristine tropical rainforest canopy', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Book guided tour at Mukkali office (8 AM-1 PM). 2. Carry leech socks, raincoat. 3. No plastic, no noise. 3. Lion-tailed macaque sighting rare but possible. 4. Kunthi River crystal clear. 5. Book early - limited slots. 6. Carry snacks/water.',
      safetyInfo: 'Safe on guided tour. Leeches common. No solo entry. Follow guide strictly. Emergency: Mannarkkad hospital.',
      officialWebsite: 'https://silentvalley.gov.in',
      sourceReferences: ['https://silentvalley.gov.in/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-03'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-25'),
    },
    // THRISSUR POORAM / VADAKKUNATHAN TEMPLE
    {
      name: 'Vadakkunnathan Temple',
      slug: 'vadakkunnathan-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'shiva',
      stateId: kerala.id,
      districtId: getDistrict('thrissur').id,
      cityId: null,
      address: 'Vadakkunnathan Temple, Thrissur, Kerala 680001',
      latitude: 10.5276,
      longitude: 76.2144,
      shortDescription: 'Ancient Shiva temple - UNESCO Intangible Heritage (Thrissur Pooram), mural paintings, koothambalam, and cultural capital of Kerala.',
      fullDescription: `The Vadakkunnathan Temple in Thrissur is one of Kerala's oldest and most revered Shiva temples, believed to have been founded by Parasurama. This massive temple complex in the heart of Thrissur city is famous for its unique architecture - a circular sanctum, massive stone walls, and the iconic koothambalam (temple theater) with exquisite wood carvings.

The temple is the venue for the world-famous Thrissur Pooram (April/May) - a spectacular festival of elephants, percussion, and fireworks that UNESCO recognized as Intangible Cultural Heritage. The temple's mural paintings (17th century) depicting Mahabharata scenes are masterpieces. The temple has no idol worship - the Shiva lingam is covered in ghee (clarified butter) from centuries of offerings.

Thrissur, the "Cultural Capital of Kerala," hosts numerous institutions: Kerala Kalamandalam (classical arts), Kerala Sahitya Akademi, and Kerala Sangeetha Nataka Akademi. The city's name derives from "Thiru-Shiva-Perur" (Sacred City of Shiva).`,
      history: `Founded by Parasurama (legend). Current structure 8th-9th cent. Renovated by Rama Varma (1790-1805). Thrissur Pooram started 1798 by Sakthan Thampuran. UNESCO Intangible Heritage 2012 (Pooram). Cultural capital.`,
      significance: 'Ancient Shiva temple (Parasurama). Thrissur Pooram (UNESCO Intangible Heritage). Mural paintings. Koothambalam. Cultural capital of Kerala. Ghee-covered lingam.',
      bestTimeToVisit: 'October to March; Thrissur Pooram (Apr/May) - world\'s most spectacular temple festival',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '4:00-21:00', tue: '4:00-21:00', wed: '4:00-21:00', thu: '4:00-21:00', fri: '4:00-21:00', sat: '4:00-21:00', sun: '4:00-21:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: 'Thrissur city center. 290 km from Thiruvananthapuram. 280 km from Kochi. Excellent rail/road connectivity.',
      nearestRailway: 'Thrissur (in city center) - major station',
      nearestAirport: 'Kochi (55 km) / Kozhikode (85 km)',
      localTransport: 'Auto-rickshaws, taxis, city buses. Walking distance in city center.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'museum', 'koothambalam', 'guide_available', 'annadanam', 'shoe_stand'],
      accessibility: 'Good accessibility. Flat temple grounds. Museum accessible. Koothambalam has steps.',
      accommodation: 'Hotels in Thrissur city. Keralam Hotel (heritage). Budget options. Guruvayur (29 km) for more.',
      foodOptions: 'Free annadanam. Thrissur famous for vellayappam, achappam. Vegetarian hotels. Pooram feast.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Vadakkunnathan Temple gopuram', caption: 'Ancient Shiva temple - Thrissur Pooram venue', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Thrissur Pooram (Apr/May) - book months ahead. 2. See mural paintings (17th cent.). 3. Koothambalam architecture. 4. Thrissur city - cultural capital. 4. Combine with Guruvayur (29 km). 5. No photography inside sanctum.',
      safetyInfo: 'Very safe. Temple well-managed. Pooram - massive crowds but well-organized. Emergency: Thrissur medical college.',
      officialWebsite: 'https://vadakkunnathantemple.org',
      sourceReferences: ['https://vadakkunnathantemple.org/', 'https://www.keralatourism.org/'],
      lastVerifiedDate: new Date('2024-01-02'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-30'),
    },
  ]

  // Insert destinations
  let created = 0
  for (const destData of destinationsData) {
    const { images, ...dest } = destData
    const destination = await prisma.destination.upsert({
      where: { slug: dest.slug },
      update: {},
      create: dest,
    })
    for (const img of images) {
      await prisma.destinationImage.upsert({
        where: { id: img.url },
        update: {},
        create: {
          destinationId: destination.id,
          url: img.url,
          altText: img.altText,
          caption: img.caption,
          isPrimary: img.isPrimary,
          sortOrder: img.sortOrder,
        },
      })
    }
    created++
  }
  console.log(`✅ Created ${created} destinations`)

  // Update counts
  for (const district of districts) {
    const count = await prisma.destination.count({ where: { districtId: district.id, isPublished: true } })
    await prisma.district.update({ where: { id: district.id }, data: { destinationCount: count } })
  }
  const stateCount = await prisma.destination.count({ where: { stateId: kerala.id, isPublished: true } })
  await prisma.state.update({ where: { id: kerala.id }, data: { destinationCount: stateCount } })

  console.log('🎉 Kerala seeding complete!')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })