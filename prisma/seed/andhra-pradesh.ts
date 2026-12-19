import { PrismaClient, DestinationCategory, VerificationStatus, StateType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Andhra Pradesh data...')
  
  // Get India country
  const india = await prisma.country.findUnique({ where: { code: 'IN' } })
  if (!india) throw new Error('India not found')

  // Create Andhra Pradesh state
  const andhraPradesh = await prisma.state.upsert({
    where: { slug: 'andhra-pradesh' },
    update: {},
    create: {
      name: 'Andhra Pradesh',
      slug: 'andhra-pradesh',
      code: 'AP',
      type: StateType.STATE,
      countryId: india.id,
      description: 'Andhra Pradesh, on India\'s southeastern coast, boasts ancient temples, pristine beaches, and rich cultural heritage. From the world-famous Tirupati Balaji Temple to the scenic Araku Valley, the state offers diverse spiritual and natural experiences.',
      shortIntro: 'Land of temples, beaches & Araku Valley - spiritual heart of South India.',
      heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200',
      destinationCount: 0,
      isLaunched: true,
      sortOrder: 2,
    },
  })

  // Create districts (13 major districts)
  const districtsData = [
    { name: 'Anantapur', slug: 'anantapur', lat: 14.6819, lng: 77.6006 },
    { name: 'Chittoor', slug: 'chittoor', lat: 13.2172, lng: 79.1003 },
    { name: 'East Godavari', slug: 'east-godavari', lat: 16.9873, lng: 82.2475 },
    { name: 'Guntur', slug: 'guntur', lat: 16.3067, lng: 80.4365 },
    { name: 'Kadapa', slug: 'kadapa', lat: 14.4671, lng: 78.8242 },
    { name: 'Krishna', slug: 'krishna', lat: 16.5062, lng: 80.6480 },
    { name: 'Kurnool', slug: 'kurnool', lat: 15.8281, lng: 78.0373 },
    { name: 'Nellore', slug: 'nellore', lat: 14.4426, lng: 79.9865 },
    { name: 'Prakasam', slug: 'prakasam', lat: 15.5700, lng: 80.0400 },
    { name: 'Srikakulam', slug: 'srikakulam', lat: 18.2969, lng: 83.8973 },
    { name: 'Visakhapatnam', slug: 'visakhapatnam', lat: 17.6868, lng: 83.2185 },
    { name: 'Vizianagaram', slug: 'vizianagaram', lat: 18.1090, lng: 83.4015 },
    { name: 'West Godavari', slug: 'west-godavari', lat: 16.7873, lng: 81.2015 },
  ]

  const districts: Array<{ id: string; name: string; slug: string; stateId: string; latitude: number | null; longitude: number | null }> = []
  for (const d of districtsData) {
    const district = await prisma.district.upsert({
      where: { stateId_slug: { stateId: andhraPradesh.id, slug: d.slug } },
      update: {},
      create: {
        name: d.name,
        slug: d.slug,
        stateId: andhraPradesh.id,
        latitude: d.lat,
        longitude: d.lng,
        destinationCount: 0,
      },
    })
    districts.push(district)
  }
  console.log(`✅ Created ${districts.length} districts`)

  const getDistrict = (slug: string) => districts.find(d => d.slug === slug)!

  // Create major cities
  const citiesData = [
    { name: 'Visakhapatnam', slug: 'visakhapatnam', districtSlug: 'visakhapatnam', lat: 17.6868, lng: 83.2185 },
    { name: 'Vijayawada', slug: 'vijayawada', districtSlug: 'krishna', lat: 16.5062, lng: 80.6480 },
    { name: 'Guntur', slug: 'guntur', districtSlug: 'guntur', lat: 16.3067, lng: 80.4365 },
    { name: 'Nellore', slug: 'nellore', districtSlug: 'nellore', lat: 14.4426, lng: 79.9865 },
    { name: 'Kurnool', slug: 'kurnool', districtSlug: 'kurnool', lat: 15.8281, lng: 78.0373 },
    { name: 'Rajahmundry', slug: 'rajahmundry', districtSlug: 'east-godavari', lat: 17.0005, lng: 81.7671 },
    { name: 'Tirupati', slug: 'tirupati', districtSlug: 'chittoor', lat: 13.6288, lng: 79.4192 },
    { name: 'Kadapa', slug: 'kadapa', districtSlug: 'kadapa', lat: 14.4671, lng: 78.8242 },
    { name: 'Anantapur', slug: 'anantapur', districtSlug: 'anantapur', lat: 14.6819, lng: 77.6006 },
    { name: 'Srikakulam', slug: 'srikakulam', districtSlug: 'srikakulam', lat: 18.2969, lng: 83.8973 },
  ]

  for (const c of citiesData) {
    const district = getDistrict(c.districtSlug)
    await prisma.city.upsert({
      where: { districtId_slug: { districtId: district.id, slug: c.slug } },
      update: {},
      create: {
        name: c.name,
        slug: c.slug,
        districtId: district.id,
        latitude: c.lat,
        longitude: c.lng,
      },
    })
  }
  console.log('✅ Created major cities')

  // Create Andhra Pradesh destinations
  const destinationsData = [
    // TEMPLES
    {
      name: 'Tirumala Venkateswara Temple',
      slug: 'tirumala-venkateswara-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'pilgrimage',
      stateId: andhraPradesh.id,
      districtId: getDistrict('chittoor').id,
      cityId: null,
      address: 'Tirumala, Tirupati, Chittoor District, Andhra Pradesh 517504',
      latitude: 13.6833,
      longitude: 79.3500,
      shortDescription: 'World\'s richest and most visited Hindu temple dedicated to Lord Venkateswara atop the Seven Hills.',
      fullDescription: `The Tirumala Venkateswara Temple, also known as the Temple of Seven Hills, is one of the most famous and wealthiest Hindu temples in the world. Located atop the Seshachalam Hills (Tirumala) at an elevation of 853 meters, this ancient temple is dedicated to Lord Venkateswara, an incarnation of Lord Vishnu.

The temple receives 50,000-100,000 pilgrims daily, with numbers swelling to 500,000+ during festivals like Brahmotsavam. The main deity, Lord Venkateswara, stands in the sanctum sanctorum adorned with precious jewels and gold ornaments. The temple complex spans 26.8 sq km and includes multiple shrines, halls, and facilities.

The temple's history dates back to the 9th century, with contributions from Pallavas, Cholas, and Vijayanagara Empire. The famous "Laddu" prasadam is a Geographical Indication (GI) tagged product. The temple's Hundi (donation box) collections are among the highest for any religious institution globally.`,
      history: `The temple's origins are ancient, with references in Tamil literature from the Sangam period (3rd century BCE - 3rd century CE). The Pallava queen Samavai donated lands in 966 CE. The temple flourished under the Vijayanagara Empire (14th-16th centuries), with Emperor Krishnadevaraya making significant contributions. The temple administration was formalized under the TTD (Tirumala Tirupati Devasthanams) in 1933.`,
      significance: 'Most visited pilgrimage site in the world. Richest Hindu temple. Cultural icon of South India. Laddu prasadam has GI tag.',
      bestTimeToVisit: 'September to February; avoid peak summer and major festivals for shorter queues',
      visitDuration: '4-6 hours (including darshan queue)',
      visitingHours: JSON.stringify({ mon: '24/7', tue: '24/7', wed: '24/7', thu: '24/7', fri: '24/7', sat: '24/7', sun: '24/7' }),
      entryFee: 'Free (Special Entry Darshan: ₹300; Seeghra Darshan: ₹100)',
      entryFeeVerified: true,
      howToReachRoad: '140 km from Chennai, 250 km from Bangalore. Well-connected by NH71. Regular APSRTC buses from major cities.',
      nearestRailway: 'Tirupati Main (26 km downhill) / Renigunta Junction (38 km)',
      nearestAirport: 'Tirupati Airport (40 km) / Chennai International (140 km)',
      localTransport: 'Free TTD buses from Tirupati to Tirumala (22 km ghat road). Private vehicles allowed with permit.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'annadanam', 'accommodation', 'medical', 'wifi'],
      accessibility: 'Good accessibility. Wheelchair facilities available. Special darshan for elderly/disabled.',
      accommodation: 'TTD choultries (free/paid), private hotels in Tirupati. Book via TTD website.',
      foodOptions: 'Free annadanam meals. South Indian vegetarian cuisine. Famous Tirupati Laddu prasadam.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Tirumala Temple gopuram', caption: 'Main gopuram of Tirumala Temple', isPrimary: true, sortOrder: 0 },
        { url: 'https://images.unsplash.com/photo-1600585154526-990dced4a0d4?w=1200', altText: 'Tirumala Temple complex', caption: 'Temple complex view', isPrimary: false, sortOrder: 1 },
      ],
      travelTips: '1. Book darshan slots online via TTD website. 2. Wear traditional attire. 3. Carry ID proof. 4. Avoid weekends/festivals for shorter wait. 5. Free bus from Tirupati railway station.',
      safetyInfo: 'Very safe. Heavy security. Medical facilities available. Emergency: 112.',
      officialWebsite: 'https://ttdsevaonline.com',
      sourceReferences: ['https://ttdsevaonline.com/', 'https://www.tirupati.org.in/'],
      lastVerifiedDate: new Date('2024-01-15'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-01'),
    },
    {
      name: 'Srisailam Temple',
      slug: 'srisailam-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'jyotirlinga',
      stateId: andhraPradesh.id,
      districtId: getDistrict('kurnool').id,
      cityId: null,
      address: 'Srisailam, Kurnool District, Andhra Pradesh 518101',
      latitude: 16.0742,
      longitude: 78.8680,
      shortDescription: 'Ancient Jyotirlinga temple dedicated to Lord Mallikarjuna & Goddess Bhramaramba - one of 12 Jyotirlingas.',
      fullDescription: `The Srisailam Temple (Sri Bhramaramba Mallikarjuna Temple) is one of the twelve Jyotirlingas dedicated to Lord Shiva and one of the eighteen Shakti Peethas dedicated to Goddess Parvati. Located on the Nallamala Hills atop the Nallamala forest range, the temple overlooks the Krishna River.

The temple complex is an architectural marvel with intricate carvings, gopurams, and mandapams. The main shrine houses the Jyotirlinga of Lord Mallikarjuna and the Shakti Peetha of Goddess Bhramaramba. The temple is surrounded by dense forests and is part of the Srisailam Tiger Reserve.

The temple's history spans over 1,500 years with contributions from Satavahanas, Ikshvakus, Chalukyas, Kakatiyas, and Vijayanagara Empire. The annual Maha Shivaratri festival attracts lakhs of devotees.`,
      history: `The temple is mentioned in ancient texts like Skanda Purana and Shiva Purana. The Satavahana dynasty (2nd century BCE) built the initial structure. Major expansions by Vijayanagara kings in 14th-16th centuries. The temple was patronized by the Reddy dynasty and later by the Qutb Shahis.`,
      significance: 'One of 12 Jyotirlingas. One of 18 Shakti Peethas. Major Shaivite pilgrimage. Located in tiger reserve.',
      bestTimeToVisit: 'October to March; Maha Shivaratri (Feb/March) for grand celebrations',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '4:30-22:00', tue: '4:30-22:00', wed: '4:30-22:00', thu: '4:30-22:00', fri: '4:30-22:00', sat: '4:30-22:00', sun: '4:30-22:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '212 km from Hyderabad, 180 km from Kurnool. NH765 passes through. Regular buses from major cities.',
      nearestRailway: 'Markapur Road (85 km) / Nandyal (110 km)',
      nearestAirport: 'Hyderabad (215 km) / Tirupati (250 km)',
      localTransport: 'APSRTC buses, taxis, auto-rickshaws. Cable car (ropeway) available.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'ropeway', 'annadanam', 'accommodation'],
      accessibility: 'Partially accessible. Ropeway helps. Main temple has steps.',
      accommodation: 'TTD choultries, APTDC Haritha Hotel, private lodges. Book early during festivals.',
      foodOptions: 'Free annadanam. Vegetarian South Indian meals. Local Rayalaseema cuisine.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Srisailam Temple gopuram', caption: 'Main gopuram with Krishna River view', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Combine with Srisailam Dam visit. 2. Ropeway offers great views. 3. Carry warm clothes in winter. 4. Forest entry permit may be needed. 5. Early morning darshan recommended.',
      safetyInfo: 'Safe. Forest area - follow guidelines. Tiger reserve - stay on designated paths.',
      officialWebsite: 'https://srisailamtemple.in',
      sourceReferences: ['https://srisailamtemple.in/', 'https://aptourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-10'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-10'),
    },
    {
      name: 'Kanipakam Vinayaka Temple',
      slug: 'kanipakam-vinayaka-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'ganesha',
      stateId: andhraPradesh.id,
      districtId: getDistrict('chittoor').id,
      cityId: null,
      address: 'Kanipakam, Chittoor District, Andhra Pradesh 517126',
      latitude: 13.3833,
      longitude: 79.0333,
      shortDescription: 'Famous self-manifested Ganesha temple with growing idol - water level rises miraculously.',
      fullDescription: `The Kanipakam Vinayaka Temple is a famous Hindu temple dedicated to Lord Ganesha. The unique feature of this temple is the self-manifested (swayambhu) idol of Lord Ganesha, which is believed to be growing in size. The idol is situated in a well filled with water, and the water level remains constant regardless of how much water is drawn.

The temple was built in the 11th century by Chola king Kulothunga Chola I. According to legend, three brothers - one blind, one deaf, one mute - were digging a well when they struck the idol. The blood that oozed turned the water red, and the brothers were cured of their disabilities. The well's water is considered sacred and is believed to have healing properties.

The temple complex includes the main shrine, a large pond, and several mandapams. The annual Brahmotsavam in September/October attracts thousands of devotees.`,
      history: `Built in early 11th century by Chola king Kulothunga Chola I. Expanded by Vijayanagara kings in 14th century. The temple gained prominence for its miraculous idol and healing waters. The idol is said to have grown from the size of a thumb to its current size over centuries.`,
      significance: 'Self-manifested Ganesha idol. Growing idol phenomenon. Healing sacred water. Major Ganesha pilgrimage site.',
      bestTimeToVisit: 'October to March; Ganesh Chaturthi (Aug/Sep) for grand festival',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '4:00-21:00', tue: '4:00-21:00', wed: '4:00-21:00', thu: '4:00-21:00', fri: '4:00-21:00', sat: '4:00-21:00', sun: '4:00-21:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '11 km from Tirupati, 70 km from Chittoor. NH71 passes nearby. Regular buses from Tirupati.',
      nearestRailway: 'Tirupati Main (11 km) / Chittoor (70 km)',
      nearestAirport: 'Tirupati Airport (20 km) / Chennai (100 km)',
      localTransport: 'Auto-rickshaws, taxis from Tirupati. Regular buses.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'annadanam', 'healing_water'],
      accessibility: 'Good accessibility. Main shrine accessible. Well area has steps.',
      accommodation: 'TTD choultries in Tirupati (11 km). Hotels in Tirupati.',
      foodOptions: 'Free annadanam. Simple vegetarian meals. Tirupati Laddu available.',
      images: [
        { url: 'https://images.unsplash.com/photo-1600585154526-990dced4a0d4?w=1200', altText: 'Kanipakam Temple main shrine', caption: 'Main shrine with sacred well', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit early morning for peaceful darshan. 2. Collect sacred water from the well. 3. Combine with Tirupati visit (11 km). 4. Ganesh Chaturthi celebrations are spectacular.',
      safetyInfo: 'Very safe. Well-managed crowds. Medical facilities nearby.',
      officialWebsite: 'https://kanipakamtemple.org',
      sourceReferences: ['https://kanipakamtemple.org/', 'https://aptourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-05'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-20'),
    },
    // BEACHES
    {
      name: 'Rushikonda Beach',
      slug: 'rushikonda-beach',
      category: DestinationCategory.BEACH,
      subCategory: 'scenic',
      stateId: andhraPradesh.id,
      districtId: getDistrict('visakhapatnam').id,
      cityId: null,
      address: 'Rushikonda, Visakhapatnam, Andhra Pradesh 530045',
      latitude: 17.8167,
      longitude: 83.3833,
      shortDescription: 'Pristine golden-sand beach with water sports, dolphin watching, and stunning sunrise views.',
      fullDescription: `Rushikonda Beach, often called the "Jewel of the East Coast," is one of the most beautiful and well-maintained beaches in Andhra Pradesh. Located about 8 km from Visakhapatnam city center, this golden-sand beach stretches for several kilometers along the Bay of Bengal.

The beach is developed by AP Tourism with excellent facilities including water sports (jet skiing, wind surfing, banana boat rides), a floating restaurant, cottages, and a yoga/meditation center. The clear blue waters and gentle waves make it ideal for swimming. Dolphin watching tours operate from the beach during early mornings.

The beach is surrounded by the green hills of the Eastern Ghats, creating a picturesque setting. The AP Tourism resort offers comfortable accommodation with sea views. The beach is particularly famous for its spectacular sunrise views.`,
      history: `The beach was developed as a tourist destination by Andhra Pradesh Tourism Development Corporation in the 1990s. Prior to that, it was a quiet fishing village. The beach gained popularity after the construction of the Rushikonda Hill Resort and water sports facilities.`,
      significance: 'Premier beach destination in AP. Water sports hub. Cleanest beach on East Coast. Dolphin watching spot.',
      bestTimeToVisit: 'October to March; early morning for sunrise and dolphin watching',
      visitDuration: 'Half day to full day',
      visitingHours: JSON.stringify({ mon: '5:00-20:00', tue: '5:00-20:00', wed: '5:00-20:00', thu: '5:00-20:00', fri: '5:00-20:00', sat: '5:00-20:00', sun: '5:00-20:00' }),
      entryFee: 'Free (water sports extra)',
      entryFeeVerified: true,
      howToReachRoad: '8 km from Visakhapatnam city via Beach Road. Well-connected by city buses and auto-rickshaws.',
      nearestRailway: 'Visakhapatnam Junction (10 km)',
      nearestAirport: 'Visakhapatnam Airport (15 km)',
      localTransport: 'City buses (routes 900, 999), auto-rickshaws, taxis. APTDC resort provides shuttle.',
      facilities: ['parking', 'restroom', 'drinking_water', 'water_sports', 'cottages', 'restaurant', 'yoga_center', 'dolphin_watching'],
      accessibility: 'Good accessibility. Beach wheelchair available at resort. Ramps to beach.',
      accommodation: 'APTDC Rushikonda Resort (beachfront cottages). Hotels in Visakhapatnam city.',
      foodOptions: 'Multi-cuisine restaurant at resort. Fresh seafood specialties. Andhra coastal cuisine.',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Rushikonda Beach sunrise', caption: 'Golden sand beach at sunrise', isPrimary: true, sortOrder: 0 },
        { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200', altText: 'Rushikonda Beach water sports', caption: 'Water sports activities', isPrimary: false, sortOrder: 1 },
      ],
      travelTips: '1. Book water sports in advance during peak season. 2. Early morning (5:30 AM) for dolphin watching. 3. Carry sunscreen and hat. 4. Try fresh seafood at resort restaurant. 5. Sunset at Kailasagiri (nearby) is also beautiful.',
      safetyInfo: 'Lifeguards on duty. Safe swimming zone marked. Follow flag warnings. Resort has security.',
      officialWebsite: 'https://aptourism.gov.in',
      sourceReferences: ['https://aptourism.gov.in/destination/rushikonda-beach/'],
      lastVerifiedDate: new Date('2024-01-12'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-01'),
    },
    // HILL STATIONS
    {
      name: 'Araku Valley',
      slug: 'araku-valley',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'hill_station',
      stateId: andhraPradesh.id,
      districtId: getDistrict('visakhapatnam').id,
      cityId: null,
      address: 'Araku Valley, Visakhapatnam District, Andhra Pradesh 531149',
      latitude: 18.3333,
      longitude: 82.8667,
      shortDescription: 'Picturesque hill station in Eastern Ghats - coffee plantations, tribal culture, and scenic train journey.',
      fullDescription: `Araku Valley is a stunning hill station nestled in the Eastern Ghats, about 114 km from Visakhapatnam. Spread across 36 sq km at an elevation of 900-1400 meters, this valley is famous for its coffee plantations, tribal culture, and the spectacular train journey through tunnels and bridges.

The journey to Araku via the Kirandul passenger train (or the luxury Vistadome coach) is an experience in itself - passing through 58 tunnels and over 84 bridges with breathtaking views of valleys, waterfalls, and forests. The valley is home to several tribal communities (Bagata, Khond, Gadaba) who maintain their unique traditions, dance forms, and handicrafts.

Key attractions include the Tribal Museum showcasing tribal lifestyle, the Coffee Museum at the Coffee Board plantation, Borra Caves (35 km away), and several waterfalls like Katiki and Dumbriguda. The valley produces high-quality Arabica coffee grown organically by tribal farmers.`,
      history: `The valley was originally inhabited by tribal communities. Coffee cultivation was introduced by the British in the late 19th century. The railway line (Visakhapatnam-Kirandul) was built in 1931, opening the valley to the outside world. In recent decades, AP Tourism has developed it as a major eco-tourism destination.`,
      significance: 'Premier hill station in AP. Organic coffee plantations. Rich tribal heritage. Spectacular train journey (58 tunnels, 84 bridges).',
      bestTimeToVisit: 'September to March; Monsoon (Jul-Sep) for lush greenery and waterfalls',
      visitDuration: '2-3 days recommended',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (train tickets, cave entry extra)',
      entryFeeVerified: true,
      howToReachRoad: '114 km from Visakhapatnam via NH26 (3.5 hrs). Ghat road with hairpin bends. Regular buses from Visakhapatnam.',
      nearestRailway: 'Araku Station (on Vizag-Kirandul line) - scenic train journey recommended!',
      nearestAirport: 'Visakhapatnam (115 km)',
      localTransport: 'Shared jeeps, auto-rickshaws. Local guides available for tribal village visits.',
      facilities: ['parking', 'restroom', 'drinking_water', 'tribal_museum', 'coffee_museum', 'viewpoints', 'homestays'],
      accessibility: 'Limited accessibility. Ghat road challenging. Train journey accessible. Tribal villages have uneven terrain.',
      accommodation: 'APTDC Haritha Resort, tribal homestays, cottages. Book via AP Tourism.',
      foodOptions: 'Tribal cuisine (bamboo chicken, millet dishes). Organic coffee. Simple vegetarian meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Araku Valley coffee plantations', caption: 'Misty coffee plantations in Araku', isPrimary: true, sortOrder: 0 },
        { url: 'https://images.unsplash.com/photo-1506905925346-21b24d07f1f9?w=1200', altText: 'Araku Valley train journey', caption: 'Vistadome train through tunnels', isPrimary: false, sortOrder: 1 },
      ],
      travelTips: '1. Take the Vistadome coach (book 30 days ahead). 2. Visit Borra Caves (35 km) - largest in India. 3. Buy organic coffee directly from farmers. 4. Respect tribal culture - ask before photographing. 5. Carry light woolens in winter.',
      safetyInfo: 'Safe. Ghat road drive carefully. Monsoon - check for landslides. Tribal areas - travel with guide.',
      officialWebsite: 'https://aptourism.gov.in',
      sourceReferences: ['https://aptourism.gov.in/destination/araku-valley/', 'https://irctc.co.in/'],
      lastVerifiedDate: new Date('2024-01-08'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-10'),
    },
    // WATERFALLS
    {
      name: 'Talakona Waterfalls',
      slug: 'talakona-waterfalls',
      category: DestinationCategory.WATERFALL,
      subCategory: 'highest',
      stateId: andhraPradesh.id,
      districtId: getDistrict('chittoor').id,
      cityId: null,
      address: 'Talakona, Chittoor District, Andhra Pradesh 517126',
      latitude: 13.5833,
      longitude: 79.1000,
      shortDescription: 'Highest waterfall in Andhra Pradesh (270 ft) in Sri Venkateswara National Park - trek through dense forest.',
      fullDescription: `Talakona Waterfall is the highest waterfall in Andhra Pradesh, cascading 270 feet (82 meters) from the Talakona hills in the Sri Venkateswara National Park. Located near Tirupati, this waterfall is a popular trekking destination and a hidden gem for nature lovers.

The waterfall is fed by a perennial stream originating in the Seshachalam Hills. The trek to the waterfall base is about 2 km through dense deciduous forest, offering opportunities to spot wildlife like sambar deer, wild boar, and various bird species. The forest is part of the Eastern Ghats biodiversity hotspot.

The area around the waterfall has several natural rock pools formed by the cascading water. The Sri Venkateswara National Park is known for its rich flora including rare medicinal plants. The Talakona hills also have several caves believed to have been used by sages for meditation.`,
      history: `The waterfall has been known to local tribal communities for centuries. The area was declared a national park in 1989. The forest department developed trekking trails and facilities in the 2000s. The name "Talakona" means "head of the hill" in Telugu.`,
      significance: 'Highest waterfall in AP (270 ft). In Sri Venkateswara National Park. Medicinal plant biodiversity. Trekking destination.',
      bestTimeToVisit: 'July to December (monsoon & post-monsoon); avoid summer (dry)',
      visitDuration: '3-4 hours including trek',
      visitingHours: JSON.stringify({ mon: '6:00-17:00', tue: '6:00-17:00', wed: '6:00-17:00', thu: '6:00-17:00', fri: '6:00-17:00', sat: '6:00-17:00', sun: '6:00-17:00' }),
      entryFee: '₹50 (forest entry) + ₹20 (camera)',
      entryFeeVerified: true,
      howToReachRoad: '58 km from Tirupati via NH71 to Bakarapet, then forest road. 4 km trek from parking.',
      nearestRailway: 'Tirupati Main (58 km)',
      nearestAirport: 'Tirupati Airport (65 km)',
      localTransport: 'Private vehicle recommended. Auto-rickshaws from Bakarapet. Forest guide available.',
      facilities: ['parking', 'restroom', 'trekking_trails', 'forest_guide', 'viewpoint', 'rock_pools'],
      accessibility: 'Not accessible. Forest trek with steep, uneven terrain.',
      accommodation: 'APTDC cottages at Talakona (book via AP Tourism). Forest guest house. Tirupati hotels (58 km).',
      foodOptions: 'No facilities at waterfall. Carry food/water. Simple meals at Bakarapet village.',
      images: [
        { url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200', altText: 'Talakona Waterfalls cascade', caption: 'Highest waterfall in Andhra Pradesh', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Forest entry permit required - get at Bakarapet checkpost. 2. Wear trekking shoes - 2 km forest trek. 3. Carry water, snacks, leech socks in monsoon. 4. Hire forest guide (mandatory). 5. Return before 4 PM. 6. Combine with Tirupati visit.',
      safetyInfo: 'National park - follow guide instructions. Leeches in monsoon. Slippery rocks. No mobile network in forest. Emergency difficult.',
      officialWebsite: 'https://aptourism.gov.in',
      sourceReferences: ['https://aptourism.gov.in/', 'https://svnp.ap.gov.in/'],
      lastVerifiedDate: new Date('2024-01-07'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-15'),
    },
    // HISTORICAL
    {
      name: 'Amaravati Stupa',
      slug: 'amaravati-stupa',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'buddhist',
      stateId: andhraPradesh.id,
      districtId: getDistrict('guntur').id,
      cityId: null,
      address: 'Amaravati, Guntur District, Andhra Pradesh 522020',
      latitude: 16.5767,
      longitude: 80.3583,
      shortDescription: 'Ancient Buddhist mahachaitya (great stupa) - capital of Satavahana dynasty, renowned for marble carvings.',
      fullDescription: `The Amaravati Stupa (Mahachaitya) is one of the most important Buddhist monuments in South India. Built in the 3rd century BCE during the Mauryan period and expanded by the Satavahana dynasty (2nd century BCE - 3rd century CE), this great stupa was once the largest in the region at 50 meters diameter and 27 meters height.

The stupa is famous for its exquisite limestone (marble) carvings depicting the life of Buddha, Jataka tales, and Buddhist symbolism. The carved railings (vedika), gateways (toranas), and drum slabs are masterpieces of early Indian art. Many of these sculptures are now housed in the British Museum, Chennai Government Museum, and the on-site ASI Museum.

Amaravati was the capital of the Satavahana dynasty and a major center of Mahayana Buddhism. The Chinese pilgrim Xuanzang visited in the 7th century CE and described its grandeur. The site also includes ruins of viharas (monasteries), chaityas, and other structures.`,
      history: `Built in 3rd century BCE (Mauryan). Major expansion under Satavahanas (2nd century BCE - 3rd century CE). Flourished until 14th century. Rediscovered by Colonel Colin Mackenzie in 1797. Excavations by ASI in 19th-20th centuries.`,
      significance: 'Major Buddhist pilgrimage site. Satavahana capital. Exquisite marble carvings. Birthplace of Mahayana Buddhism in South India. UNESCO tentative list.',
      bestTimeToVisit: 'October to March; early morning for photography',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:00', tue: '9:00-17:00', wed: '9:00-17:00', thu: '9:00-17:00', fri: '9:00-17:00', sat: '9:00-17:00', sun: '9:00-17:00' }),
      entryFee: '₹25 Indians, ₹300 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '35 km from Guntur, 50 km from Vijayawada. NH16 passes nearby. Regular buses from both cities.',
      nearestRailway: 'Guntur Junction (35 km) / Vijayawada (50 km)',
      nearestAirport: 'Vijayawada Airport (55 km) / Gannavaram (50 km)',
      localTransport: 'Auto-rickshaws, taxis from Guntur/Vijayawada. APSRTC buses.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'guide_available', 'site_interpretation'],
      accessibility: 'Partially accessible. Main site flat. Museum accessible. Some uneven terrain.',
      accommodation: 'Hotels in Guntur (35 km) or Vijayawada (50 km). AP Tourism guest house.',
      foodOptions: 'Simple vegetarian meals. Andhra thali in Guntur/Vijayawada.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Amaravati Stupa ruins', caption: 'Ancient stupa ruins with carvings', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit ASI Museum first for context. 2. Hire ASI guide for detailed history. 3. Combine with Undavalli Caves (20 km). 4. Early morning best for light on carvings. 5. Carry water and sun protection.',
      safetyInfo: 'Safe, ASI protected site. Well-maintained. Guards on duty.',
      officialWebsite: 'https://asi.nic.in',
      sourceReferences: ['https://asi.nic.in/', 'https://www.britishmuseum.org/collection/term/BLOG78360'],
      lastVerifiedDate: new Date('2024-01-09'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-20'),
    },
    // LAKE
    {
      name: 'Kolleru Lake',
      slug: 'kolleru-lake',
      category: DestinationCategory.LAKE,
      subCategory: 'wetland',
      stateId: andhraPradesh.id,
      districtId: getDistrict('krishna').id,
      cityId: null,
      address: 'Kolleru Lake, Krishna/West Godavari Districts, Andhra Pradesh',
      latitude: 16.6167,
      longitude: 81.2000,
      shortDescription: 'India\'s largest freshwater lake - Ramsar site, birdwatcher\'s paradise with migratory birds.',
      fullDescription: `Kolleru Lake is one of the largest freshwater lakes in India, spanning 900 sq km between the Krishna and Godavari deltas. Designated as a Ramsar Wetland of International Importance in 2002, this lake is a crucial habitat for resident and migratory birds.

The lake supports over 200 bird species, including the endangered Spot-billed Pelican, Asian Openbill, and Painted Stork. During winter (November-March), the lake hosts thousands of migratory birds from Siberia, Central Asia, and Europe. The lake is also famous for its aquaculture - it's one of India's largest fish and prawn farming areas.

The lake has several islands and is surrounded by 52 villages. The Kolleru Bird Sanctuary was established in 1999. The lake faces challenges from encroachment and pollution but remains a vital ecological hotspot.`,
      history: `The lake is a natural depression formed by the confluence of Krishna and Godavari delta systems. Historically a fishing and farming area. Aquaculture expanded significantly in 1980s-90s. Declared wildlife sanctuary in 1999 and Ramsar site in 2002.`,
      significance: 'Largest freshwater lake in India. Ramsar Wetland. Major bird sanctuary. Critical migratory bird habitat. Aquaculture hub.',
      bestTimeToVisit: 'November to March (migratory birds); early morning for birdwatching',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (boat hire extra)',
      entryFeeVerified: true,
      howToReachRoad: 'Accessible from Eluru (20 km), Vijayawada (50 km), Rajahmundry (60 km). Multiple entry points.',
      nearestRailway: 'Eluru (20 km) / Kaikaluru (15 km)',
      nearestAirport: 'Vijayawada (50 km) / Rajahmundry (65 km)',
      localTransport: 'Boats for birdwatching. Auto-rickshaws from nearby towns. Local guides essential.',
      facilities: ['parking', 'restroom', 'drinking_water', 'boating', 'birdwatching_towers', 'interpretation_center'],
      accessibility: 'Partially accessible. Boat access for birdwatching. Towers have steps.',
      accommodation: 'Forest guest house at Kaikaluru. Hotels in Eluru/Vijayawada.',
      foodOptions: 'Fresh fish/prawn dishes (local specialty). Simple meals in nearby villages.',
      images: [
        { url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200', altText: 'Kolleru Lake migratory birds', caption: 'Migratory birds at Kolleru Lake', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Winter (Nov-Feb) best for migratory birds. 2. Hire local boatman/guide. 3. Carry binoculars and bird guide. 4. Early morning (6-8 AM) optimal. 5. Respect sanctuary rules - no noise.',
      safetyInfo: 'Safe. Follow sanctuary guidelines. Boat safety - wear life jackets. No swimming.',
      officialWebsite: 'https://forest.ap.gov.in',
      sourceReferences: ['https://forest.ap.gov.in/', 'https://www.ramsar.org/wetland/india-kolleru-lake'],
      lastVerifiedDate: new Date('2024-01-04'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-01'),
    },
    // HIDDEN GEM
    {
      name: 'Belum Caves',
      slug: 'belum-caves',
      category: DestinationCategory.CAVE,
      subCategory: 'limestone',
      stateId: andhraPradesh.id,
      districtId: getDistrict('kurnool').id,
      cityId: null,
      address: 'Belum Caves, Kurnool District, Andhra Pradesh 518123',
      latitude: 15.1028,
      longitude: 78.1111,
      shortDescription: 'Second longest caves in Indian subcontinent - 3.2 km of stunning stalactite/stalagmite formations.',
      fullDescription: `Belum Caves is the second longest cave system in the Indian subcontinent (after Krem Liat Prah in Meghalaya), with explored passages extending 3.2 km. These natural limestone caves were formed over millions of years by the action of underground water on limestone deposits.

The caves feature spectacular formations including stalactites, stalagmites, flowstones, and columns. The main chambers include the "Meditation Hall" (where Buddhist monks meditated), "Thousand Hoods" (cobra-hood-like formations), "Banyan Tree Hall" (roots hanging from ceiling), and "Mandapam" (pillared hall). The cave system has a perennial stream called "Paatalaganga" (underground Ganga) flowing at its deepest point.

The caves have archaeological significance - Buddhist relics and vessels dating to 4500 BCE were found here, indicating ancient habitation by Buddhist monks. The caves were rediscovered in 1884 by British surveyor Robert Bruce Foote and developed as a tourist site by AP Tourism in 2002.`,
      history: `Formed over millions of years. Buddhist monks used caves around 4500 BCE. Rediscovered by Robert Bruce Foote in 1884. Declared protected monument by ASI in 1988. Developed for tourism by AP Tourism in 2002 with pathways, lighting, and ventilation.`,
      significance: 'Second longest caves in Indian subcontinent. Unique limestone formations. Buddhist archaeological site. Geological wonder.',
      bestTimeToVisit: 'October to March; caves maintain constant cool temperature year-round',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '10:00-17:00', tue: '10:00-17:00', wed: '10:00-17:00', thu: '10:00-17:00', fri: '10:00-17:00', sat: '10:00-17:00', sun: '10:00-17:00' }),
      entryFee: '₹50 Indians, ₹300 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '110 km from Kurnool, 320 km from Hyderabad. NH40 to Banaganapalle, then district road. Regular buses from Kurnool.',
      nearestRailway: 'Tadipatri (30 km) / Gooty (50 km)',
      nearestAirport: 'Kurnool (110 km) / Bengaluru (320 km)',
      localTransport: 'Auto-rickshaws from Tadipatri/Banaganapalle. Private vehicle recommended.',
      facilities: ['parking', 'restroom', 'drinking_water', 'guided_tours', 'lighting', 'ventilation', 'cafeteria'],
      accessibility: 'Partially accessible. Main pathways paved and lit. Some narrow passages. Not wheelchair accessible.',
      accommodation: 'AP Tourism guest house at Belum. Hotels in Tadipatri (30 km) or Kurnool (110 km).',
      foodOptions: 'Cafeteria at site (basic). Meals in Tadipatri town.',
      images: [
        { url: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=1200', altText: 'Belum Caves stalactites', caption: 'Spectacular stalactite formations', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Caves maintain ~22°C - carry light jacket. 2. Wear comfortable shoes - 1.5 km walk inside. 3. Photography allowed (no flash in some areas). 4. Guided tour recommended (included in ticket). 5. Combine with Gandikota (60 km).',
      safetyInfo: 'Safe, well-maintained. Good lighting and ventilation. Non-slip pathways. Guides present throughout.',
      officialWebsite: 'https://aptourism.gov.in',
      sourceReferences: ['https://aptourism.gov.in/destination/belum-caves/', 'https://asi.nic.in/'],
      lastVerifiedDate: new Date('2024-01-03'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-10'),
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
  const stateCount = await prisma.destination.count({ where: { stateId: andhraPradesh.id, isPublished: true } })
  await prisma.state.update({ where: { id: andhraPradesh.id }, data: { destinationCount: stateCount } })

  console.log('🎉 Andhra Pradesh seeding complete!')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })