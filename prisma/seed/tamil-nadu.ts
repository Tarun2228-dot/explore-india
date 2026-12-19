import { PrismaClient, DestinationCategory, VerificationStatus, StateType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Tamil Nadu data...')
  
  const india = await prisma.country.findUnique({ where: { code: 'IN' } })
  if (!india) throw new Error('India not found')

  const tamilNadu = await prisma.state.upsert({
    where: { slug: 'tamil-nadu' },
    update: {},
    create: {
      name: 'Tamil Nadu',
      slug: 'tamil-nadu',
      code: 'TN',
      type: StateType.STATE,
      countryId: india.id,
      description: 'Tamil Nadu, the land of temples, is a treasure trove of Dravidian architecture, classical arts, and pristine beaches. From the UNESCO World Heritage Great Living Chola Temples to the French colonial charm of Puducherry, from the hill stations of Nilgiris to the pilgrimage hubs of Rameswaram and Madurai, the state epitomizes South Indian culture.',
      shortIntro: 'Land of temples, classical arts, beaches & hill stations - cultural heart of South India.',
      heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200',
      destinationCount: 0,
      isLaunched: true,
      sortOrder: 4,
    },
  })

  const districtsData = [
    { name: 'Chennai', slug: 'chennai', lat: 13.0827, lng: 80.2707 },
    { name: 'Coimbatore', slug: 'coimbatore', lat: 11.0168, lng: 76.9558 },
    { name: 'Cuddalore', slug: 'cuddalore', lat: 11.7463, lng: 79.7714 },
    { name: 'Dharmapuri', slug: 'dharmapuri', lat: 12.1272, lng: 78.1650 },
    { name: 'Dindigul', slug: 'dindigul', lat: 10.3673, lng: 77.9803 },
    { name: 'Erode', slug: 'erode', lat: 11.3410, lng: 77.7172 },
    { name: 'Kanchipuram', slug: 'kanchipuram', lat: 12.8342, lng: 79.7036 },
    { name: 'Kanyakumari', slug: 'kanyakumari', lat: 8.0883, lng: 77.5385 },
    { name: 'Karur', slug: 'karur', lat: 10.9601, lng: 78.0766 },
    { name: 'Krishnagiri', slug: 'krishnagiri', lat: 12.5377, lng: 78.2148 },
    { name: 'Madurai', slug: 'madurai', lat: 9.9252, lng: 78.1198 },
    { name: 'Nagapattinam', slug: 'nagapattinam', lat: 10.7670, lng: 79.8427 },
    { name: 'Namakkal', slug: 'namakkal', lat: 11.2213, lng: 78.1685 },
    { name: 'Nilgiris', slug: 'nilgiris', lat: 11.4064, lng: 76.7327 },
    { name: 'Perambalur', slug: 'perambalur', lat: 11.2361, lng: 78.8759 },
    { name: 'Pudukkottai', slug: 'pudukkottai', lat: 10.3813, lng: 78.8204 },
    { name: 'Ramanathapuram', slug: 'ramanathapuram', lat: 9.3666, lng: 78.8346 },
    { name: 'Salem', slug: 'salem', lat: 11.6643, lng: 78.1460 },
    { name: 'Sivaganga', slug: 'sivaganga', lat: 9.8436, lng: 78.4856 },
    { name: 'Tenkasi', slug: 'tenkasi', lat: 8.9599, lng: 77.3135 },
    { name: 'Thanjavur', slug: 'thanjavur', lat: 10.7870, lng: 79.1378 },
    { name: 'Theni', slug: 'theni', lat: 10.0087, lng: 77.4823 },
    { name: 'Thoothukudi', slug: 'thoothukudi', lat: 8.7642, lng: 78.1348 },
    { name: 'Tiruchirappalli', slug: 'tiruchirappalli', lat: 10.7905, lng: 78.7047 },
    { name: 'Tirunelveli', slug: 'tirunelveli', lat: 8.7139, lng: 77.7567 },
    { name: 'Tirupathur', slug: 'tirupathur', lat: 12.4975, lng: 78.5683 },
    { name: 'Tiruppur', slug: 'tiruppur', lat: 11.1085, lng: 77.3411 },
    { name: 'Tiruvallur', slug: 'tiruvallur', lat: 13.1437, lng: 79.9089 },
    { name: 'Tiruvannamalai', slug: 'tiruvannamalai', lat: 12.2260, lng: 79.0746 },
    { name: 'Tiruvarur', slug: 'tiruvarur', lat: 10.7720, lng: 79.6348 },
    { name: 'Vellore', slug: 'vellore', lat: 12.9165, lng: 79.1325 },
    { name: 'Viluppuram', slug: 'viluppuram', lat: 11.9398, lng: 79.4861 },
    { name: 'Virudhunagar', slug: 'virudhunagar', lat: 9.5854, lng: 77.9581 },
  ]

  const districts: Array<{ id: string; name: string; slug: string; stateId: string; latitude: number | null; longitude: number | null }> = []
  for (const d of districtsData) {
    const district = await prisma.district.upsert({
      where: { stateId_slug: { stateId: tamilNadu.id, slug: d.slug } },
      update: {},
      create: { name: d.name, slug: d.slug, stateId: tamilNadu.id, latitude: d.lat, longitude: d.lng, destinationCount: 0 },
    })
    districts.push(district)
  }
  console.log(`✅ Created ${districts.length} districts`)

  const getDistrict = (slug: string) => districts.find(d => d.slug === slug)!

  const citiesData = [
    { name: 'Chennai', slug: 'chennai', districtSlug: 'chennai', lat: 13.0827, lng: 80.2707 },
    { name: 'Coimbatore', slug: 'coimbatore', districtSlug: 'coimbatore', lat: 11.0168, lng: 76.9558 },
    { name: 'Madurai', slug: 'madurai', districtSlug: 'madurai', lat: 9.9252, lng: 78.1198 },
    { name: 'Tiruchirappalli', slug: 'tiruchirappalli', districtSlug: 'tiruchirappalli', lat: 10.7905, lng: 78.7047 },
    { name: 'Salem', slug: 'salem', districtSlug: 'salem', lat: 11.6643, lng: 78.1460 },
    { name: 'Tirunelveli', slug: 'tirunelveli', districtSlug: 'tirunelveli', lat: 8.7139, lng: 77.7567 },
    { name: 'Tiruppur', slug: 'tiruppur', districtSlug: 'tiruppur', lat: 11.1085, lng: 77.3411 },
    { name: 'Vellore', slug: 'vellore', districtSlug: 'vellore', lat: 12.9165, lng: 79.1325 },
    { name: 'Thoothukudi', slug: 'thoothukudi', districtSlug: 'thoothukudi', lat: 8.7642, lng: 78.1348 },
    { name: 'Thanjavur', slug: 'thanjavur', districtSlug: 'thanjavur', lat: 10.7870, lng: 79.1378 },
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
    // MEENAKSHI TEMPLE MADURAI
    {
      name: 'Meenakshi Amman Temple',
      slug: 'meenakshi-amman-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'shakti_peetha',
      stateId: tamilNadu.id,
      districtId: getDistrict('madurai').id,
      cityId: getCity('madurai')?.id,
      address: 'Meenakshi Temple, Madurai, Tamil Nadu 625001',
      latitude: 9.9195,
      longitude: 78.1193,
      shortDescription: 'Iconic 14-gopuram Dravidian temple dedicated to Goddess Meenakshi - masterpiece of Pandyan architecture.',
      fullDescription: `The Meenakshi Amman Temple in Madurai is one of India's most spectacular and ancient temples, dedicated to Goddess Meenakshi (Parvati) and her consort Lord Sundareswarar (Shiva). This 14-acre temple complex is a masterpiece of Dravidian architecture with 14 towering gopurams (gateway towers), the tallest reaching 170 feet, covered in thousands of colorful sculptures.

The temple's history spans over 2,500 years, with the current structure largely built by the Pandyan kings (12th-13th centuries) and expanded by the Nayak rulers (16th-17th centuries). The Hall of Thousand Pillars (Ayiram Kaal Mandapam) features 985 intricately carved pillars, each a unique sculpture. The temple tank (Potramarai Kulam) and the Golden Lotus Pond add to the spiritual ambiance.

The annual Chithirai Festival (April-May) celebrating the divine marriage of Meenakshi and Sundareswarar attracts over a million devotees. The temple is also a major center for classical arts - Bharatanatyam, Carnatic music, and Tamil literature.`,
      history: `Ancient temple (pre-6th century CE). Expanded by Pandyas (12th-13th cent.). Major reconstruction by Nayaks (16th-17th cent.). Tirumalai Nayak built current gopurams. Survived invasions. Continuous worship for 2500+ years.`,
      significance: 'One of 51 Shakti Peethas. Pandyan architecture masterpiece. 14 gopurams. 33,000+ sculptures. Cultural capital of Tamil Nadu. Continuous worship 2500+ years.',
      bestTimeToVisit: 'October to March; Chithirai Festival (April) for grand celebrations',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '5:00-21:30', tue: '5:00-21:30', wed: '5:00-21:30', thu: '5:00-21:30', fri: '5:00-21:30', sat: '5:00-21:30', sun: '5:00-21:30' }),
      entryFee: 'Free (special darshan ₹50-100)',
      entryFeeVerified: true,
      howToReachRoad: '460 km from Chennai via NH44. 430 km from Bengaluru. Excellent bus/train connectivity.',
      nearestRailway: 'Madurai Junction (2 km) - major station',
      nearestAirport: 'Madurai Airport (12 km)',
      localTransport: 'Auto-rickshaws, cycle-rickshaws, city buses, taxis.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'annadanam', 'museum', 'guide_available', 'shoe_stand'],
      accessibility: 'Good accessibility. Ramps at main entrances. Wheelchair accessible in outer areas. Inner sanctum has steps.',
      accommodation: 'TTDC Hotel, luxury hotels, budget lodges. Book early during festivals.',
      foodOptions: 'Free annadanam. Madurai famous for jigarthanda, paruthi paal, kari dosai. Traditional Tamil meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Meenakshi Temple gopuram', caption: 'Towering gopurams at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit early morning (5-7 AM) for peaceful darshan. 2. Hire guide for architecture/history. 3. Evening aarti spectacular. 4. Try jigarthanda, kari dosai. 5. Combine with Thirumalai Nayakkar Palace, Gandhi Museum. 6. Respect dress code.',
      safetyInfo: 'Very safe. Heavy crowds during festivals. Well-managed. Medical facilities nearby.',
      officialWebsite: 'https://meenakshitemple.tn.gov.in',
      sourceReferences: ['https://meenakshitemple.tn.gov.in/', 'https://www.tamilnadutourism.tn.gov.in/'],
      lastVerifiedDate: new Date('2024-01-15'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-01'),
    },
    // BRIHADEESWARAR TEMPLE THANJAVUR
    {
      name: 'Brihadeeswarar Temple',
      slug: 'brihadeeswarar-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'unesco',
      stateId: tamilNadu.id,
      districtId: getDistrict('thanjavur').id,
      cityId: getCity('thanjavur')?.id,
      address: 'Brihadeeswarar Temple, Thanjavur, Tamil Nadu 613007',
      latitude: 10.7828,
      longitude: 79.1316,
      shortDescription: 'UNESCO World Heritage - 11th century Chola masterpiece with 216-ft vimana, massive Nandi, and shadowless tower.',
      fullDescription: `The Brihadeeswarar Temple (Peruvudaiyar Kovil) in Thanjavur is the crowning glory of Chola architecture and a UNESCO World Heritage Site (Great Living Chola Temples). Built by Emperor Raja Raja Chola I in 1010 CE, this temple dedicated to Lord Shiva represents the pinnacle of Dravidian architecture.

The temple's most remarkable feature is its 216-foot (66m) tall vimana (tower) - one of the tallest in the world - crowned by a single 80-ton granite block. The tower casts no shadow at noon, an architectural marvel. The massive monolithic Nandi (16ft long, 13ft high) is one of India's largest. The temple walls are adorned with exquisite Chola bronzes and frescoes.

The temple complex includes the main shrine, Nandi mandapam, pillared halls, and sub-shrines. The 108 dance karanas (poses) carved on the upper walls are a treasure trove for Bharatanatyam. The annual Mahashivaratri and the Raja Raja Chola birth anniversary are celebrated grandly.`,
      history: `Built 1003-1010 CE by Raja Raja Chola I. Completed in 7 years. Tallest vimana of its time. Survived invasions, earthquakes. Continuous worship 1000+ years. UNESCO 1987 (Great Living Chola Temples).`,
      significance: 'UNESCO World Heritage. Chola architecture zenith. 216-ft vimana (tallest then). Shadowless tower. 80-ton capstone. 1000+ years continuous worship.',
      bestTimeToVisit: 'October to March; Mahashivaratri, Raja Raja Chola Jayanti for festivals',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-20:30', tue: '6:00-20:30', wed: '6:00-20:30', thu: '6:00-20:30', fri: '6:00-20:30', sat: '6:00-20:30', sun: '6:00-20:30' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '350 km from Chennai via NH83. 55 km from Tiruchirappalli. Good bus/train connectivity.',
      nearestRailway: 'Thanjavur Junction (2 km)',
      nearestAirport: 'Tiruchirappalli Airport (55 km)',
      localTransport: 'Auto-rickshaws, cycle-rickshaws, city buses, taxis.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'guide_available', 'museum', 'shoe_stand'],
      accessibility: 'Good accessibility. Main temple flat. Museum accessible. Some areas have steps.',
      accommodation: 'TTDC Hotel, budget hotels, homestays. Book early during festivals.',
      foodOptions: 'Free annadanam. Thanjavur famous for Thavala Adai, filter coffee. Traditional Tamil meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Brihadeeswarar Temple vimana', caption: '216-ft vimana - architectural marvel', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit early morning for best light on vimana. 2. Hire guide for Chola history/art. 3. Visit Thanjavur Palace, Saraswathi Mahal Library nearby. 4. Thanjavur paintings, dancing dolls as souvenirs. 5. Respect dress code.',
      safetyInfo: 'Very safe. ASI site. Well-maintained. Crowded during festivals.',
      officialWebsite: 'https://www.bigemple.tn.gov.in',
      sourceReferences: ['https://whc.unesco.org/en/list/250/', 'https://www.tamilnadutourism.tn.gov.in/'],
      lastVerifiedDate: new Date('2024-01-14'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-10'),
    },
    // RAMESWARAM TEMPLE
    {
      name: 'Ramanathaswamy Temple',
      slug: 'ramanathaswamy-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'jyotirlinga',
      stateId: tamilNadu.id,
      districtId: getDistrict('ramanathapuram').id,
      cityId: null,
      address: 'Ramanathaswamy Temple, Rameswaram, Tamil Nadu 623526',
      latitude: 9.2881,
      longitude: 79.3129,
      shortDescription: 'Jyotirlinga on Pamban Island - longest corridor temple (1,200m) with 22 theerthams, linked to Ramayana.',
      fullDescription: `The Ramanathaswamy Temple on Rameswaram Island is one of the twelve Jyotirlingas and a major pilgrimage site linked to the Ramayana. Dedicated to Lord Shiva as Ramanathaswamy, the temple is famous for having the longest corridor among all Hindu temples in India - stretching 1,200 meters with 1,212 intricately carved pillars.

The temple has 22 theerthams (holy water bodies) within the complex where pilgrims perform ritual baths before darshan. According to legend, Lord Rama installed the lingam here to atone for killing Ravana (a Brahmin). The temple's architecture is a stunning example of Dravidian style with towering gopurams.

Rameswaram is also the starting point of the Ram Setu (Adam's Bridge) to Sri Lanka. The Pamban Bridge (India's first sea bridge) connects the island to mainland.`,
      history: `Ancient temple expanded by Pandya, Chola, Sethupathi kings. Current structure 12th-17th centuries. Sethupathi rulers major patrons. Linked to Ramayana - Rama installed lingam. Survived 1964 cyclone.`,
      significance: 'One of 12 Jyotirlingas. Longest temple corridor (1,200m). 22 theerthams. Ramayana connection. Char Dham pilgrimage. Pamban Bridge.',
      bestTimeToVisit: 'October to March; Mahashivaratri, Rama Navami for grand festivals',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '5:00-21:00', tue: '5:00-21:00', wed: '5:00-21:00', thu: '5:00-21:00', fri: '5:00-21:00', sat: '5:00-21:00', sun: '5:00-21:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '560 km from Chennai via NH87. Pamban Bridge connects to mainland. Regular buses from Madurai (170 km).',
      nearestRailway: 'Rameswaram (on island) - terminus',
      nearestAirport: 'Madurai (170 km) / Tuticorin (140 km)',
      localTransport: 'Auto-rickshaws, cycle-rickshaws, taxis. Pamban Bridge train scenic.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'theerthams', 'guide_available', 'annadanam', 'shoe_stand'],
      accessibility: 'Partially accessible. Long corridors flat. Some steps to sanctum. Wheelchair assistance available.',
      accommodation: 'TTDC Hotel, budget lodges, ashrams. Book early during festivals.',
      foodOptions: 'Free annadanam. Rameswaram famous for seafood, filter coffee. Vegetarian meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Ramanathaswamy Temple corridor', caption: 'World\'s longest temple corridor', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Take ritual bath at all 22 theerthams. 2. Visit early morning for peaceful darshan. 3. Pamban Bridge train journey scenic. 4. Dhanushkodi (ghost town) 20 km. 5. Combine with Kanyakumari. 6. Carry extra clothes for theerthams.',
      safetyInfo: 'Safe. Well-managed crowds. Sea currents strong - caution at beaches. Emergency: 112.',
      officialWebsite: 'https://rameswaramtemple.tn.gov.in',
      sourceReferences: ['https://rameswaramtemple.tn.gov.in/', 'https://www.tamilnadutourism.tn.gov.in/'],
      lastVerifiedDate: new Date('2024-01-13'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-20'),
    },
    // KANYAKUMARI
    {
      name: 'Kanyakumari',
      slug: 'kanyakumari',
      category: DestinationCategory.BEACH,
      subCategory: 'confluence',
      stateId: tamilNadu.id,
      districtId: getDistrict('kanyakumari').id,
      cityId: null,
      address: 'Kanyakumari, Tamil Nadu 629702',
      latitude: 8.0883,
      longitude: 77.5385,
      shortDescription: 'Land\'s End of India - confluence of three seas, Vivekananda Rock Memorial, Thiruvalluvar Statue, spectacular sunrise/sunset.',
      fullDescription: `Kanyakumari, the southernmost tip of mainland India, is where the Bay of Bengal, Arabian Sea, and Indian Ocean meet. This unique geographical confluence creates spectacular sunrise and sunset views, especially on full moon days when both can be seen simultaneously.

Key attractions include the Vivekananda Rock Memorial (built 1970) on the offshore rock where Swami Vivekananda meditated in 1892, the 133-foot Thiruvalluvar Statue (2000) honoring the Tamil poet-saint, the Kumari Amman Temple (Shakti Peetha), and the Gandhi Memorial. The multicolored sand beach and the distinct line where three seas meet are unique sights.

The town is also a base for visiting nearby attractions like the Padmanabhapuram Palace (Kerala), Suchindram Temple, and the Vattakottai Fort.`,
      history: `Ancient Shakti Peetha (Kumari Amman). Cape Comorin - British name. Major trading port. Vivekananda meditated 1892. Rock Memorial 1970. Thiruvalluvar Statue 2000. Major pilgrimage & tourist center.`,
      significance: 'Southernmost tip of India. Three seas confluence. Vivekananda Rock Memorial. Thiruvalluvar Statue. Unique sunrise/sunset. Shakti Peetha.',
      bestTimeToVisit: 'October to March; Chitra Pournami (Apr/May) for simultaneous sunrise/sunset',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '5:00-21:00', tue: '5:00-21:00', wed: '5:00-21:00', thu: '5:00-21:00', fri: '5:00-21:00', sat: '5:00-21:00', sun: '5:00-21:00' }),
      entryFee: 'Free (Rock Memorial ₹50, Statue ₹50)',
      entryFeeVerified: true,
      howToReachRoad: '700 km from Chennai via NH44. 85 km from Thiruvananthapuram. Excellent connectivity.',
      nearestRailway: 'Kanyakumari (terminus)',
      nearestAirport: 'Thiruvananthapuram (85 km) / Tuticorin (100 km)',
      localTransport: 'Auto-rickshaws, taxis, ferries to Rock Memorial/Statue.',
      facilities: ['parking', 'restroom', 'drinking_water', 'ferry_service', 'viewpoints', 'cafeteria', 'souvenir_shops'],
      accessibility: 'Partially accessible. Ferries to Rock Memorial have steps. Temple has steps. Viewpoints accessible.',
      accommodation: 'TTDC Hotel, budget lodges, mid-range hotels. Book early for sunrise view rooms.',
      foodOptions: 'Seafood, Kerala/Tamil cuisine. Banana chips, jaggery sweets. Vegetarian meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Kanyakumari sunrise three seas', caption: 'Three seas confluence at sunrise', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Sunrise at 5:30 AM - arrive early. 2. Ferry to Vivekananda Rock (book online). 3. Gandhi Memorial architecture. 4. Suchindram Temple (13 km) en route. 5. Sunset at Sunset Point. 6. Shop for seashell crafts.',
      safetyInfo: 'Safe. Strong sea currents - no swimming. Ferry safety followed. Crowded weekends/holidays.',
      officialWebsite: 'https://kanyakumari.tn.gov.in',
      sourceReferences: ['https://kanyakumari.tn.gov.in/', 'https://www.tamilnadutourism.tn.gov.in/'],
      lastVerifiedDate: new Date('2024-01-12'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-01'),
    },
    // OOTY
    {
      name: 'Ooty (Udhagamandalam)',
      slug: 'ooty',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'hill_station',
      stateId: tamilNadu.id,
      districtId: getDistrict('nilgiris').id,
      cityId: null,
      address: 'Ooty, Nilgiris District, Tamil Nadu 643001',
      latitude: 11.4064,
      longitude: 76.7327,
      shortDescription: 'Queen of Hill Stations - Nilgiri toy train, botanical gardens, tea plantations, and colonial charm at 2,240m.',
      fullDescription: `Ooty (Udhagamandalam), the "Queen of Hill Stations," is a picturesque hill station in the Nilgiri Hills at 2,240 meters. Established by the British in the 19th century as a summer retreat, Ooty retains its colonial charm with Tudor-style cottages, churches, and the famous Nilgiri Mountain Railway (UNESCO World Heritage).

Key attractions include the Government Botanical Gardens (55 acres, 1848), Ooty Lake (boating), Doddabetta Peak (2,637m - highest in Nilgiris), Tea Museum, Rose Garden, and the scenic toy train journey from Mettupalayam (46 km, 5 hours through 16 tunnels, 250 bridges). The surrounding tea estates produce the famous Nilgiri tea.

Ooty's pleasant climate year-round, rolling hills covered in tea plantations, and colonial architecture make it a perennial favorite. The annual Summer Festival (May) features flower shows, boat races, and cultural programs.`,
      history: `Discovered by British 1819. Summer capital of Madras Presidency. Nilgiri Railway 1899 (UNESCO 2005). Tea cultivation 1835. "Snooty Ooty" - elite British retreat. Post-independence: popular hill station.`,
      significance: 'Queen of Hill Stations. Nilgiri Toy Train (UNESCO). Tea capital. Botanical gardens. Colonial architecture. Pleasant climate year-round.',
      bestTimeToVisit: 'April to June, September to November; avoid monsoon (landslides)',
      visitDuration: '3-4 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (individual attractions charge)',
      entryFeeVerified: true,
      howToReachRoad: '550 km from Chennai via NH181. 270 km from Bengaluru. Ghat roads with hairpin bends. Regular buses.',
      nearestRailway: 'Udhagamandalam (toy train from Mettupalayam) / Coimbatore (90 km)',
      nearestAirport: 'Coimbatore (85 km) / Kozhikode (120 km)',
      localTransport: 'Toy train (book ahead), taxis, auto-rickshaws, local buses. Private vehicle for tea estates.',
      facilities: ['parking', 'restroom', 'drinking_water', 'toy_train', 'boating', 'tea_factory_visit', 'trekking_trails', 'viewpoints'],
      accessibility: 'Limited. Ghat roads. Toy train accessible. Gardens have pathways. Tea estates uneven.',
      accommodation: 'TTDC Hotel, colonial bungalows, luxury resorts, budget hotels. Book early summer.',
      foodOptions: 'Nilgiri tea, homemade chocolates, varkey biscuits. Continental, South Indian. Estate dining.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Ooty tea plantations', caption: 'Nilgiri tea gardens and toy train', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Book toy train 30 days ahead (IRCTC). 2. Visit Botanical Gardens early. 3. Doddabetta Peak for sunrise. 4. Tea factory tour + tasting. 5. Carry woolens - chilly evenings. 6. Avoid monsoon - landslides.',
      safetyInfo: 'Safe. Ghat roads careful. Monsoon - landslides, train delays. Wild animals on roads at night.',
      officialWebsite: 'https://thenilgiris.tn.gov.in',
      sourceReferences: ['https://thenilgiris.tn.gov.in/', 'https://www.tamilnadutourism.tn.gov.in/'],
      lastVerifiedDate: new Date('2024-01-11'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-10'),
    },
    // MAHABALIPURAM
    {
      name: 'Mahabalipuram (Mamallapuram)',
      slug: 'mahabalipuram',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'unesco',
      stateId: tamilNadu.id,
      districtId: getDistrict('kanchipuram').id,
      cityId: null,
      address: 'Mahabalipuram, Kanchipuram District, Tamil Nadu 603104',
      latitude: 12.6269,
      longitude: 80.1936,
      shortDescription: 'UNESCO World Heritage - Pallava rock-cut temples, shore temple, Arjuna\'s Penance, and beachside heritage.',
      fullDescription: `Mahabalipuram (Mamallapuram) is a UNESCO World Heritage Site showcasing the brilliance of Pallava architecture (7th-8th centuries). This ancient port city on the Coromandel Coast is famous for its rock-cut temples, monolithic rathas (chariot temples), and massive open-air bas-reliefs.

Key monuments include the Shore Temple (one of India's oldest structural stone temples, 8th century), the Five Rathas (monolithic chariot temples named after Pandavas), Arjuna's Penance (world's largest open-air bas-relief, 27m x 9m), Krishna's Butterball (giant balancing rock), and the Mahishasuramardini Cave Temple.

The site represents the transition from rock-cut to structural temple architecture. The annual Mamallapuram Dance Festival (Jan-Feb) features classical dances against the backdrop of illuminated monuments.`,
      history: `Pallava port city (7th-8th cent.). Narasimhavarman I (Mamalla) major builder. Shore Temple - earliest structural stone temple in South India. Rediscovered 19th century. UNESCO 1984.`,
      significance: 'UNESCO World Heritage. Pallava architecture zenith. Shore Temple - oldest structural temple. Arjuna\'s Penance - largest bas-relief. Open-air museum.',
      bestTimeToVisit: 'October to March; Dance Festival (Jan-Feb) for cultural experience',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹40 Indians, ₹600 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '58 km from Chennai via ECR (scenic coastal road). 95 km from Puducherry. Regular buses.',
      nearestRailway: 'Chengalpattu (30 km) / Chennai (58 km)',
      nearestAirport: 'Chennai (55 km)',
      localTransport: 'Auto-rickshaws, taxis, bicycles. Walking distance between monuments.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'guide_available', 'cafeteria', 'souvenir_shops'],
      accessibility: 'Partially accessible. Shore Temple area flat. Rathas area has sand. Some uneven terrain.',
      accommodation: 'TTDC Hotel, beach resorts, budget hotels. Chennai nearby for more options.',
      foodOptions: 'Seafood, Tamil cuisine. ECR famous for beachside restaurants. Filter coffee.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Mahabalipuram Shore Temple', caption: 'Shore Temple at sunrise', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit early morning for best light. 2. Combine with Kanchipuram (65 km - silk sarees, temples). 3. Crocodile Bank (14 km) en route from Chennai. 3. Sunset at Shore Temple. 4. Dance Festival Jan-Feb.',
      safetyInfo: 'Safe. ASI site. Beach currents strong - no swimming near Shore Temple. Crowded weekends.',
      officialWebsite: 'https://asi.nic.in',
      sourceReferences: ['https://whc.unesco.org/en/list/249/', 'https://asi.nic.in/'],
      lastVerifiedDate: new Date('2024-01-10'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-15'),
    },
    // CHIDAMBARAM NATARAJA TEMPLE
    {
      name: 'Nataraja Temple Chidambaram',
      slug: 'nataraja-temple-chidambaram',
      category: DestinationCategory.TEMPLE,
      subCategory: 'natraja',
      stateId: tamilNadu.id,
      districtId: getDistrict('cuddalore').id,
      cityId: null,
      address: 'Nataraja Temple, Chidambaram, Tamil Nadu 608001',
      latitude: 11.3995,
      longitude: 79.6917,
      shortDescription: 'Ancient temple of Lord Nataraja (Dancing Shiva) - one of 5 Pancha Bhoota Sthalams (Akasha), gold-roofed sanctum.',
      fullDescription: `The Thillai Nataraja Temple in Chidambaram is one of the most ancient and revered Shiva temples in South India, representing Akasha (space) among the five Pancha Bhoota Sthalams (elemental shrines). The temple is unique for its gold-roofed sanctum (Kanakasabha) housing the iconic bronze Nataraja - Lord Shiva as the cosmic dancer.

The temple complex spans 40 acres with 9 gopurams, 5 sabhas (halls), and the famous Chidambara Rahasyam (secret of Chidambaram) - an empty space behind the curtain representing formless Shiva. The temple's architecture embodies the connection between arts and spirituality - the 108 karanas (dance poses) of Bharatanatyam are depicted here.

The annual Natyanjali Festival (Feb/Mar) attracts classical dancers from across the world who perform at the temple. The temple is also famous for its unique ritual where the priest shows an empty space (rahasyam) behind a curtain, symbolizing Shiva's formless nature.`,
      history: `Ancient temple (pre-6th cent.). Expanded by Cholas (10th-12th cent.), Pandyas, Vijayanagara. Nataraja bronze - Chola masterpiece. Gold roof by Parantaka Chola I. Continuous worship 1500+ years.`,
      significance: 'One of 5 Pancha Bhoota Sthalams (Akasha). Nataraja - cosmic dancer icon. Gold-roofed sanctum. Chidambara Rahasyam. Natyanjali Festival. Bharatanatyam origin.',
      bestTimeToVisit: 'October to March; Natyanjali (Feb/Mar), Mahashivaratri for festivals',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-21:00', tue: '6:00-21:00', wed: '6:00-21:00', thu: '6:00-21:00', fri: '6:00-21:00', sat: '6:00-21:00', sun: '6:00-21:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '230 km from Chennai via NH32. 65 km from Puducherry. Good bus/train connectivity.',
      nearestRailway: 'Chidambaram (2 km) - on Chennai-Villupuram line',
      nearestAirport: 'Puducherry (65 km) / Tiruchirappalli (120 km)',
      localTransport: 'Auto-rickshaws, cycle-rickshaws, city buses, taxis.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'guide_available', 'annadanam', 'museum', 'shoe_stand'],
      accessibility: 'Partially accessible. Main sanctum has steps. Sabhas accessible. Gold roof area restricted.',
      accommodation: 'TTDC Hotel, budget lodges, ashrams. Puducherry (65 km) for more options.',
      foodOptions: 'Free annadanam. Chidambaram famous for idli, filter coffee. Traditional Tamil meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Chidambaram Nataraja Temple gopuram', caption: 'Gold-roofed sanctum of Nataraja', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit morning/evening for rituals. 2. Witness Chidambara Rahasyam ceremony. 3. Natyanjali Festival (Feb/Mar) for dance. 4. Combine with Pichavaram Mangroves (16 km). 5. Visit Annamalaiyar Temple, Thiruvannamalai (100 km).',
      safetyInfo: 'Safe. Temple well-managed. Crowded during festivals. Emergency: 112.',
      officialWebsite: 'https://chidambaramnatrajatemple.tn.gov.in',
      sourceReferences: ['https://chidambaramnatrajatemple.tn.gov.in/', 'https://www.tamilnadutourism.tn.gov.in/'],
      lastVerifiedDate: new Date('2024-01-09'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-01'),
    },
    // KODAIKANAL
    {
      name: 'Kodaikanal',
      slug: 'kodaikanal',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'hill_station',
      stateId: tamilNadu.id,
      districtId: getDistrict('dindigul').id,
      cityId: null,
      address: 'Kodaikanal, Dindigul District, Tamil Nadu 624101',
      latitude: 10.2381,
      longitude: 77.4892,
      shortDescription: 'Princess of Hill Stations - star-shaped lake, Bryant Park, Coaker\'s Walk, Pillar Rocks, and misty valleys at 2,133m.',
      fullDescription: `Kodaikanal, the "Princess of Hill Stations," is a charming hill station in the Palani Hills at 2,133 meters. Established by American missionaries and British in 1845, Kodai (as locals call it) is famous for its star-shaped artificial lake (60 acres), Bryant Park (botanical garden), Coaker's Walk (1km cliff-side promenade), Pillar Rocks (three 400ft vertical rocks), and the misty Berijam Lake.

The hill station offers boating on the lake, cycling around the lake road, trekking to Dolphin's Nose, Vattakanal Falls, and the Kurinji Andavar Temple (dedicated to the Kurinji flower that blooms once in 12 years - next in 2030). The Pine Forests and the Solar Observatory (one of world's oldest) add to its charm.

Kodaikanal's pleasant climate, eucalyptus and pine forests, and colonial-era cottages make it a perfect retreat. The annual Summer Festival (May-June) features boat races, flower shows, and cultural events.`,
      history: `Founded 1845 by American missionaries & British. "Kodai" = gift of forest. Star-shaped lake created 1863. Missionary schools established. Popular British summer retreat. Post-independence: popular hill station.`,
      significance: 'Princess of Hill Stations. Star-shaped lake. Kurinji flower (12-year bloom). Bryant Park. Coaker\'s Walk. Solar Observatory. Pleasant climate.',
      bestTimeToVisit: 'April to June, September to October; avoid monsoon (heavy rain, landslides)',
      visitDuration: '3-4 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (individual attractions charge)',
      entryFeeVerified: true,
      howToReachRoad: '520 km from Chennai via NH38. 120 km from Madurai. Ghat roads. Regular buses from Madurai, Coimbatore.',
      nearestRailway: 'Kodaikanal Road (80 km) / Palani (65 km) / Dindigul (100 km)',
      nearestAirport: 'Madurai (120 km) / Coimbatore (170 km)',
      localTransport: 'Taxis, auto-rickshaws, bicycles. Local buses connect viewpoints. Private vehicle for waterfalls.',
      facilities: ['parking', 'restroom', 'drinking_water', 'boating', 'cycling', 'trekking_trails', 'viewpoints', 'botanical_garden'],
      accessibility: 'Limited. Ghat roads with hairpin bends. Lake area accessible. Viewpoints have steps.',
      accommodation: 'TTDC Hotel, luxury resorts (The Carlton, Tamara), budget hotels, homestays. Book early summer.',
      foodOptions: 'Homemade chocolates, cheese, pears, plums. South Indian, continental. Lakeview dining.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Kodaikanal lake misty', caption: 'Star-shaped Kodai Lake at sunrise', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Boat on star-shaped lake. 2. Coaker\'s Walk for valley views. 3. Pillar Rocks, Guna Caves. 3. Bryant Park for flowers. 4. Cycle around lake (rental). 5. Carry woolens - chilly. 6. Avoid monsoon - landslides.',
      safetyInfo: 'Safe. Ghat roads careful. Monsoon - landslides, fog. Wild animals rare. Emergency: 112.',
      officialWebsite: 'https://kodaikanal.tn.gov.in',
      sourceReferences: ['https://kodaikanal.tn.gov.in/', 'https://www.tamilnadutourism.tn.gov.in/'],
      lastVerifiedDate: new Date('2024-01-08'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-20'),
    },
    // MUDUMALAI NATIONAL PARK
    {
      name: 'Mudumalai National Park',
      slug: 'mudumalai-national-park',
      category: DestinationCategory.FOREST_WILDLIFE,
      subCategory: 'tiger_reserve',
      stateId: tamilNadu.id,
      districtId: getDistrict('nilgiris').id,
      cityId: null,
      address: 'Mudumalai, Nilgiris District, Tamil Nadu 643223',
      latitude: 11.6250,
      longitude: 76.5500,
      shortDescription: 'Tiger reserve in Nilgiri Biosphere - elephant corridors, tiger, leopard, gaur, and 260+ bird species on Bengaluru-Ooty highway.',
      fullDescription: `Mudumalai National Park, part of the Nilgiri Biosphere Reserve, is a premier wildlife destination on the Bengaluru-Ooty highway. Sharing boundaries with Bandipur (Karnataka), Wayanad (Kerala), and Sigur Plateau, this 321 sq km park forms a critical wildlife corridor in the Western Ghats.

The park's diverse habitats - moist deciduous, dry deciduous, and scrub forests - support rich biodiversity: 50+ tigers, 600+ elephants (one of India's largest populations), leopards, gaur (Indian bison), sloth bears, dholes, and 260+ bird species including the Malabar grey hornbill and white-rumped vulture. The Moyar River forms a natural boundary.

Safari options include government van safaris (morning/evening), private jeep safaris, and elephant camp visits at Theppakadu. The park's location on the Bengaluru-Ooty highway (NH181) makes it highly accessible. The Theppakadu Elephant Camp offers elephant feeding and bathing experiences.`,
      history: `Private hunting ground of Nilgiri planters. Wildlife sanctuary 1940. National Park 1990. Tiger Reserve 2007. Part of Nilgiri Biosphere 1986. Critical elephant corridor.`,
      significance: 'Tiger reserve in Nilgiri Biosphere. Critical elephant corridor. 50+ tigers, 600+ elephants. On Bengaluru-Ooty highway. Theppakadu Elephant Camp. Accessible wildlife.',
      bestTimeToVisit: 'October to March (best sightings); Monsoon closed (Jul-Sep)',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹200 (van safari) / ₹2,500 (jeep safari per vehicle)',
      entryFeeVerified: true,
      howToReachRoad: '250 km from Bengaluru via NH181 (5 hrs). 60 km from Ooty. On Bengaluru-Ooty highway. Regular buses.',
      nearestRailway: 'Udhagamandalam (40 km) / Coimbatore (100 km)',
      nearestAirport: 'Coimbatore (100 km) / Bengaluru (250 km)',
      localTransport: 'Government van safari (book at reception). Private jeeps (book ahead). No private vehicles inside.',
      facilities: ['parking', 'restroom', 'drinking_water', 'safari_booking', 'elephant_camp', 'interpretation_center', 'souvenir_shop', 'cafeteria'],
      accessibility: 'Safari vans accessible. Park terrain not accessible. Elephant camp accessible.',
      accommodation: 'TTDC cottages at Theppakadu. Jungle lodges. Ooty hotels (40 km). Masinagudi resorts nearby.',
      foodOptions: 'Forest department canteen. Simple vegetarian. Ooty/Masinagudi for more options.',
      images: [
        { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200', altText: 'Mudumalai elephant herd', caption: 'Elephant herd at Moyar River', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Book van safari at reception (morning/evening). 2. Morning best for elephants/tigers. 3. Visit Theppakadu Elephant Camp (feeding 8:30 AM, 5:30 PM). 4. Wear earth colors. 5. No plastic. 6. Combine with Bandipur/Ooty.',
      safetyInfo: 'Safe on safari. Follow guide. No getting off vehicle. No feeding. Elephant corridors - cautious driving. Emergency: park office.',
      officialWebsite: 'https://mudumalai.tn.gov.in',
      sourceReferences: ['https://mudumalai.tn.gov.in/', 'https://www.tamilnadutourism.tn.gov.in/'],
      lastVerifiedDate: new Date('2024-01-07'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-08-10'),
    },
    // PITCHAVARAM MANGROVES
    {
      name: 'Pichavaram Mangrove Forest',
      slug: 'pichavaram-mangroves',
      category: DestinationCategory.FOREST_WILDLIFE,
      subCategory: 'mangrove',
      stateId: tamilNadu.id,
      districtId: getDistrict('cuddalore').id,
      cityId: null,
      address: 'Pichavaram, Cuddalore District, Tamil Nadu 608502',
      latitude: 11.4000,
      longitude: 79.7667,
      shortDescription: 'World\'s second-largest mangrove forest - 1,100 hectares of waterways, birdwatching, and boating through root tunnels.',
      fullDescription: `Pichavaram is the world's second-largest mangrove forest (after Sundarbans), spanning 1,100 hectares of interconnected waterways, islands, and dense mangrove vegetation. This unique ecosystem where the Vellar and Coleroon rivers meet the Bay of Bengal creates a labyrinth of channels perfect for boating.

The mangroves support rich biodiversity: 177 bird species (including migratory flamingos, pelicans, herons), otters, mudskippers, fiddler crabs, and various fish species. The dense root systems create natural tunnels that boats navigate through - a surreal experience. The forest also acts as a natural barrier against cyclones and tsunamis.

Boating through the mangrove tunnels (rowboats and motorboats) is the main activity. Birdwatching is exceptional, especially November-February for migratory birds. The forest is also a research site for mangrove ecology and climate change studies.`,
      history: `Traditional fishing community area. Mangroves degraded 1980s-90s. Restoration efforts since 1990s by MSSRF. Declared reserved forest. Ecotourism developed 2000s. Tsunami 2004 - mangroves protected inland areas.`,
      significance: 'World\'s 2nd largest mangrove. 1,100 hectares. Natural cyclone barrier. Birdwatching paradise. Unique boating through root tunnels. Climate research site.',
      bestTimeToVisit: 'November to February (migratory birds, pleasant); avoid monsoon (high water)',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '8:00-17:00', tue: '8:00-17:00', wed: '8:00-17:00', thu: '8:00-17:00', fri: '8:00-17:00', sat: '8:00-17:00', sun: '8:00-17:00' }),
      entryFee: '₹50 (rowing boat) / ₹300 (motorboat per hour)',
      entryFeeVerified: true,
      howToReachRoad: '16 km from Chidambaram. 230 km from Chennai. 65 km from Puducherry. Accessible by road.',
      nearestRailway: 'Chidambaram (16 km)',
      nearestAirport: 'Puducherry (65 km) / Tiruchirappalli (120 km)',
      localTransport: 'Auto-rickshaws from Chidambaram. Rowboats/motorboats for mangrove tour.',
      facilities: ['parking', 'restroom', 'drinking_water', 'boating', 'birdwatching', 'guide_available', 'interpretation_center', 'cafeteria'],
      accessibility: 'Boat access only. Rowboats require physical effort. Motorboats easier. No wheelchair access in mangroves.',
      accommodation: 'Hotels in Chidambaram (16 km). TTDC at Chidambaram. Puducherry (65 km).',
      foodOptions: 'Seafood, Tamil cuisine. Simple meals at boat jetty. Chidambaram for more options.',
      images: [
        { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200', altText: 'Pichavaram mangrove waterways', caption: 'Boating through mangrove root tunnels', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Rowboat for silent, intimate experience. 2. Morning (7-9 AM) best for birds. 3. Carry binoculars, bird guide. 4. Wear hat, sunscreen. 5. Combine with Chidambaram Temple (16 km). 5. Respect silence in mangroves.',
      safetyInfo: 'Safe on boat. Wear life jacket. Follow boatman. Tides affect water levels. No swimming. Emergency: Chidambaram hospital.',
      officialWebsite: 'https://pichavaram.tn.gov.in',
      sourceReferences: ['https://pichavaram.tn.gov.in/', 'https://www.tamilnadutourism.tn.gov.in/'],
      lastVerifiedDate: new Date('2024-01-06'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-15'),
    },
    // COIMBATORE
    {
      name: 'Coimbatore',
      slug: 'coimbatore',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'city_heritage',
      stateId: tamilNadu.id,
      districtId: getDistrict('coimbatore').id,
      cityId: getCity('coimbatore')?.id,
      address: 'Coimbatore, Tamil Nadu 641001',
      latitude: 11.0168,
      longitude: 76.9558,
      shortDescription: 'Manchester of South India - textile hub, gateway to Western Ghats, ancient temples, and pleasant climate year-round.',
      fullDescription: `Coimbatore, the "Manchester of South India," is a major industrial and textile hub nestled at the foothills of the Western Ghats. Despite its industrial character, the city is a gateway to numerous hill stations (Ooty, Valparai, Topslip) and wildlife sanctuaries.

The city boasts ancient temples like Marudhamalai Murugan Temple (hilltop), Perur Pateeswarar Temple (Chola architecture), and Eachanari Vinayagar Temple. The Dhyanalinga at Isha Yoga Center (30 km) is a unique meditative space. The Siruvani Waterfalls and Dam (35 km) offer pristine water and scenic beauty.

Coimbatore's pleasant climate, textile markets, engineering industries, and educational institutions make it a vibrant city. The annual Kovai Vizha (festival) celebrates the city's culture. The city is also famous for its street food, filter coffee, and as a base for exploring the Western Ghats.`,
      history: `Ancient Kongu Nadu capital. Chera, Chola, Pandya, Vijayanagara rule. British: textile mills 1860s. "Manchester of South India." Post-independence: engineering, pumps, motors hub. Pleasant climate year-round.`,
      significance: 'Textile/engineering hub. Western Ghats gateway. Ancient temples. Isha Yoga Center. Pleasant climate. Industrial + nature balance.',
      bestTimeToVisit: 'October to March; pleasant year-round',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-21:00', tue: '6:00-21:00', wed: '6:00-21:00', thu: '6:00-21:00', fri: '6:00-21:00', sat: '6:00-21:00', sun: '6:00-21:00' }),
      entryFee: 'Free (individual attractions charge)',
      entryFeeVerified: true,
      howToReachRoad: '500 km from Chennai via NH544. 360 km from Bengaluru. Excellent rail/air/bus connectivity.',
      nearestRailway: 'Coimbatore Junction - major station',
      nearestAirport: 'Coimbatore International Airport (10 km)',
      localTransport: 'City buses, auto-rickshaws, taxis, app cabs. Metro under construction.',
      facilities: ['parking', 'restroom', 'drinking_water', 'temples', 'yoga_center', 'waterfalls', 'markets', 'museums'],
      accessibility: 'Good accessibility. City well-connected. Temples on hills have steps.',
      accommodation: 'Luxury hotels (Vivanta, Radisson), mid-range, budget. Book early for weddings/events.',
      foodOptions: 'Kongu cuisine (arisi paruppu sadam, kola urundai). Street food. Filter coffee. Isha ashram meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Coimbatore cityscape', caption: 'Coimbatore city with Western Ghats backdrop', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit Marudhamalai Temple (hilltop). 2. Isha Yoga Center - Dhyanalinga (30 km). 3. Siruvani Dam/Waterfalls (35 km). 4. Textile shopping (Tiruppur nearby). 5. Street food - idli, vada, filter coffee. 6. Pleasant evenings - VOC Park.',
      safetyInfo: 'Very safe. Industrial city. Good infrastructure. Emergency: 112.',
      officialWebsite: 'https://coimbatore.nic.in',
      sourceReferences: ['https://coimbatore.nic.in/', 'https://www.tamilnadutourism.tn.gov.in/'],
      lastVerifiedDate: new Date('2024-01-05'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-08-20'),
    },
    // VALPARAI
    {
      name: 'Valparai',
      slug: 'valparai',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'tea_hills',
      stateId: tamilNadu.id,
      districtId: getDistrict('coimbatore').id,
      cityId: null,
      address: 'Valparai, Coimbatore District, Tamil Nadu 642127',
      latitude: 10.3256,
      longitude: 76.9667,
      shortDescription: 'Hidden gem in Anamalai Hills - endless tea estates, wildlife corridors, grass hills, and 40 hairpin bends from Pollachi.',
      fullDescription: `Valparai is a pristine hill station in the Anamalai Hills at 1,000-1,200 meters, surrounded by endless tea plantations and dense forests of the Anamalai Tiger Reserve. The journey up 40 hairpin bends from Pollachi is an adventure itself, offering stunning views of the Western Ghats.

This hidden gem is part of the Anamalai Tiger Reserve and a critical elephant corridor. The tea estates (mostly owned by Tata, Parry, Bombay Burmah) produce premium orthodox tea. Wildlife sightings are common - elephants, gaurs, leopards, lion-tailed macaques (endemic), and hornbills. The grass hills (shola grasslands) are unique to the Western Ghats.

Key attractions include the Nallamudi Viewpoint, Aliyar Dam, Monkey Falls, Balaji Temple, and the Indira Gandhi Wildlife Sanctuary. The area is a paradise for birdwatchers and nature photographers.`,
      history: `Tea cultivation 1890s by British planters. Anamalai Wildlife Sanctuary 1976. Tiger Reserve 2008. Remains offbeat - 40 hairpin bends deter mass tourism. Pristine Western Ghats ecology.`,
      significance: 'Pristine tea hills. Anamalai Tiger Reserve. Critical elephant corridor. Lion-tailed macaque habitat. 40 hairpin bends journey. Offbeat Western Ghats gem.',
      bestTimeToVisit: 'September to March; Monsoon (Jun-Sep) for lush greenery, leeches',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (sanctuary entry extra)',
      entryFeeVerified: true,
      howToReachRoad: '100 km from Coimbatore via Pollachi (3 hrs). 40 hairpin bends! Regular buses from Pollachi/Coimbatore.',
      nearestRailway: 'Pollachi (65 km) / Coimbatore (100 km)',
      nearestAirport: 'Coimbatore (100 km)',
      localTransport: 'Private vehicle essential. Shared jeeps from Pollachi. Estate vehicles for plantations.',
      facilities: ['parking', 'restroom', 'drinking_water', 'tea_factory_visit', 'wildlife_viewing', 'viewpoints', 'homestays'],
      accessibility: 'Limited. 40 hairpin bends. Ghat roads. Plantations uneven. Not for motion sickness.',
      accommodation: 'Tea estate bungalows (Tata, Parry - book ahead). Homestays. Forest rest houses. Pollachi hotels (65 km).',
      foodOptions: 'Estate meals. Fresh tea. Simple South Indian. Valparai famous for oranges, jackfruit.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Valparai tea estates misty', caption: 'Misty tea estates in Anamalai Hills', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. 40 hairpin bends - drive carefully, motion sickness meds. 2. Private vehicle essential. 3. Carry leech socks in monsoon. 4. Book estate bungalow ahead. 5. Wildlife sightings common - keep distance. 6. Carry woolens.',
      safetyInfo: 'Safe. Ghat roads careful. Wildlife on roads - slow driving. Leeches in monsoon. Elephant corridors - follow guide.',
      officialWebsite: 'https://valparai.org',
      sourceReferences: ['https://valparai.org/', 'https://www.tamilnadutourism.tn.gov.in/'],
      lastVerifiedDate: new Date('2024-01-04'),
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
  const stateCount = await prisma.destination.count({ where: { stateId: tamilNadu.id, isPublished: true } })
  await prisma.state.update({ where: { id: tamilNadu.id }, data: { destinationCount: stateCount } })

  console.log('🎉 Tamil Nadu seeding complete!')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })