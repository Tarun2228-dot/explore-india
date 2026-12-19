import { PrismaClient, DestinationCategory, VerificationStatus, StateType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Maharashtra data...')
  
  const india = await prisma.country.findUnique({ where: { code: 'IN' } })
  if (!india) throw new Error('India not found')

  const maharashtra = await prisma.state.upsert({
    where: { slug: 'maharashtra' },
    update: {},
    create: {
      name: 'Maharashtra',
      slug: 'maharashtra',
      code: 'MH',
      type: StateType.STATE,
      countryId: india.id,
      description: 'Maharashtra, India\'s economic powerhouse, offers incredible diversity - from the bustling metropolis of Mumbai to the ancient caves of Ajanta-Ellora, from the hill stations of Mahabaleshwar to the wildlife of Tadoba. The land of Shivaji Maharaj blends Maratha valor with modern progress.',
      shortIntro: 'Mumbai, Maratha forts, Ajanta-Ellora caves, hill stations & tiger reserves - economic heart of India.',
      heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200',
      destinationCount: 0,
      isLaunched: true,
      sortOrder: 5,
    },
  })

  const districtsData = [
    { name: 'Mumbai City', slug: 'mumbai-city', lat: 18.9647, lng: 72.8258 },
    { name: 'Mumbai Suburban', slug: 'mumbai-suburban', lat: 19.1197, lng: 72.9056 },
    { name: 'Thane', slug: 'thane', lat: 19.2183, lng: 72.9781 },
    { name: 'Palghar', slug: 'palghar', lat: 19.6968, lng: 72.7644 },
    { name: 'Raigad', slug: 'raigad', lat: 18.5158, lng: 73.1824 },
    { name: 'Ratnagiri', slug: 'ratnagiri', lat: 16.9902, lng: 73.3120 },
    { name: 'Sindhudurg', slug: 'sindhudurg', lat: 16.0869, lng: 73.6409 },
    { name: 'Nashik', slug: 'nashik', lat: 19.9975, lng: 73.7898 },
    { name: 'Dhule', slug: 'dhule', lat: 20.9042, lng: 74.7749 },
    { name: 'Nandurbar', slug: 'nandurbar', lat: 21.3691, lng: 74.2518 },
    { name: 'Jalgaon', slug: 'jalgaon', lat: 21.0077, lng: 75.5626 },
    { name: 'Ahmednagar', slug: 'ahmednagar', lat: 19.0948, lng: 74.7480 },
    { name: 'Pune', slug: 'pune', lat: 18.5204, lng: 73.8567 },
    { name: 'Satara', slug: 'satara', lat: 17.6805, lng: 73.9824 },
    { name: 'Sangli', slug: 'sangli', lat: 16.8524, lng: 74.5815 },
    { name: 'Solapur', slug: 'solapur', lat: 17.6599, lng: 75.9064 },
    { name: 'Kolhapur', slug: 'kolhapur', lat: 16.7050, lng: 74.2433 },
    { name: 'Aurangabad', slug: 'aurangabad', lat: 19.8762, lng: 75.3433 },
    { name: 'Jalna', slug: 'jalna', lat: 19.8359, lng: 75.8814 },
    { name: 'Parbhani', slug: 'parbhani', lat: 19.2614, lng: 76.7764 },
    { name: 'Hingoli', slug: 'hingoli', lat: 19.7169, lng: 77.1489 },
    { name: 'Beed', slug: 'beed', lat: 18.9891, lng: 75.7600 },
    { name: 'Nanded', slug: 'nanded', lat: 19.1383, lng: 77.3210 },
    { name: 'Osmanabad', slug: 'osmanabad', lat: 18.1816, lng: 76.0389 },
    { name: 'Latur', slug: 'latur', lat: 18.4088, lng: 76.5604 },
    { name: 'Amravati', slug: 'amravati', lat: 20.9374, lng: 77.7796 },
    { name: 'Akola', slug: 'akola', lat: 20.7002, lng: 77.0082 },
    { name: 'Washim', slug: 'washim', lat: 20.1110, lng: 77.1376 },
    { name: 'Buldhana', slug: 'buldhana', lat: 20.5295, lng: 76.1831 },
    { name: 'Yavatmal', slug: 'yavatmal', lat: 20.3903, lng: 78.1239 },
    { name: 'Wardha', slug: 'wardha', lat: 20.7453, lng: 78.6022 },
    { name: 'Nagpur', slug: 'nagpur', lat: 21.1458, lng: 79.0882 },
    { name: 'Bhandara', slug: 'bhandara', lat: 21.1703, lng: 79.6556 },
    { name: 'Gondia', slug: 'gondia', lat: 21.4602, lng: 80.1958 },
    { name: 'Chandrapur', slug: 'chandrapur', lat: 19.9615, lng: 79.2961 },
    { name: 'Gadchiroli', slug: 'gadchiroli', lat: 20.1824, lng: 80.0000 },
  ]

  const districts: Array<{ id: string; name: string; slug: string; stateId: string; latitude: number | null; longitude: number | null }> = []
  for (const d of districtsData) {
    const district = await prisma.district.upsert({
      where: { stateId_slug: { stateId: maharashtra.id, slug: d.slug } },
      update: {},
      create: { name: d.name, slug: d.slug, stateId: maharashtra.id, latitude: d.lat, longitude: d.lng, destinationCount: 0 },
    })
    districts.push(district)
  }
  console.log(`✅ Created ${districts.length} districts`)

  const getDistrict = (slug: string) => districts.find(d => d.slug === slug)!

  const citiesData = [
    { name: 'Mumbai', slug: 'mumbai', districtSlug: 'mumbai-city', lat: 18.9647, lng: 72.8258 },
    { name: 'Pune', slug: 'pune', districtSlug: 'pune', lat: 18.5204, lng: 73.8567 },
    { name: 'Nagpur', slug: 'nagpur', districtSlug: 'nagpur', lat: 21.1458, lng: 79.0882 },
    { name: 'Nashik', slug: 'nashik', districtSlug: 'nashik', lat: 19.9975, lng: 73.7898 },
    { name: 'Aurangabad', slug: 'aurangabad', districtSlug: 'aurangabad', lat: 19.8762, lng: 75.3433 },
    { name: 'Solapur', slug: 'solapur', districtSlug: 'solapur', lat: 17.6599, lng: 75.9064 },
    { name: 'Kolhapur', slug: 'kolhapur', districtSlug: 'kolhapur', lat: 16.7050, lng: 74.2433 },
    { name: 'Sangli', slug: 'sangli', districtSlug: 'sangli', lat: 16.8524, lng: 74.5815 },
    { name: 'Amravati', slug: 'amravati', districtSlug: 'amravati', lat: 20.9374, lng: 77.7796 },
    { name: 'Nanded', slug: 'nanded', districtSlug: 'nanded', lat: 19.1383, lng: 77.3210 },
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
    // MUMBAI - GATEWAY OF INDIA
    {
      name: 'Gateway of India',
      slug: 'gateway-of-india',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'colonial',
      stateId: maharashtra.id,
      districtId: getDistrict('mumbai-city').id,
      cityId: getCity('mumbai')?.id,
      address: 'Apollo Bandar, Colaba, Mumbai, Maharashtra 400001',
      latitude: 18.9220,
      longitude: 72.8347,
      shortDescription: 'Iconic 1924 arch monument overlooking Arabian Sea - Mumbai\'s most famous landmark and ferry point to Elephanta Caves.',
      fullDescription: `The Gateway of India is Mumbai's most iconic monument, a 26-meter high basalt arch built in Indo-Saracenic style to commemorate the landing of King George V and Queen Mary in 1911. Completed in 1924, this ceremonial gateway overlooks the Arabian Sea at Apollo Bunder in Colaba.

The Gateway was the ceremonial entrance for Viceroys and Governors arriving by sea. It became historically significant as the point from which the last British troops (First Battalion of Somerset Light Infantry) departed India in 1948, marking the end of British rule. Today, it's Mumbai's most visited landmark and the departure point for ferries to the UNESCO World Heritage Elephanta Caves.

The area around the Gateway buzzes with activity - photographers, balloon sellers, ferry touts, and tourists. The Taj Mahal Palace Hotel (1903) stands majestically opposite. The Mumbai Harbour and Navy ships provide a dramatic backdrop.`,
      history: `Built 1913-1924 to commemorate King George V & Queen Mary visit 1911. Designed by George Wittet. Last British troops departed 1948. Symbol of Mumbai and colonial history.`,
      significance: 'Mumbai\'s iconic landmark. Colonial history symbol. Elephanta Caves ferry point. Taj Hotel backdrop. Major tourist hub.',
      bestTimeToVisit: 'October to March; early morning for photography, evening for atmosphere',
      visitDuration: '1-2 hours',
      visitingHours: JSON.stringify({ mon: '24/7', tue: '24/7', wed: '24/7', thu: '24/7', fri: '24/7', sat: '24/7', sun: '24/7' }),
      entryFee: 'Free (Elephanta ferry ₹200+)',
      entryFeeVerified: true,
      howToReachRoad: 'South Mumbai, Colaba. Well connected by taxis, buses, local trains (Churchgate/CST).',
      nearestRailway: 'Churchgate (Western) / CST (Central) - 2 km',
      nearestAirport: 'Mumbai International Airport (25 km)',
      localTransport: 'Taxis, auto-rickshaws, buses, local trains. Ferry to Elephanta (1 hr).',
      facilities: ['parking', 'restroom', 'drinking_water', 'ferry_terminal', 'street_food', 'photography', 'horse_carriages'],
      accessibility: 'Good accessibility. Flat promenade. Ferry has steps. Taj Hotel accessible.',
      accommodation: 'Taj Mahal Palace (luxury), Colaba hotels, South Mumbai range. Book early.',
      foodOptions: 'Street food (bhelpuri, pav bhaji), Taj restaurants, Colaba cafes, Leopold Cafe.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Gateway of India arch', caption: 'Gateway overlooking Arabian Sea', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Early morning (6-8 AM) for best light, fewer crowds. 2. Ferry to Elephanta Caves (book return). 3. Walk to Taj Hotel for heritage tour. 4. Sunset at Marine Drive (2 km). 5. Avoid weekends/holidays for crowds.',
      safetyInfo: 'Safe. Crowded. Police presence. Watch belongings. Ferry safety followed.',
      officialWebsite: 'https://maharashtratourism.gov.in',
      sourceReferences: ['https://maharashtratourism.gov.in/', 'https://asi.nic.in/'],
      lastVerifiedDate: new Date('2024-01-15'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-01'),
    },
    // AJANTA CAVES
    {
      name: 'Ajanta Caves',
      slug: 'ajanta-caves',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'unesco',
      stateId: maharashtra.id,
      districtId: getDistrict('aurangabad').id,
      cityId: null,
      address: 'Ajanta Caves, Aurangabad District, Maharashtra 431117',
      latitude: 20.5519,
      longitude: 75.7033,
      shortDescription: 'UNESCO World Heritage - 30 rock-cut Buddhist caves (2nd cent. BCE-6th cent. CE) with exquisite paintings and sculptures.',
      fullDescription: `The Ajanta Caves are a UNESCO World Heritage Site featuring 30 rock-cut Buddhist cave monuments dating from the 2nd century BCE to 650 CE. Carved into a horseshoe-shaped cliff overlooking the Waghora River, these caves represent the finest surviving examples of ancient Indian art, particularly painting.

The caves include chaityas (prayer halls) and viharas (monasteries). The paintings, created using the tempera technique, depict Jataka tales (Buddha's previous lives), scenes from Buddha's life, and decorative motifs. The colors - made from natural minerals - have survived 1,500+ years. Cave 1, 2, 16, 17, 19, and 26 are particularly renowned for their artistry.

Rediscovered in 1819 by British officer John Smith, these caves were lost to the world for centuries, hidden by jungle. The site is a testament to the sophistication of ancient Indian art and the spread of Buddhism.`,
      history: `Phase 1: 2nd cent. BCE - 1st cent. CE (Hinayana). Phase 2: 5th-6th cent. CE (Mahayana, Vakataka patronage). Abandoned 7th cent. Rediscovered 1819 by John Smith. UNESCO 1983.`,
      significance: 'UNESCO World Heritage. Finest ancient Indian paintings. Buddhist art evolution. Jataka tales depicted. Vakataka dynasty patronage. 30 caves.',
      bestTimeToVisit: 'October to March; avoid summer (hot) and monsoon (slippery)',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:30', tue: 'closed', wed: '9:00-17:30', thu: '9:00-17:30', fri: '9:00-17:30', sat: '9:00-17:30', sun: '9:00-17:30' }),
      entryFee: '₹40 Indians, ₹600 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '100 km from Aurangabad via NH52 (2.5 hrs). 330 km from Mumbai. Regular MSRTC buses.',
      nearestRailway: 'Jalgaon (60 km) / Aurangabad (100 km)',
      nearestAirport: 'Aurangabad (100 km)',
      localTransport: 'MSRTC buses from Aurangabad/Jalgaon. Taxis from Aurangabad. Shuttle from parking.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'guide_available', 'cafeteria', 'shuttle_bus', 'souvenir_shop'],
      accessibility: 'Partially accessible. Caves at cliff level - steps. Walkways between caves. Some uneven terrain.',
      accommodation: 'MTDC Hotel at Ajanta. Aurangabad hotels (100 km) for more options.',
      foodOptions: 'Cafeteria at site. Aurangabad for naan qalia, tahri. Simple vegetarian meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Ajanta Caves Chaitya hall', caption: 'Cave 19 - Chaitya hall facade', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Closed Mondays. 2. Hire ASI guide (essential for paintings). 3. Flash photography prohibited. 3. Carry water, sunscreen. 4. Combine with Ellora (100 km). 5. Visit early (9 AM) for best light.',
      safetyInfo: 'Safe. ASI site. Steps to caves can be slippery. Monsoon - paths muddy. Emergency: Aurangabad hospital.',
      officialWebsite: 'https://asi.nic.in',
      sourceReferences: ['https://whc.unesco.org/en/list/242/', 'https://asi.nic.in/'],
      lastVerifiedDate: new Date('2024-01-14'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-10'),
    },
    // ELLORA CAVES
    {
      name: 'Ellora Caves',
      slug: 'ellora-caves',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'unesco',
      stateId: maharashtra.id,
      districtId: getDistrict('aurangabad').id,
      cityId: null,
      address: 'Ellora Caves, Aurangabad District, Maharashtra 431102',
      latitude: 20.0258,
      longitude: 75.1790,
      shortDescription: 'UNESCO World Heritage - 34 caves (6th-10th cent.) Hindu, Buddhist, Jain - including Kailasa Temple (world\'s largest monolithic excavation).',
      fullDescription: `The Ellora Caves are a UNESCO World Heritage Site featuring 34 rock-cut caves representing three religions - Hindu (17 caves), Buddhist (12 caves), and Jain (5 caves) - carved between the 6th and 10th centuries CE. This unique coexistence demonstrates the religious tolerance of ancient India.

The crown jewel is Cave 16, the Kailasa Temple - the world's largest monolithic rock excavation, carved top-down from a single rock. This massive temple dedicated to Lord Shiva measures 84m x 47m and stands 33m high, with intricate sculptures depicting scenes from Hindu epics. The effort required removing 200,000 tons of rock.

Other highlights include the Buddhist Cave 10 (Vishvakarma Cave - "Carpenter's Cave" with cathedral-like hall), the Jain Cave 32 (Indra Sabha with elaborate carvings), and the Hindu Cave 15 (Dashavatara). The site showcases the evolution of rock-cut architecture.`,
      history: `Built 6th-10th cent. CE. Rashtrakuta, Chalukya, Yadava patronage. Hindu (caves 13-29), Buddhist (1-12), Jain (30-34). Kailasa Temple by Krishna I (756-773 CE). UNESCO 1983.`,
      significance: 'UNESCO World Heritage. 34 caves, 3 religions. Kailasa Temple - largest monolithic excavation. Religious tolerance. Rock-cut architecture evolution.',
      bestTimeToVisit: 'October to March; avoid summer (very hot)',
      visitDuration: '4-5 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:30', tue: '9:00-17:30', wed: '9:00-17:30', thu: '9:00-17:30', fri: '9:00-17:30', sat: '9:00-17:30', sun: '9:00-17:30' }),
      entryFee: '₹40 Indians, ₹600 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '30 km from Aurangabad (45 min). 300 km from Mumbai. Regular MSRTC buses from Aurangabad.',
      nearestRailway: 'Aurangabad (30 km)',
      nearestAirport: 'Aurangabad (35 km)',
      localTransport: 'MSRTC buses, taxis, auto-rickshaws from Aurangabad. Shuttle from parking.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'guide_available', 'cafeteria', 'shuttle_bus', 'souvenir_shop'],
      accessibility: 'Partially accessible. Caves spread over 2km. Some caves have steps. Kailasa Temple has steps. Walkways paved.',
      accommodation: 'MTDC Hotel at Ellora. Aurangabad hotels (30 km) for more options.',
      foodOptions: 'Cafeteria at site. Aurangabad for naan qalia. Simple vegetarian meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Ellora Kailasa Temple', caption: 'Kailasa Temple - world\'s largest monolithic excavation', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Open all days. 2. Start early - 34 caves take 4-5 hrs. 3. Kailasa Temple (Cave 16) is highlight. 4. Hire ASI guide. 5. Carry water, sunscreen. 6. Combine with Ajanta (100 km). 6. Visit morning for light.',
      safetyInfo: 'Safe. ASI site. Spread over 2km - wear comfortable shoes. Emergency: Aurangabad hospital.',
      officialWebsite: 'https://asi.nic.in',
      sourceReferences: ['https://whc.unesco.org/en/list/243/', 'https://asi.nic.in/'],
      lastVerifiedDate: new Date('2024-01-13'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-15'),
    },
    // MAHABALESHWAR
    {
      name: 'Mahabaleshwar',
      slug: 'mahabaleshwar',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'hill_station',
      stateId: maharashtra.id,
      districtId: getDistrict('satara').id,
      cityId: null,
      address: 'Mahabaleshwar, Satara District, Maharashtra 412806',
      latitude: 17.9238,
      longitude: 73.6486,
      shortDescription: 'Queen of Satara hills - strawberry fields, 30+ viewpoints, Venna Lake, and Pratapgad Fort at 1,353m.',
      fullDescription: `Mahabaleshwar, the "Queen of Satara Hills," is a popular hill station in the Western Ghats at 1,353 meters. Once the summer capital of the Bombay Presidency, this hill station is famous for its strawberry farms (producing 85% of India's strawberries), 30+ scenic viewpoints, Venna Lake, and the ancient Mahabaleshwar Temple.

Key attractions include Arthur's Seat (queen of viewpoints), Wilson Point (sunrise), Kate's Point (Needle Hole), Elephant's Head Point, Venna Lake (boating), Lingmala Waterfall, and the historic Pratapgad Fort (24 km) where Shivaji Maharaj defeated Afzal Khan. The Mapro Gardens famous for fruit products and strawberry cream are a must-visit.

The hill station's pleasant climate, strawberry plantations, and colonial-era architecture make it a perfect weekend getaway from Mumbai (260 km) and Pune (120 km).`,
      history: `Discovered 1824 by British. Summer capital of Bombay Presidency. Mahabaleshwar Temple (16th cent.) - Shiva lingam. Strawberry cultivation introduced by British. "Queen of Satara Hills."`,
      significance: 'Queen of Satara Hills. Strawberry capital (85% of India). 30+ viewpoints. Pratapgad Fort history. Summer capital legacy. Weekend getaway from Mumbai/Pune.',
      bestTimeToVisit: 'October to June; avoid monsoon (heavy rain, landslides). Strawberry season: Nov-Mar.',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (individual attractions charge)',
      entryFeeVerified: true,
      howToReachRoad: '260 km from Mumbai via NH48 (5-6 hrs). 120 km from Pune. Ghat roads. Regular MSRTC buses.',
      nearestRailway: 'Satara (60 km) / Pune (120 km)',
      nearestAirport: 'Pune (120 km) / Mumbai (260 km)',
      localTransport: 'Taxis, auto-rickshaws, local buses. Private vehicle for viewpoints. Horse riding available.',
      facilities: ['parking', 'restroom', 'drinking_water', 'boating', 'viewpoints', 'strawberry_farms', 'horse_riding', 'viewpoints'],
      accessibility: 'Limited. Ghat roads. Viewpoints have steps. Lake area accessible. Temples have steps.',
      accommodation: 'MTDC Hotel, luxury resorts, budget hotels, homestays. Book early summer.',
      foodOptions: 'Strawberries with cream, mulberry jam, corn patties. Mapro Gardens products. Maharashtrian cuisine.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Mahabaleshwar valley view', caption: 'Valley view from Arthur\'s Seat', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit all 30+ viewpoints (taxi recommended). 2. Strawberry season Nov-Mar - buy fresh. 3. Pratapgad Fort (24 km) - Shivaji history. 3. Venna Lake boating. 4. Mapro Gardens for fruit products. 4. Carry woolens.',
      safetyInfo: 'Safe. Ghat roads careful. Monsoon - landslides, fog. Viewpoints have railings. Emergency: Satara hospital.',
      officialWebsite: 'https://mahabaleshwar.nic.in',
      sourceReferences: ['https://mahabaleshwar.nic.in/', 'https://maharashtratourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-12'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-01'),
    },
    // TADOBA NATIONAL PARK
    {
      name: 'Tadoba Andhari Tiger Reserve',
      slug: 'tadoba-andhari-tiger-reserve',
      category: DestinationCategory.FOREST_WILDLIFE,
      subCategory: 'tiger_reserve',
      stateId: maharashtra.id,
      districtId: getDistrict('chandrapur').id,
      cityId: null,
      address: 'Tadoba, Chandrapur District, Maharashtra 442401',
      latitude: 20.2600,
      longitude: 79.3500,
      shortDescription: 'Maharashtra\'s oldest & largest national park - 625 sq km of tiger, sloth bear, wild dog, and 280+ bird species with high tiger sighting probability.',
      fullDescription: `Tadoba Andhari Tiger Reserve (TATR), established in 1955 as a national park and declared a tiger reserve in 1993, is Maharashtra's oldest and largest national park. Spanning 625 sq km in the Chimur Hills, this reserve is part of the Central Indian tiger landscape and boasts one of India's highest tiger densities.

The park's diverse habitats - teak forests, bamboo thickets, grasslands, and water bodies - support rich biodiversity: 80+ tigers (high density), leopards, sloth bears, wild dogs (dholes), gaur, sambar, chital, and 280+ bird species including the crested serpent eagle and paradise flycatcher. The Tadoba Lake and Andhari River are lifelines.

Safari options include gypsy safaris (morning/evening), canter safaris, and walking trails in buffer zone. The park has core and buffer zones with multiple entry gates (Moharli, Kolara, Navegaon, Pangdi, Zari). The monsoon closure (Jul-Sep) allows ecosystem recovery.`,
      history: `Gond tribal hunting ground. National Park 1955. Tiger Reserve 1993 (Project Tiger). Expanded 1995. Critical tiger corridor. Highest tiger density in Maharashtra.`,
      significance: 'Maharashtra\'s oldest/largest park. High tiger density (80+). Tadoba Lake. Core tiger habitat. 20+ tigers/100 sq km. Accessible from Nagpur.',
      bestTimeToVisit: 'October to March (best sightings); Summer (Apr-Jun) for tigers at waterholes; Monsoon closed (Jul-Sep)',
      visitDuration: '3-4 days recommended',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹2,500 (gypsy safari per vehicle) / ₹1,500 (canter per person)',
      entryFeeVerified: true,
      howToReachRoad: '140 km from Nagpur via NH353 (3 hrs). 45 km from Chandrapur. Regular MSRTC buses from Chandrapur/Nagpur.',
      nearestRailway: 'Chandrapur (45 km) / Nagpur (140 km)',
      nearestAirport: 'Nagpur (140 km)',
      localTransport: 'Gypsy safari (book online). Canter safari. No private vehicles inside. Taxis from Chandrapur.',
      facilities: ['parking', 'restroom', 'drinking_water', 'safari_booking', 'interpretation_center', 'souvenir_shop', 'cafeteria', 'accommodation_booking'],
      accessibility: 'Safari vehicles accessible. Park terrain not accessible. Interpretation center accessible.',
      accommodation: 'MTDC cottages at Moharli/Kolara. Private lodges near gates. Nagpur hotels (140 km).',
      foodOptions: 'Forest canteen. Simple vegetarian. Nagpur for saoji cuisine. Chandrapur for more options.',
      images: [
        { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200', altText: 'Tadoba tiger in wild', caption: 'Tiger at Tadoba Lake', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Book safaris online (MahaEco) - morning/evening. 2. Summer (Apr-Jun) best for tiger sightings at waterholes. 3. Carry binoculars, camera. 4. Wear earth colors. 5. No plastic. 6. Book accommodation early.',
      safetyInfo: 'Safe on safari. Follow guide. No getting off vehicle. No feeding. Emergency: park office.',
      officialWebsite: 'https://tadoba.maharashtra.gov.in',
      sourceReferences: ['https://tadoba.maharashtra.gov.in/', 'https://maharashtratourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-11'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-20'),
    },
    // SHIRDI
    {
      name: 'Shirdi Sai Baba Temple',
      slug: 'shirdi-sai-baba-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'sai_baba',
      stateId: maharashtra.id,
      districtId: getDistrict('ahmednagar').id,
      cityId: null,
      address: 'Shirdi, Ahmednagar District, Maharashtra 423109',
      latitude: 19.7670,
      longitude: 74.4780,
      shortDescription: 'World-famous shrine of Sai Baba - millions of devotees visit annually, samadhi mandir, dwarkamai, and chavadi.',
      fullDescription: `The Shirdi Sai Baba Temple is one of the world's most visited pilgrimage sites, dedicated to Sai Baba of Shirdi (1838-1918), a revered spiritual master who transcended religious boundaries. The temple complex centers around the Samadhi Mandir (where Baba's mortal remains rest), Dwarkamai (the mosque where he lived), and Chavadi (where he slept alternate nights).

The temple receives 50,000-100,000 devotees daily, swelling to 500,000+ during festivals like Guru Purnima, Ram Navami, and Vijayadashami. The Sai Baba Sansthan Trust manages extensive facilities including free annadanam (feeding 50,000+ daily), accommodation, hospitals, and educational institutions.

The temple's universal message of "Sabka Malik Ek" (One God for all) attracts devotees across faiths. The Sai Baba museum displays his personal belongings. The evening aarti at Samadhi Mandir is a deeply moving experience.`,
      history: `Sai Baba arrived Shirdi ~1858. Lived in Dwarkamai. Mahasamadhi 1918. Samadhi Mandir built 1922. Sansthan Trust formed 1920s. Global pilgrimage site. Annual 2-3 crore visitors.`,
      significance: 'World\'s most visited shrine (2-3 crore/year). Sai Baba - universal saint. Samadhi Mandir. Dwarkamai, Chavadi. Free annadanam (50k+ daily). Interfaith harmony.',
      bestTimeToVisit: 'October to March; Guru Purnima, Ram Navami, Vijayadashami for festivals',
      visitDuration: '4-6 hours (including darshan queue)',
      visitingHours: JSON.stringify({ mon: '4:00-23:00', tue: '4:00-23:00', wed: '4:00-23:00', thu: '4:00-23:00', fri: '4:00-23:00', sat: '4:00-23:00', sun: '4:00-23:00' }),
      entryFee: 'Free (special darshan ₹200-1000)',
      entryFeeVerified: true,
      howToReachRoad: '250 km from Mumbai via NH160. 180 km from Pune. 80 km from Nashik. Excellent connectivity.',
      nearestRailway: 'Sainagar Shirdi (3 km) / Kopargaon (15 km)',
      nearestAirport: 'Shirdi Airport (14 km) / Nashik (80 km)',
      localTransport: 'Auto-rickshaws, taxis, temple buses. Walking distance between sites.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'annadanam', 'accommodation', 'hospital', 'museum', 'shoe_stand', 'wheelchair'],
      accessibility: 'Excellent accessibility. Ramps everywhere. Wheelchair assistance. Special darshan for elderly/disabled. Free meals.',
      accommodation: 'Sansthan bhakt niwas (free/paid), hotels, dharamshalas. Book online via Sansthan.',
      foodOptions: 'Free annadanam (50k+ daily). Prasadam. Vegetarian hotels. Sai prasad (peda).',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Shirdi Sai Baba Samadhi Mandir', caption: 'Samadhi Mandir at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Book darshan online (Sansthan portal). 2. Visit early morning (4-6 AM) for shorter queue. 3. Visit Dwarkamai, Chavadi, Lendi Baug. 4. Free meals - don\'t miss annadanam. 5. Carry water, sunscreen. 6. Respect dress code.',
      safetyInfo: 'Very safe. Heavy crowds managed well. Medical facilities. Free meals. Emergency: Sansthan hospital.',
      officialWebsite: 'https://www.sai.org.in',
      sourceReferences: ['https://www.sai.org.in/', 'https://maharashtratourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-10'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-25'),
    },
    // LONAVALA
    {
      name: 'Lonavala',
      slug: 'lonavala',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'hill_station',
      stateId: maharashtra.id,
      districtId: getDistrict('pune').id,
      cityId: null,
      address: 'Lonavala, Pune District, Maharashtra 410401',
      latitude: 18.7482,
      longitude: 73.4072,
      shortDescription: 'Popular monsoon hill station near Mumbai/Pune - Bhushi Dam, Tiger\'s Leap, Karla Caves, and chikki sweet.',
      fullDescription: `Lonavala, the "Jewel of Sahyadri," is a popular hill station in the Sahyadri ranges at 624 meters, just 83 km from Mumbai and 64 km from Pune. Famous for its dramatic monsoon transformation when the hills turn emerald green and numerous waterfalls cascade down the cliffs.

Key attractions include Bhushi Dam (overflowing in monsoon), Tiger's Leap (cliff with valley views), Karla Caves (ancient Buddhist rock-cut caves, 2nd century BCE), Lohagad Fort (trekking), and the famous Lonavala chikki (peanut-jaggery sweet). The Karla and Bhaja Caves nearby are ancient Buddhist rock-cut caves.

Lonavala's proximity to Mumbai/Pune makes it a favorite weekend getaway. The monsoon (June-September) transforms it into a lush paradise with misty hills, gushing waterfalls, and cool climate. The chikki (sweet) and fudge are famous souvenirs.`,
      history: `Discovered 1811 by British. Railway 1858 boosted tourism. "Jewel of Sahyadri." Karla/Bhaja Caves (2nd cent. BCE). Summer retreat for Mumbai/Pune. Chikki originated here.`,
      significance: 'Jewel of Sahyadri. Monsoon paradise. Karla/Bhaja Caves. Chikki origin. Weekend getaway Mumbai/Pune. Lohagad Fort trek.',
      bestTimeToVisit: 'Monsoon (Jun-Sep) for waterfalls; Oct-Mar for pleasant weather',
      visitDuration: '1-2 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (individual attractions charge)',
      entryFeeVerified: true,
      howToReachRoad: '83 km from Mumbai via Mumbai-Pune Expressway (1.5 hrs). 64 km from Pune. Excellent road/rail connectivity.',
      nearestRailway: 'Lonavala (on Mumbai-Pune line) - major stop',
      nearestAirport: 'Pune (64 km) / Mumbai (83 km)',
      localTransport: 'Auto-rickshaws, taxis, local trains. Private vehicle for viewpoints/forts.',
      facilities: ['parking', 'restroom', 'drinking_water', 'viewpoints', 'waterfalls', 'caves', 'forts', 'chikki_shops'],
      accessibility: 'Partially accessible. Viewpoints have steps. Dams have railings. Caves have steps.',
      accommodation: 'MTDC Hotel, resorts, budget hotels, homestays. Book early monsoon/weekends.',
      foodOptions: 'Chikki (peanut jaggery), fudge, vada pav, misal pav. Local Maharashtrian cuisine.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Lonavala monsoon hills', caption: 'Monsoon mist over Sahyadri hills', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Monsoon (Jul-Sep) for waterfalls. 2. Bhushi Dam overflow spectacular. 3. Karla/Bhaja Caves (11 km). 3. Lohagad Fort trek (moderate). 4. Buy authentic chikki (Maganal, National). 5. Avoid weekends - crowds. 6. Carry raincoat in monsoon.',
      safetyInfo: 'Safe. Ghat roads careful. Monsoon - landslides, slippery. Dam overflow - stay behind railings. Emergency: Pune hospital.',
      officialWebsite: 'https://lonavala.nic.in',
      sourceReferences: ['https://lonavala.nic.in/', 'https://maharashtratourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-09'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-25'),
    },
    // NASHIK
    {
      name: 'Trimbakeshwar Temple',
      slug: 'trimbakeshwar-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'jyotirlinga',
      stateId: maharashtra.id,
      districtId: getDistrict('nashik').id,
      cityId: null,
      address: 'Trimbakeshwar, Nashik District, Maharashtra 422212',
      latitude: 19.9334,
      longitude: 73.5325,
      shortDescription: 'Ancient Jyotirlinga temple - source of Godavari River, unique three-faced lingam (Brahma, Vishnu, Shiva), black stone architecture.',
      fullDescription: `The Trimbakeshwar Temple is one of the twelve Jyotirlingas and the source of the sacred Godavari River. Located at the foothills of Brahmagiri Mountain, this ancient temple is dedicated to Lord Shiva as Trimbakeshwar - the three-eyed lord.

The temple's unique feature is its three-faced lingam representing Brahma, Vishnu, and Shiva (the Hindu trinity) in a single form. The black stone temple with its distinctive Nagara architecture sits beside the Kushavarta Kund, the sacred pond from which the Godavari originates. The temple is also famous for the Narayan Nagbali and Kalsarpa Shanti rituals performed for ancestral peace.

The Brahmagiri Mountain behind the temple is the origin point of the Godavari River. The temple's architecture follows the Hemadpanthi style with black basalt stone. The annual Kumbh Mela (every 12 years) and annual Sinhastha Kumbh attract millions.`,
      history: `Ancient temple (pre-12th cent.). Current structure 18th cent. by Peshwa Balaji Baji Rao. Godavari origin. Kumbh Mela site. Hemadpanthi architecture. Continuous worship.`,
      significance: 'One of 12 Jyotirlingas. Godavari River source. Three-faced lingam (Trimurti). Kumbh Mela site. Narayan Nagbali rituals. Brahmagiri Mountain origin.',
      bestTimeToVisit: 'October to March; Kumbh Mela (every 12 yrs), Mahashivaratri, Shravan Maas for festivals',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '5:30-21:00', tue: '5:30-21:00', wed: '5:30-21:00', thu: '5:30-21:00', fri: '5:30-21:00', sat: '5:30-21:00', sun: '5:30-21:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '30 km from Nashik city. 180 km from Mumbai. 200 km from Pune. Good road connectivity.',
      nearestRailway: 'Nashik Road (30 km) / Igatpuri (50 km)',
      nearestAirport: 'Nashik (30 km) / Mumbai (180 km)',
      localTransport: 'Auto-rickshaws, taxis, buses from Nashik. Trek to Brahmagiri (moderate).',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'kund', 'guide_available', 'annadanam', 'shoe_stand'],
      accessibility: 'Partially accessible. Temple has steps. Kushavarta Kund accessible. Brahmagiri trek strenuous.',
      accommodation: 'MTDC Hotel, dharamshalas, hotels in Nashik (30 km). Book early during Kumbh.',
      foodOptions: 'Free annadanam. Nashik famous for misal pav, wine (vineyards nearby). Vegetarian meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Trimbakeshwar Temple spire', caption: 'Three-faced Jyotirlinga temple', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit early morning for peaceful darshan. 2. Brahmagiri trek (moderate) for Godavari origin. 3. Kushavarta Kund ritual bath. 4. Combine with Nashik vineyards (Sula, York). 4. Nashik Kumbh Mela every 12 years. 5. Respect dress code.',
      safetyInfo: 'Safe. Temple well-managed. Crowded during festivals. Emergency: Nashik hospital.',
      officialWebsite: 'https://trimbakeshwar.nic.in',
      sourceReferences: ['https://trimbakeshwar.nic.in/', 'https://maharashtratourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-08'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-30'),
    },
    // AURANGABAD BIBI KA MAQBARA
    {
      name: 'Bibi Ka Maqbara',
      slug: 'bibi-ka-maqbara',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'mughal',
      stateId: maharashtra.id,
      districtId: getDistrict('aurangabad').id,
      cityId: getCity('aurangabad')?.id,
      address: 'Bibi Ka Maqbara, Aurangabad, Maharashtra 431001',
      latitude: 19.8994,
      longitude: 75.3228,
      shortDescription: 'Taj of the Deccan - 17th century Mughal mausoleum built by Aurangzeb\'s son for his mother, striking resemblance to Taj Mahal.',
      fullDescription: `The Bibi Ka Maqbara, often called the "Taj of the Deccan," is a stunning 17th-century Mughal mausoleum commissioned by Prince Azam Shah (son of Emperor Aurangzeb) in memory of his mother, Dilras Banu Begum. Built between 1651-1661 CE, this marble monument bears a striking resemblance to the Taj Mahal, though on a smaller scale.

The monument features a central dome, four minarets, intricate marble inlay work, and a charbagh (Mughal garden) layout. The main chamber houses the tomb of Dilras Banu Begum. The structure uses marble from Jaipur and exhibits exquisite pietra dura (stone inlay) work.

While smaller than the Taj Mahal (height 54m vs 73m), Bibi Ka Maqbara is an architectural marvel in its own right. The surrounding gardens, water channels, and pavilions create a serene atmosphere. The Archaeological Museum nearby displays Mughal artifacts.`,
      history: `Built 1651-1661 by Prince Azam Shah for mother Dilras Banu Begum. Architect Ata-ullah (son of Taj Mahal architect). "Taj of the Deccan." Aurangzeb initially opposed but later approved. ASI protected.`,
      significance: 'Taj of the Deccan. Mughal architecture in Deccan. Marble inlay work. Mughal garden. Aurangzeb era monument. Lesser-known Taj counterpart.',
      bestTimeToVisit: 'October to March; early morning for photography',
      visitDuration: '1-2 hours',
      visitingHours: JSON.stringify({ mon: '8:00-20:00', tue: '8:00-20:00', wed: '8:00-20:00', thu: '8:00-20:00', fri: '8:00-20:00', sat: '8:00-20:00', sun: '8:00-20:00' }),
      entryFee: '₹25 Indians, ₹300 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '5 km from Aurangabad city center. On Aurangabad-Daulatabad road. Auto-rickshaws, taxis.',
      nearestRailway: 'Aurangabad (5 km)',
      nearestAirport: 'Aurangabad (15 km)',
      localTransport: 'Auto-rickshaws, taxis, city buses. Walking distance from city.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'guide_available', 'garden', 'cafeteria'],
      accessibility: 'Good accessibility. Ramps available. Garden paths paved. Main chamber has steps.',
      accommodation: 'Hotels in Aurangabad. MTDC Hotel. Budget options.',
      foodOptions: 'Naan qalia, tahri (Aurangabad specialties). Mughlai cuisine. Simple meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Bibi Ka Maqbara dome', caption: 'Taj of the Deccan at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit early morning for best light. 2. Compare with Taj Mahal photos. 3. Visit Archaeological Museum. 4. Combine with Ellora/Ajanta (same base). 4. Daulatabad Fort (15 km) nearby. 5. Photography allowed.',
      safetyInfo: 'Safe. ASI site. Well-maintained. Crowded weekends. Emergency: Aurangabad hospital.',
      officialWebsite: 'https://asi.nic.in',
      sourceReferences: ['https://asi.nic.in/', 'https://maharashtratourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-07'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-05'),
    },
    // RAIGAD FORT
    {
      name: 'Raigad Fort',
      slug: 'raigad-fort',
      category: DestinationCategory.FORT,
      subCategory: 'maratha',
      stateId: maharashtra.id,
      districtId: getDistrict('raigad').id,
      cityId: null,
      address: 'Raigad Fort, Raigad District, Maharashtra 402305',
      latitude: 18.2333,
      longitude: 73.4333,
      shortDescription: 'Capital of Shivaji Maharaj\'s Maratha Empire - "Gibraltar of the East" with ropeway, samadhi, and panoramic Sahyadri views.',
      fullDescription: `Raigad Fort, the "Gibraltar of the East," was the capital of Chhatrapati Shivaji Maharaj's Maratha Empire and the site of his coronation in 1674. Perched at 820 meters on a wedge-shaped hill in the Sahyadri range, this formidable fort was considered impregnable.

The fort's key structures include the Maha Darwaja (main gate), Nagarkhana Darwaja, the Queen's Palace (Rani Vasa), the King's Durbar (Raj Bhavan), the Royal Bath (Raj Snanagar), and the Takmak Tok (execution cliff). The most sacred site is Shivaji Maharaj's Samadhi (memorial) and the Jagdishwar Temple where he worshipped daily.

The fort is accessible via a 1,737-step climb or a modern ropeway (4 minutes). The panoramic views of the Sahyadri range, the Gangasagar Lake, and the surrounding valleys are breathtaking. The annual Shivaji Jayanti (Feb 19) sees grand celebrations.`,
      history: `Seized by Shivaji 1656 (Rairi Fort). Renamed Raigad. Coronation 1674. Capital of Maratha Empire. Shivaji's samadhi 1680. British captured 1818. Symbol of Maratha pride.`,
      significance: 'Maratha Empire capital. Shivaji Maharaj coronation & samadhi. "Gibraltar of East." Ropeway access. Maratha pride symbol. Sahyadri views.',
      bestTimeToVisit: 'October to March; Shivaji Jayanti (Feb 19) for celebrations',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '8:00-18:00', tue: '8:00-18:00', wed: '8:00-18:00', thu: '8:00-18:00', fri: '8:00-18:00', sat: '8:00-18:00', sun: '8:00-18:00' }),
      entryFee: '₹50 (ropeway ₹300 return)',
      entryFeeVerified: true,
      howToReachRoad: '170 km from Mumbai via NH66. 130 km from Pune. Ropeway from base village Pachad. 1737 steps alternative.',
      nearestRailway: 'Veer (40 km) / Mangaon (50 km) - Konkan Railway',
      nearestAirport: 'Mumbai (170 km) / Pune (130 km)',
      localTransport: 'Ropeway (4 min). 1737 steps climb. Shared jeeps from Pachad. Private vehicle to base.',
      facilities: ['parking', 'restroom', 'drinking_water', 'ropeway', 'samadhi', 'temple', 'viewpoints', 'cafeteria'],
      accessibility: 'Ropeway accessible. Steps strenuous. Fort terrain uneven. Samadhi area accessible via ropeway.',
      accommodation: 'MTDC Hotel at base. Budget lodges in Mahad. Pune/Mumbai for more options.',
      foodOptions: 'Maharashtrian cuisine (thali, vada pav). Simple meals at base. Carry water.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Raigad Fort main gate', caption: 'Maha Darwaja - main entrance', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Take ropeway (4 min) - save energy for fort exploration. 2. Visit Samadhi & Jagdishwar Temple. 3. Takmak Tok for valley views. 4. Coronation site (Raj Bhavan). 4. Carry water, sunscreen. 5. Shivaji Jayanti (Feb 19) grand.',
      safetyInfo: 'Safe. Ropeway safe. Steps strenuous - pace yourself. Monsoon - slippery, fog. Emergency: Mahad hospital.',
      officialWebsite: 'https://raigadfort.maharashtra.gov.in',
      sourceReferences: ['https://raigadfort.maharashtra.gov.in/', 'https://maharashtratourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-06'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-08-10'),
    },
    // KOLHAPUR MAHALAXMI TEMPLE
    {
      name: 'Mahalaxmi Temple Kolhapur',
      slug: 'mahalaxmi-temple-kolhapur',
      category: DestinationCategory.TEMPLE,
      subCategory: 'shakti_peetha',
      stateId: maharashtra.id,
      districtId: getDistrict('kolhapur').id,
      cityId: getCity('kolhapur')?.id,
      address: 'Mahalaxmi Temple, Kolhapur, Maharashtra 416012',
      latitude: 16.7018,
      longitude: 74.2350,
      shortDescription: 'Ancient Shakti Peetha - Goddess Mahalaxmi (Ambabai) temple with 1,300+ year history, Kirnotsav festival, and Kolhapuri chappal.',
      fullDescription: `The Mahalaxmi Temple in Kolhapur is one of the 51 Shakti Peethas and one of the six abodes of Shakti in Maharashtra. Dedicated to Goddess Mahalaxmi (Ambabai), this ancient temple has a history spanning over 1,300 years, with the current structure dating to the 7th-9th centuries (Chalukya period) and later expansions by Shilahara, Yadava, and Maratha rulers.

The temple's unique feature is the Kirnotsav festival (January/February) when the sun's rays fall directly on the deity's idol at sunrise for three days - a celestial alignment phenomenon. The black stone idol of Goddess Mahalaxmi is adorned with gold jewelry. The temple complex includes the main shrine, the Garuda Mandap, and several sub-shrines.

Kolhapur is also famous for its Kolhapuri chappal (handcrafted leather sandals), Kolhapuri misal (spicy curry), and wrestling tradition (kushti). The annual Rathotsav (chariot festival) and Navratri celebrations are grand.`,
      history: `Chalukya period (7th-9th cent.). Shilahara, Yadava expansions. Shivaji Maharaj, Shahu Maharaj patrons. 1300+ years continuous worship. Shakti Peetha (Sati's eyes fell here).`,
      significance: 'One of 51 Shakti Peethas. 1300+ years history. Kirnotsav (sun rays on idol). Kolhapuri chappal/misal. Maratha royal patronage. Six Shakti abodes in Maharashtra.',
      bestTimeToVisit: 'October to March; Kirnotsav (Jan/Feb), Navratri for festivals',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '4:30-22:30', tue: '4:30-22:30', wed: '4:30-22:30', thu: '4:30-22:30', fri: '4:30-22:30', sat: '4:30-22:30', sun: '4:30-22:30' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '380 km from Mumbai via NH48. 230 km from Pune. Good rail/road connectivity.',
      nearestRailway: 'Kolhapur (3 km) - terminus',
      nearestAirport: 'Kolhapur (10 km) / Pune (230 km)',
      localTransport: 'Auto-rickshaws, taxis, city buses. Walking distance in old city.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'annadanam', 'museum', 'guide_available', 'shoe_stand', 'wheelchair'],
      accessibility: 'Good accessibility. Ramps at entrances. Main sanctum accessible. Wheelchair assistance available.',
      accommodation: 'MTDC Hotel, hotels, dharamshalas. Book early during festivals.',
      foodOptions: 'Free annadanam. Kolhapuri misal, tambda/pandhra rassa. Kolhapuri jaggery. Vegetarian thali.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Kolhapur Mahalaxmi Temple gopuram', caption: 'Ancient Shakti Peetha temple', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Kirnotsav (Jan/Feb) - sun rays on idol. 2. Buy Kolhapuri chappal (genuine leather). 3. Try Kolhapuri misal. 3. Visit New Palace Museum. 4. Rankala Lake evening. 5. Respect dress code.',
      safetyInfo: 'Very safe. Temple well-managed. Crowded during festivals. Emergency: Kolhapur hospital.',
      officialWebsite: 'https://mahalaxmikolhapur.org',
      sourceReferences: ['https://mahalaxmikolhapur.org/', 'https://maharashtratourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-05'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-08-15'),
    },
    // PRATAPGAD FORT
    {
      name: 'Pratapgad Fort',
      slug: 'pratapgad-fort',
      category: DestinationCategory.FORT,
      subCategory: 'maratha',
      stateId: maharashtra.id,
      districtId: getDistrict('satara').id,
      cityId: null,
      address: 'Pratapgad Fort, Satara District, Maharashtra 412803',
      latitude: 17.9333,
      longitude: 73.5833,
      shortDescription: 'Site of Shivaji Maharaj\'s legendary encounter with Afzal Khan - strategic hill fort with double fortification, temple, and panoramic views.',
      fullDescription: `Pratapgad Fort, located 24 km from Mahabaleshwar, is the historic site where Chhatrapati Shivaji Maharaj defeated the formidable Afzal Khan in 1659 - a turning point in Maratha history. This strategically built hill fort at 1,080 meters features double fortification (upper and lower fort) with ingenious defensive architecture.

The upper fort houses the Mahadev Temple, the Afzal Khan's tomb, and the Bhavani Temple where Shivaji sought blessings before battle. The lower fort has the watchtowers, granaries, and water tanks. The fort's design includes secret escape routes and a cleverly designed entrance that forced enemies into a vulnerable position.

The fort offers stunning views of the Konkan coast, the Western Ghats, and on clear days, the Arabian Sea. The annual Pratapgad Festival (November) celebrates the historic victory. The fort is a living testament to Shivaji's military genius and guerrilla warfare tactics.`,
      history: `Built 1656 by Shivaji Maharaj (Moropant Pingle architect). Afzal Khan encounter 1659. Turning point for Marathas. Later Maratha capital. British captured 1818. Symbol of Maratha valor.`,
      significance: 'Shivaji vs Afzal Khan (1659). Double fortification. Bhavani Temple. Turning point Maratha history. 24 km from Mahabaleshwar. Strategic brilliance.',
      bestTimeToVisit: 'October to March; combine with Mahabaleshwar',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '8:00-18:00', tue: '8:00-18:00', wed: '8:00-18:00', thu: '8:00-18:00', fri: '8:00-18:00', sat: '8:00-18:00', sun: '8:00-18:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '24 km from Mahabaleshwar via Mahabaleshwar-Pratapgad road. 140 km from Pune. Shared jeeps from Mahabaleshwar.',
      nearestRailway: 'Satara (60 km) / Pune (120 km)',
      nearestAirport: 'Pune (120 km) / Mumbai (260 km)',
      localTransport: 'Shared jeeps from Mahabaleshwar. Private vehicle recommended. Trek from base (moderate).',
      facilities: ['parking', 'restroom', 'drinking_water', 'temple', 'tomb', 'viewpoints', 'guide_available', 'cafeteria'],
      accessibility: 'Limited. Hill fort - steps, uneven terrain. Temple area accessible. Viewpoints have railings.',
      accommodation: 'Hotels in Mahabaleshwar (24 km). MTDC at Mahabaleshwar. Budget options.',
      foodOptions: 'Simple meals at base. Mahabaleshwar for strawberries, Mapro products. Maharashtrian thali.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Pratapgad Fort entrance', caption: 'Main gate where Afzal Khan met Shivaji', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Combine with Mahabaleshwar (24 km). 2. Visit Afzal Khan tomb & Bhavani Temple. 3. Views of Konkan coast. 4. Wear trekking shoes. 5. Carry water. 6. Pratapgad Festival (Nov) for history.',
      safetyInfo: 'Safe. Fort well-maintained. Steps uneven. Monsoon - slippery. Emergency: Satara/Mahabaleshwar hospital.',
      officialWebsite: 'https://pratapgad.maharashtra.gov.in',
      sourceReferences: ['https://pratapgad.maharashtra.gov.in/', 'https://maharashtratourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-04'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-20'),
    },
    // ALAKNANDA / LONAR CRATER
    {
      name: 'Lonar Crater Lake',
      slug: 'lonar-crater-lake',
      category: DestinationCategory.LAKE,
      subCategory: 'crater_lake',
      stateId: maharashtra.id,
      districtId: getDistrict('buldhana').id,
      cityId: null,
      address: 'Lonar, Buldhana District, Maharashtra 443302',
      latitude: 19.9764,
      longitude: 76.5167,
      shortDescription: 'World\'s third-largest meteorite impact crater lake - 1.8 km diameter, 50,000 years old, alkaline-saline water with unique ecosystem.',
      fullDescription: `Lonar Crater Lake is a geological marvel - the world's third-largest natural meteorite impact crater lake, formed 50,000 years ago when a meteorite struck the basaltic Deccan Plateau. The nearly circular lake spans 1.8 km diameter with a depth of 150 meters, creating a unique alkaline-saline ecosystem.

The crater lake's water is both saline and alkaline (pH 10.5), supporting unique microorganisms and blue-green algae. The surrounding rim has several ancient temples dating to the 12th-13th centuries (Yadava period), including the Daitya Sudan Temple (Vishnu) with exquisite Hemadpanthi architecture. The lake is a National Geo-heritage Monument.

The area is a biodiversity hotspot with migratory birds, monitor lizards, and unique plant species adapted to the harsh chemistry. The lake's color changes from green to pink depending on algae blooms. Scientific studies by NASA, GSI, and other institutions make it a research hotspot.`,
      history: `Meteorite impact ~50,000 years ago. Identified 1823 by British officer J.E. Alexander. Temples 12th-13th cent. (Yadava). Geo-heritage Monument 1979. NASA/GSI research site.`,
      significance: 'World\'s 3rd largest meteorite crater lake. 50,000 years old. Alkaline-saline water. Unique ecosystem. Geo-heritage Monument. Temples on rim. Scientific research site.',
      bestTimeToVisit: 'October to March; avoid summer (very hot)',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '160 km from Aurangabad. 350 km from Mumbai. 100 km from Buldhana. Regular MSRTC buses.',
      nearestRailway: 'Jalna (90 km) / Malkapur (100 km)',
      nearestAirport: 'Aurangabad (160 km)',
      localTransport: 'Auto-rickshaws, taxis from Lonar town. Walking around rim (3 km).',
      facilities: ['parking', 'restroom', 'drinking_water', 'temples', 'viewpoints', 'guide_available', 'cafeteria', 'interpretation_center'],
      accessibility: 'Partially accessible. Rim walk 3 km. Temples have steps. Lake shore uneven.',
      accommodation: 'MTDC Hotel at Lonar. Budget lodges in Lonar town. Aurangabad hotels (160 km).',
      foodOptions: 'Simple vegetarian meals. Vidarbha cuisine (varhadi). Lonar famous for chana jor garam.',
      images: [
        { url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200', altText: 'Lonar Crater Lake aerial', caption: 'Meteorite impact crater lake', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Walk the 3 km rim trail for views. 2. Visit Daitya Sudan Temple (Hemadpanthi). 3. Birdwatching - migratory birds winter. 4. Lake color changes (green/pink). 4. Combine with Ajanta (100 km). 5. Carry water, sunscreen.',
      safetyInfo: 'Safe. Rim has railings at viewpoints. Alkaline water - no swimming. Temples well-maintained. Emergency: Buldhana hospital.',
      officialWebsite: 'https://lonar.maharashtra.gov.in',
      sourceReferences: ['https://lonar.maharashtra.gov.in/', 'https://maharashtratourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-03'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-25'),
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
  const stateCount = await prisma.destination.count({ where: { stateId: maharashtra.id, isPublished: true } })
  await prisma.state.update({ where: { id: maharashtra.id }, data: { destinationCount: stateCount } })

  console.log('🎉 Maharashtra seeding complete!')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })