import { PrismaClient, DestinationCategory, VerificationStatus, StateType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Rajasthan data...')
  
  const india = await prisma.country.findUnique({ where: { code: 'IN' } })
  if (!india) throw new Error('India not found')

  const rajasthan = await prisma.state.upsert({
    where: { slug: 'rajasthan' },
    update: {},
    create: {
      name: 'Rajasthan',
      slug: 'rajasthan',
      code: 'RJ',
      type: StateType.STATE,
      countryId: india.id,
      description: 'Rajasthan, the "Land of Kings," is India\'s largest state by area, a land of majestic forts, opulent palaces, golden deserts, and vibrant culture. From the Pink City of Jaipur to the Blue City of Jodhpur, from the Golden City of Jaisalmer to the Lake City of Udaipur, every city tells a tale of Rajput valor and royal grandeur.',
      shortIntro: 'Land of Kings - majestic forts, opulent palaces, golden deserts, vibrant culture.',
      heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200',
      destinationCount: 0,
      isLaunched: true,
      sortOrder: 7,
    },
  })

  const districtsData = [
    { name: 'Ajmer', slug: 'ajmer', lat: 26.4499, lng: 74.6399 },
    { name: 'Alwar', slug: 'alwar', lat: 27.5530, lng: 76.6346 },
    { name: 'Banswara', slug: 'banswara', lat: 23.5500, lng: 74.4500 },
    { name: 'Baran', slug: 'baran', lat: 25.0950, lng: 76.5100 },
    { name: 'Barmer', slug: 'barmer', lat: 25.7500, lng: 71.4167 },
    { name: 'Bharatpur', slug: 'bharatpur', lat: 27.2159, lng: 77.4877 },
    { name: 'Bhilwara', slug: 'bhilwara', lat: 25.3459, lng: 74.6299 },
    { name: 'Bikaner', slug: 'bikaner', lat: 28.0229, lng: 73.3119 },
    { name: 'Bundi', slug: 'bundi', lat: 25.4400, lng: 75.6400 },
    { name: 'Chittorgarh', slug: 'chittorgarh', lat: 24.8887, lng: 74.6269 },
    { name: 'Churu', slug: 'churu', lat: 28.3000, lng: 74.9667 },
    { name: 'Dausa', slug: 'dausa', lat: 26.8800, lng: 76.3300 },
    { name: 'Dholpur', slug: 'dholpur', lat: 26.6900, lng: 77.8800 },
    { name: 'Dungarpur', slug: 'dungarpur', lat: 23.8400, lng: 73.7100 },
    { name: 'Hanumangarh', slug: 'hanumangarh', lat: 29.5800, lng: 74.3300 },
    { name: 'Jaipur', slug: 'jaipur', lat: 26.9124, lng: 75.7873 },
    { name: 'Jaisalmer', slug: 'jaisalmer', lat: 26.9157, lng: 70.9083 },
    { name: 'Jalore', slug: 'jalore', lat: 25.3400, lng: 72.6200 },
    { name: 'Jhalawar', slug: 'jhalawar', lat: 24.5900, lng: 76.1500 },
    { name: 'Jhunjhunu', slug: 'jhunjhunu', lat: 28.1300, lng: 75.4000 },
    { name: 'Jodhpur', slug: 'jodhpur', lat: 26.2389, lng: 73.0243 },
    { name: 'Karauli', slug: 'karauli', lat: 26.5000, lng: 77.0200 },
    { name: 'Kota', slug: 'kota', lat: 25.2138, lng: 75.8648 },
    { name: 'Nagaur', slug: 'nagaur', lat: 27.2000, lng: 73.7300 },
    { name: 'Pali', slug: 'pali', lat: 25.7700, lng: 73.3300 },
    { name: 'Pratapgarh', slug: 'pratapgarh', lat: 24.0300, lng: 74.7800 },
    { name: 'Rajsamand', slug: 'rajsamand', lat: 25.0700, lng: 73.8800 },
    { name: 'Sawai Madhopur', slug: 'sawai-madhopur', lat: 26.0200, lng: 76.3500 },
    { name: 'Sikar', slug: 'sikar', lat: 27.6100, lng: 75.1400 },
    { name: 'Sirohi', slug: 'sirohi', lat: 24.8800, lng: 72.8600 },
    { name: 'Sri Ganganagar', slug: 'sri-ganganagar', lat: 29.9100, lng: 73.8800 },
    { name: 'Tonk', slug: 'tonk', lat: 26.1600, lng: 75.7900 },
    { name: 'Udaipur', slug: 'udaipur', lat: 24.5854, lng: 73.7125 },
  ]

  const districts: Array<{ id: string; name: string; slug: string; stateId: string; latitude: number | null; longitude: number | null }> = []
  for (const d of districtsData) {
    const district = await prisma.district.upsert({
      where: { stateId_slug: { stateId: rajasthan.id, slug: d.slug } },
      update: {},
      create: { name: d.name, slug: d.slug, stateId: rajasthan.id, latitude: d.lat, longitude: d.lng, destinationCount: 0 },
    })
    districts.push(district)
  }
  console.log(`✅ Created ${districts.length} districts`)

  const getDistrict = (slug: string) => districts.find(d => d.slug === slug)!

  const citiesData = [
    { name: 'Jaipur', slug: 'jaipur', districtSlug: 'jaipur', lat: 26.9124, lng: 75.7873 },
    { name: 'Jodhpur', slug: 'jodhpur', districtSlug: 'jodhpur', lat: 26.2389, lng: 73.0243 },
    { name: 'Udaipur', slug: 'udaipur', districtSlug: 'udaipur', lat: 24.5854, lng: 73.7125 },
    { name: 'Jaisalmer', slug: 'jaisalmer', districtSlug: 'jaisalmer', lat: 26.9157, lng: 70.9083 },
    { name: 'Bikaner', slug: 'bikaner', districtSlug: 'bikaner', lat: 28.0229, lng: 73.3119 },
    { name: 'Kota', slug: 'kota', districtSlug: 'kota', lat: 25.2138, lng: 75.8648 },
    { name: 'Ajmer', slug: 'ajmer', districtSlug: 'ajmer', lat: 26.4499, lng: 74.6399 },
    { name: 'Bikaner', slug: 'bikaner', districtSlug: 'bikaner', lat: 28.0229, lng: 73.3119 },
    { name: 'Bharatpur', slug: 'bharatpur', districtSlug: 'bharatpur', lat: 27.2159, lng: 77.4877 },
    { name: 'Alwar', slug: 'alwar', districtSlug: 'alwar', lat: 27.5530, lng: 76.6346 },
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
    // JAIPUR - AMER FORT
    {
      name: 'Amer Fort',
      slug: 'amer-fort',
      category: DestinationCategory.FORT,
      subCategory: 'hill_fort',
      stateId: rajasthan.id,
      districtId: getDistrict('jaipur').id,
      cityId: getCity('jaipur')?.id,
      address: 'Amer Fort, Jaipur, Rajasthan 302001',
      latitude: 26.9855,
      longitude: 75.8513,
      shortDescription: 'Majestic hill fort overlooking Maota Lake - stunning Rajput architecture, Sheesh Mahal, elephant rides, and Sound & Light show.',
      fullDescription: `Amer Fort (Amber Fort), perched on a hill overlooking Maota Lake, is one of Rajasthan's most magnificent forts and a UNESCO World Heritage Site (Hill Forts of Rajasthan). Built by Raja Man Singh I in 1592 and expanded by successive rulers, this massive fort-palace complex showcases the finest Rajput architecture blended with Mughal influences.

The fort's four main sections - Jaleb Chowk (main courtyard), Diwan-e-Aam (Hall of Public Audience), Diwan-e-Khas (Hall of Private Audience), and the Zenana (women's quarters) - showcase stunning architecture. The highlight is the Sheesh Mahal (Mirror Palace) with its walls and ceilings covered in intricate mirror work and colored glass. The Sukh Niwas (Hall of Pleasure) has a unique cooling system with water channels.

The fort offers elephant rides up the ramp (controversial but popular), jeep rides, and a spectacular Sound & Light show in the evening narrating the fort's history. The fort's strategic location, massive walls, and panoramic views of the Aravalli Hills and Maota Lake make it unforgettable.`,
      history: `Built 1592 by Raja Man Singh I (Akbar's general). Expanded by Jai Singh I, II. Capital until 1727 (moved to Jaipur). UNESCO 2013 (Hill Forts of Rajasthan). Never conquered.`,
      significance: 'UNESCO World Heritage. Hill Forts of Rajasthan. Sheesh Mahal (Mirror Palace). Elephant rides. Maota Lake views. Rajput-Mughal architecture fusion.',
      bestTimeToVisit: 'October to March; evening for Sound & Light show',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '8:00-17:30', tue: '8:00-17:30', wed: '8:00-17:30', thu: '8:00-17:30', fri: '8:00-17:30', sat: '8:00-17:30', sun: '8:00-17:30' }),
      entryFee: '₹100 Indians, ₹500 Foreigners (composite); Elephant ride ₹1,100; Sound & Light ₹200',
      entryFeeVerified: true,
      howToReachRoad: '11 km from Jaipur city center. NH21 passes nearby. Taxis, buses, auto-rickshaws.',
      nearestRailway: 'Jaipur Junction (11 km)',
      nearestAirport: 'Jaipur International Airport (20 km)',
      localTransport: 'Elephant ride, jeep, taxi, auto-rickshaw. Walk up (steep).',
      facilities: ['parking', 'restroom', 'drinking_water', 'elephant_rides', 'jeep_rides', 'sound_light_show', 'cafeteria', 'souvenir_shop', 'guide_available'],
      accessibility: 'Partially accessible. Jeep available. Main pathways paved. Some areas have steep steps. Sheesh Mahal accessible.',
      accommodation: 'Hotels in Jaipur. Heritage hotels (Rambagh Palace, Samode). Budget options.',
      foodOptions: 'Rajasthani thali (dal baati churma), laal maas, ghevar. Fort cafes. Jaipur for more.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Amer Fort Jaipur', caption: 'Majestic Amer Fort overlooking Maota Lake', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit early morning (8 AM) to avoid crowds/heat. 2. Evening Sound & Light show (English/Hindi). 3. Avoid elephant rides (ethical concerns) - take jeep. 4. Hire guide for history. 5. Carry water, sunscreen. 6. Combine with Jaigarh, Nahargarh forts.',
      safetyInfo: 'Safe. Well-maintained. Elephant rides - safety concerns. Steps steep. Monsoon - slippery. Emergency: Jaipur hospital.',
      officialWebsite: 'https://amerfort.org',
      sourceReferences: ['https://whc.unesco.org/en/list/247/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-15'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-01'),
    },
    // JAIPUR - HAWA MAHAL
    {
      name: 'Hawa Mahal',
      slug: 'hawa-mahal',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'palace',
      stateId: rajasthan.id,
      districtId: getDistrict('jaipur').id,
      cityId: getCity('jaipur')?.id,
      address: 'Hawa Mahal, Jaipur, Rajasthan 302002',
      latitude: 26.9239,
      longitude: 75.8267,
      shortDescription: 'Palace of Winds - iconic 5-story pink sandstone facade with 953 jharokhas (lattice windows) for royal ladies to observe street life unseen.',
      fullDescription: `Hawa Mahal (Palace of Winds) is Jaipur's most iconic landmark - a stunning 5-story pink sandstone palace with 953 intricately carved jharokhas (small lattice windows) resembling a honeycomb. Built in 1799 by Maharaja Sawai Pratap Singh, this architectural marvel was designed so royal ladies could observe street festivals and daily life without being seen (purdah system).

The palace's unique façade resembles the crown of Lord Krishna. The 953 jharokhas allow cool air to circulate (venturi effect), keeping the palace naturally air-conditioned - hence "Hawa Mahal" (Palace of Winds). The structure is only one room wide in most parts, with no foundation, leaning at 87 degrees.

The top three floors are single-room width, while the bottom two have courtyards. The palace connects to the City Palace complex. The small museum inside displays relics and miniature paintings. The view from the top offers panoramic views of Jantar Mantar, City Palace, and Sireh Deori Bazaar.`,
      history: `Built 1799 by Maharaja Sawai Pratap Singh. Architect Lal Chand Ustad. Inspired by Khetri Mahal. Purdah system for royal ladies. Pink sandstone - Jaipur's signature. Never a residential palace.`,
      significance: 'Jaipur\'s iconic landmark. 953 jharokhas. Natural AC (venturi effect). Pink sandstone architecture. Purdah system architecture. No foundation - leans 87°. City Palace complex.',
      bestTimeToVisit: 'October to March; early morning for photography',
      visitDuration: '1-2 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:00', tue: '9:00-17:00', wed: '9:00-17:00', thu: '9:00-17:00', fri: '9:00-17:00', sat: '9:00-17:00', sun: '9:00-17:00' }),
      entryFee: '₹50 Indians, ₹200 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: 'Jaipur city center, Badi Chaupar. Walking distance from City Palace, Jantar Mantar.',
      nearestRailway: 'Jaipur Junction (4 km)',
      nearestAirport: 'Jaipur International Airport (12 km)',
      localTransport: 'Auto-rickshaws, taxis, cycle-rickshaws, metro (Chandpole station). Walking from City Palace.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'viewpoint', 'souvenir_shop', 'guide_available'],
      accessibility: 'Partially accessible. Ground floor accessible. Upper floors - steep narrow stairs. No elevator.',
      accommodation: 'Hotels in Jaipur. Heritage (Rambagh, Samode). Budget near Hawa Mahal.',
      foodOptions: 'Rajasthani street food (pyaaz kachori, ghevar). Bapu Bazaar, Johari Bazaar nearby.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Hawa Mahal facade', caption: 'Iconic 953-window pink sandstone façade', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Early morning (9 AM) for best light, fewer crowds. 2. View from across street (cafe rooftops). 3. Combine with City Palace, Jantar Mantar (walking distance). 4. Shop at Bapu/Johari Bazaar. 5. Carry water.',
      safetyInfo: 'Safe. Crowded area. Stairs steep/narrow. Pickpockets in bazaars. Emergency: Jaipur hospital.',
      officialWebsite: 'https://hawamahal.org',
      sourceReferences: ['https://hawamahal.org/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-14'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-05'),
    },
    // UDAIPUR - CITY PALACE
    {
      name: 'Udaipur City Palace',
      slug: 'udaipur-city-palace',
      category: DestinationCategory.PALACE,
      subCategory: 'royal',
      stateId: rajasthan.id,
      districtId: getDistrict('udaipur').id,
      cityId: getCity('udaipur')?.id,
      address: 'City Palace, Udaipur, Rajasthan 313001',
      latitude: 24.5761,
      longitude: 73.6837,
      shortDescription: 'Largest palace complex in Rajasthan - 11 palaces on Lake Pichola, stunning marble work, mirror work, and royal museum overlooking the lake.',
      fullDescription: `The Udaipur City Palace, towering over Lake Pichola, is the largest palace complex in Rajasthan and one of India's most magnificent. Built over 400 years (1559 onwards) by successive Maharanas of Mewar, this massive complex comprises 11 individual palaces, courtyards, gardens, and museums, all blending seamlessly.

The palace's architecture is a stunning fusion of Rajasthani, Mughal, European, and Chinese styles. Key highlights include the Mor Chowk (Peacock Courtyard) with glass mosaic peacocks, the Sheesh Mahal (Mirror Palace), the Moti Mahal (Pearl Palace) with mirror work, the Zenana Mahal (Queen's Palace), and the Crystal Gallery with rare crystal items.

The palace museum displays royal weapons, paintings, photographs, and the famous silver collection. The palace offers breathtaking views of Lake Pichola, Jag Mandir, Jag Niwas (Lake Palace Hotel), and the Aravalli Hills. The Sound & Light show (evening) narrates Mewar's glorious history.`,
      history: `Founded 1559 by Maharana Udai Singh II. Expanded over 400 years by 22 Maharanas. Mewar dynasty - never conquered by Mughals. Largest palace complex in Rajasthan. Lake Pichola setting.`,
      significance: 'Largest palace complex in Rajasthan. Lake Pichola setting. 11 palaces. Mor Chowk peacock mosaics. Crystal Gallery. Mewar history museum. Never conquered dynasty.',
      bestTimeToVisit: 'October to March; evening for Sound & Light show',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '9:30-17:30', tue: '9:30-17:30', wed: '9:30-17:30', thu: '9:30-17:30', fri: '9:30-17:30', sat: '9:30-17:30', sun: '9:30-17:30' }),
      entryFee: '₹300 Indians, ₹500 Foreigners (composite); Camera ₹200; Sound & Light ₹100',
      entryFeeVerified: true,
      howToReachRoad: 'Udaipur city center, Lake Pichola. 260 km from Ahmedabad. 400 km from Jaipur. Good rail/air connectivity.',
      nearestRailway: 'Udaipur City (3 km)',
      nearestAirport: 'Maharana Pratap Airport (22 km)',
      localTransport: 'Auto-rickshaws, taxis, tongas, boats on Lake Pichola.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'crystal_gallery', 'sound_light_show', 'boat_rides', 'cafeteria', 'souvenir_shop', 'guide_available'],
      accessibility: 'Partially accessible. Ground floor accessible. Upper floors - stairs. Boat rides accessible. Ramps at some entrances.',
      accommodation: 'Lake Palace (Taj), heritage hotels (Shiv Niwas, Fateh Prakash), budget. Lake view rooms premium.',
      foodOptions: 'Rajasthani thali, dal baati churma, laal maas. Palace restaurants. Lake view dining.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Udaipur City Palace Lake Pichola', caption: 'Majestic City Palace overlooking Lake Pichola', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Boat ride on Lake Pichola (Jag Mandir, Lake Palace). 2. Evening Sound & Light show. 3. Crystal Gallery unique. 3. Jag Mandir island palace visit. 4. Sunset from palace balconies. 4. Vintage car museum. 5. Carry water.',
      safetyInfo: 'Safe. Well-managed. Crowded weekends. Boat rides safe. Emergency: Udaipur hospital.',
      officialWebsite: 'https://citypalaceudaipur.org',
      sourceReferences: ['https://citypalaceudaipur.org/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-13'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-10'),
    },
    // JAISALMER FORT
    {
      name: 'Jaisalmer Fort (Sonar Quila)',
      slug: 'jaisalmer-fort',
      category: DestinationCategory.FORT,
      subCategory: 'living_fort',
      stateId: rajasthan.id,
      districtId: getDistrict('jaisalmer').id,
      cityId: getCity('jaisalmer')?.id,
      address: 'Jaisalmer Fort, Jaisalmer, Rajasthan 345001',
      latitude: 26.9157,
      longitude: 70.9083,
      shortDescription: 'Golden Fortress - UNESCO living fort in Thar Desert, 99 bastions, Jain temples, havelis, and 3,000 residents within golden sandstone walls.',
      fullDescription: `Jaisalmer Fort (Sonar Quila - Golden Fortress), rising like a mirage from the Thar Desert, is one of the world's few "living forts" - a UNESCO World Heritage Site where 3,000+ residents still live within its golden sandstone walls. Built in 1156 by Rawal Jaisal, this massive fort crowns Trikuta Hill with 99 bastions and massive yellow sandstone walls that glow honey-gold at sunset.

The fort's labyrinthine lanes house 7 Jain temples (12th-16th century) with exquisite marble carvings, the Raj Mahal (Royal Palace), the Laxminath Temple, and numerous intricately carved havelis (merchant mansions) like Patwon Ki Haveli, Salim Singh Ki Haveli, and Nathmal Ki Haveli. The fort's massive gates (Ganesh Pol, Suraj Pol, Bhoota Pol, Hawa Pol) and winding lanes create a living museum.

Unlike most forts, Jaisalmer Fort is a thriving community with shops, hotels, restaurants, and homes within its walls. The Desert Festival (January/February) brings the fort alive with camel races, folk music, and turban-tying competitions. The sunset from the fort walls over the Thar Desert is unforgettable.`,
      history: `Founded 1156 by Rawal Jaisal. Bhati Rajput capital. Strategic Silk Road location. Never conquered. "Living fort" - 3000+ residents. UNESCO 2013 (Hill Forts of Rajasthan).`,
      significance: 'UNESCO World Heritage. Living fort (3000+ residents). Golden sandstone (Sonar Quila). 99 bastions. 7 Jain temples. Desert setting. Silk Road history. Desert Festival.',
      bestTimeToVisit: 'October to March; Desert Festival (Jan/Feb); avoid summer (extreme heat)',
      visitDuration: 'Full day (fort + havelis + temples)',
      visitingHours: JSON.stringify({ mon: '9:00-18:00', tue: '9:00-18:00', wed: '9:00-18:00', thu: '9:00-18:00', fri: '9:00-18:00', sat: '9:00-18:00', sun: '9:00-18:00' }),
      entryFee: 'Free (palace museum ₹100 Indians, ₹300 Foreigners)',
      entryFeeVerified: true,
      howToReachRoad: '600 km from Jaipur via NH11. 280 km from Jodhpur. 500 km from Ahmedabad. Rail/air to Jaisalmer.',
      nearestRailway: 'Jaisalmer (2 km)',
      nearestAirport: 'Jaisalmer Airport (17 km) / Jodhpur (280 km)',
      localTransport: 'Auto-rickshaws, camel safaris, walking (fort lanes narrow).',
      facilities: ['parking', 'restroom', 'drinking_water', 'jain_temples', 'havelis', 'palace_museum', 'rooftop_cafes', 'souvenir_shops', 'guide_available'],
      accessibility: 'Limited. Narrow lanes, steps, uneven surfaces. No vehicles inside. Some areas accessible.',
      accommodation: 'Heritage hotels inside fort. Desert camps (Sam Dunes 40 km). Budget in town.',
      foodOptions: 'Rajasthani (ker sangri, dal baati). Rooftop cafes with fort views. Bhang lassi (licensed).',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Jaisalmer Fort golden walls', caption: 'Golden Fortress at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Stay inside fort for authentic experience. 2. Sunset from ramparts. 3. Jain temples (open 12-12). 3. Patwon Ki Haveli cluster. 4. Camel safari to Sam Dunes (40 km). 5. Desert Festival Jan/Feb. 6. Carry water, sunscreen.',
      safetyInfo: 'Safe. Narrow lanes - watch steps. Heat extreme summer. Monsoon rare. Emergency: Jaisalmer hospital.',
      officialWebsite: 'https://jaisalmerfort.org',
      sourceReferences: ['https://whc.unesco.org/en/list/247/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-12'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-15'),
    },
    // JODHPUR MEHRANGARH FORT
    {
      name: 'Mehrangarh Fort',
      slug: 'mehrangarh-fort',
      category: DestinationCategory.FORT,
      subCategory: 'hill_fort',
      stateId: rajasthan.id,
      districtId: getDistrict('jodhpur').id,
      cityId: getCity('jodhpur')?.id,
      address: 'Mehrangarh Fort, Jodhpur, Rajasthan 342001',
      latitude: 26.2984,
      longitude: 73.0183,
      shortDescription: 'Citadel of the Sun - imposing 15th century fort on 125m cliff, palaces, museums, ziplining, and Blue City panoramic views.',
      fullDescription: `Mehrangarh Fort, the "Citadel of the Sun," rises 125 meters above the Blue City of Jodhpur on a perpendicular cliff, one of India's largest and most formidable forts. Founded in 1459 by Rao Jodha, this impregnable fort has never been conquered, with walls up to 36 meters high and 21 meters wide.

The fort's seven gates (Jai Pol, Fateh Pol, Dedh Kamgra Pol, Loha Pol) bear battle scars. Inside, the palace complex includes Moti Mahal (Pearl Palace), Phool Mahal (Flower Palace), Sheesh Mahal (Mirror Palace), and Takhat Vilas. The museum houses an exceptional collection of palanquins, howdahs, royal cradles, miniatures, weapons, and textiles.

Adventure seekers can zipline across the fort's walls (Flying Fox). The Chamunda Mataji Temple at the fort's edge is revered. The panoramic views of the Blue City (Brahmin houses painted blue) and the Thar Desert are spectacular. The fort hosts the Rajasthan International Folk Festival (October) and World Sacred Spirit Festival (February).`,
      history: `Founded 1459 by Rao Jodha. Capital of Marwar. Never conquered. Expanded by successive rulers. Jaswant Thada (1899) nearby. Museum established 1972. Flying Fox zipline 2010s.`,
      significance: 'Citadel of the Sun. Never conquered. Blue City views. Museum - palanquins, howdahs. Ziplining (Flying Fox). Folk festivals. Rajput military architecture.',
      bestTimeToVisit: 'October to March; RIFF (Oct), WSSF (Feb) for festivals',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:00', tue: '9:00-17:00', wed: '9:00-17:00', thu: '9:00-17:00', fri: '9:00-17:00', sat: '9:00-17:00', sun: '9:00-17:00' }),
      entryFee: '₹100 Indians, ₹600 Foreigners; Zipline ₹1,500+',
      entryFeeVerified: true,
      howToReachRoad: 'Jodhpur city center. 330 km from Jaipur. 250 km from Udaipur. Good rail/air connectivity.',
      nearestRailway: 'Jodhpur Junction (5 km)',
      nearestAirport: 'Jodhpur Airport (5 km)',
      localTransport: 'Auto-rickshaws, taxis, tongas. Elevator to fort (₹50). Walking up steep.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'zipline', 'cafeteria', 'souvenir_shop', 'guide_available', 'elevator', 'temple'],
      accessibility: 'Elevator available (₹50). Museum accessible. Palace areas - stairs. Zipline - weight/health restrictions.',
      accommodation: 'Heritage hotels (Umaid Bhawan, Raas), budget in Blue City. Rooftop restaurants.',
      foodOptions: 'Rajasthani (mirchi bada, mawa kachori, makhaniya lassi). Blue City rooftop dining.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Mehrangarh Fort Jodhpur', caption: 'Imposing Mehrangarh over Blue City', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Take elevator up, walk down. 2. Audio guide excellent. 3. Zipline for adventure. 3. Jaswant Thada (white marble memorial) nearby. 4. Blue City walk - narrow lanes. 5. Sunset from ramparts. 6. Carry water.',
      safetyInfo: 'Safe. Elevator safe. Steps steep. Zipline - health restrictions. Emergency: Jodhpur hospital.',
      officialWebsite: 'https://mehrangarh.org',
      sourceReferences: ['https://mehrangarh.org/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-11'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-20'),
    },
    // PUSHKAR
    {
      name: 'Pushkar',
      slug: 'pushkar',
      category: DestinationCategory.TEMPLE,
      subCategory: 'brahma',
      stateId: rajasthan.id,
      districtId: getDistrict('ajmer').id,
      cityId: null,
      address: 'Pushkar, Ajmer District, Rajasthan 305022',
      latitude: 26.4900,
      longitude: 74.5500,
      shortDescription: 'Sacred lake town - only Brahma temple in world, 52 ghats, Pushkar Camel Fair, and spiritual hippie vibe.',
      fullDescription: `Pushkar, one of India's oldest cities, is a sacred lake town centered around the Pushkar Lake with 52 ghats. The town is famous for the world's only temple dedicated to Lord Brahma (Jagatpita Brahma Mandir) - the creator in the Hindu trinity. The red-spired temple with its silver turtle and marble floors is a unique pilgrimage site.

Pushkar Lake, surrounded by 52 bathing ghats, is believed to have been created by Lord Brahma himself. The annual Pushkar Camel Fair (November, Kartik Purnima) transforms the town into a vibrant carnival with 50,000+ camels, cattle trading, folk performances, and competitions.

The town has a unique spiritual-hippie vibe with numerous cafes, yoga centers, and Israeli restaurants catering to international travelers. The Savitri Temple atop Ratnagiri Hill (ropeway/cable car) offers panoramic views. The annual Pushkar Camel Fair (November) is one of the world's largest livestock fairs.`,
      history: `Ancient (Mahabharata mention). Brahma temple - only one in world. Pushkar Lake - 52 ghats. Camel Fair since 1900s. Hippie trail 1970s. Spiritual tourism hub.`,
      significance: 'Only Brahma temple in world. Pushkar Lake (52 ghats). Camel Fair (world\'s largest). Hippie/spiritual vibe. 400+ temples. Rose gardens.',
      bestTimeToVisit: 'October to March; Camel Fair (Nov, Kartik Purnima) - world\'s largest',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '5:00-21:00', tue: '5:00-21:00', wed: '5:00-21:00', thu: '5:00-21:00', fri: '5:00-21:00', sat: '5:00-21:00', sun: '5:00-21:00' }),
      entryFee: 'Free (temple); Camel Fair free entry',
      entryFeeVerified: true,
      howToReachRoad: '15 km from Ajmer. 150 km from Jaipur. 400 km from Delhi. Good road/rail connectivity.',
      nearestRailway: 'Ajmer Junction (15 km)',
      nearestAirport: 'Jaipur (150 km) / Kishangarh (40 km)',
      localTransport: 'Auto-rickshaws, cycle-rickshaws, camel carts, walking. Ropeway to Savitri Temple.',
      facilities: ['parking', 'restroom', 'drinking_water', 'brahma_temple', 'lake_ghats', 'camel_fair', 'ropeway', 'cafes', 'yoga_centers', 'rose_gardens'],
      accessibility: 'Partially accessible. Lake ghats have steps. Temple has steps. Ropeway accessible. Town flat.',
      accommodation: 'Heritage hotels (Pushkar Palace), budget hotels, ashrams, lakeside camps. Book early for Camel Fair.',
      foodOptions: 'Vegetarian only (no alcohol/meat in town). Israeli cuisine popular. Malpua, rabri. Rose products.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Pushkar Lake ghats', caption: 'Sacred Pushkar Lake at sunrise', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Camel Fair (Nov) - book months ahead. 2. Brahma Temple - only one in world. 3. Savitri Temple ropeway for views. 3. Rose gardens - Pushkar famous for roses. 4. Vegetarian only (no meat/alcohol). 5. Sunset at lake ghats. 6. Respect local customs.',
      safetyInfo: 'Safe. Spiritual town. Crowded during Camel Fair. Well-managed. Emergency: Ajmer hospital.',
      officialWebsite: 'https://pushkar.rajasthan.gov.in',
      sourceReferences: ['https://pushkar.rajasthan.gov.in/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-10'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-25'),
    },
    // MOUNT ABU
    {
      name: 'Mount Abu',
      slug: 'mount-abu',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'hill_station',
      stateId: rajasthan.id,
      districtId: getDistrict('sirohi').id,
      cityId: null,
      address: 'Mount Abu, Sirohi District, Rajasthan 307501',
      latitude: 24.5925,
      longitude: 72.7156,
      shortDescription: 'Rajasthan\'s only hill station - Dilwara Jain Temples (marble marvels), Nakki Lake, Guru Shikhar (highest peak), and cool retreat in desert state.',
      fullDescription: `Mount Abu, Rajasthan's only hill station, is a refreshing oasis at 1,220 meters in the Aravalli Range. This hill station is famous for the Dilwara Jain Temples - five exquisite marble temples (11th-13th century) renowned for their extraordinary marble carvings so intricate they appear translucent.

Key attractions include Nakki Lake (boating, legends of gods digging with nails), Guru Shikhar (1,722m - highest peak in Aravallis), Sunset Point, Honeymoon Point, the Achalgarh Fort (14th century), and the Adhar Devi Temple (cave temple). The Wildlife Sanctuary protects leopards, sloth bears, and 250+ bird species.

Mount Abu's cool climate, pine forests, and colonial-era bungalows make it a popular retreat from Rajasthan's desert heat. The annual Summer Festival (May) features folk dances, boat races, and fireworks. The Brahma Kumaris spiritual headquarters is headquartered here.`,
      history: `Ancient Arbuda mountain (Mahabharata). Jain temples 11th-13th cent. British summer capital 1845. Brahma Kumaris HQ 1950s. Only hill station in Rajasthan. Summer retreat.`,
      significance: 'Only hill station in Rajasthan. Dilwara Jain Temples (marble marvels). Nakki Lake. Guru Shikhar (highest Aravalli). Brahma Kumaris HQ. Cool retreat.',
      bestTimeToVisit: 'October to March; Summer Festival (May); avoid monsoon (landslides)',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (Dilwara Temples free)',
      entryFeeVerified: true,
      howToReachRoad: '165 km from Udaipur. 270 km from Ahmedabad. 500 km from Jaipur. Ghat roads. Regular buses.',
      nearestRailway: 'Abu Road (28 km) - on Delhi-Ahmedabad line',
      nearestAirport: 'Udaipur (185 km) / Ahmedabad (270 km)',
      localTransport: 'Auto-rickshaws, taxis, local buses. Private vehicle for viewpoints. Walking around Nakki Lake.',
      facilities: ['parking', 'restroom', 'drinking_water', 'dilwara_temples', 'nakki_lake', 'viewpoints', 'wildlife_sanctuary', 'boating', 'cave_temple'],
      accessibility: 'Partially accessible. Temples have steps. Lake area flat. Viewpoints have railings. Ghat roads careful.',
      accommodation: 'Heritage hotels (Palace, Connaught), budget hotels, dharamshalas. Book early summer.',
      foodOptions: 'Gujarati/Rajasthani thali. Jain food (no onion/garlic). Nakki Lake snacks. Dilwara prasad.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Mount Abu Dilwara Temple', caption: 'Dilwara Jain Temple - marble marvel', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Dilwara Temples - no photography inside. 2. Nakki Lake boating. 3. Guru Shikhar for sunrise. 3. Sunset Point popular. 4. Adhar Devi Temple (cave - 365 steps). 5. Carry woolens - chilly. 6. Summer Festival (May).',
      safetyInfo: 'Safe. Ghat roads careful. Monsoon - landslides. Wildlife sanctuary - follow rules. Emergency: Abu Road hospital.',
      officialWebsite: 'https://mountabu.rajasthan.gov.in',
      sourceReferences: ['https://mountabu.rajasthan.gov.in/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-09'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-05'),
    },
    // RANTHAMBORE NATIONAL PARK
    {
      name: 'Ranthambore National Park',
      slug: 'ranthambore-national-park',
      category: DestinationCategory.FOREST_WILDLIFE,
      subCategory: 'tiger_reserve',
      stateId: rajasthan.id,
      districtId: getDistrict('sawai-madhopur').id,
      cityId: null,
      address: 'Ranthambore, Sawai Madhopur District, Rajasthan 322001',
      latitude: 26.0173,
      longitude: 76.5026,
      shortDescription: 'Premier tiger reserve - 10th century fort inside park, 80+ tigers, lakes, and high tiger sighting probability on gypsy safaris.',
      fullDescription: `Ranthambore National Park, one of India's premier tiger reserves, spans 1,334 sq km at the junction of the Aravalli and Vindhya ranges. Once the private hunting ground of Jaipur Maharajas, this park is now one of the best places in India to spot wild tigers in their natural habitat.

The park's unique feature is the 10th-century Ranthambore Fort perched inside the park, overlooking the lakes and forests. The park's three major lakes - Padam Talao, Rajbagh Talao, and Malik Talao - attract wildlife, especially during summer. The park supports 80+ tigers, leopards, sloth bears, hyenas, jackals, sambar, chital, nilgai, and 300+ bird species.

Safari options include gypsy safaris (6-seater, morning/evening) and canter safaris (20-seater). The park is divided into 10 zones, with zones 1-5 being core and 6-10 buffer. The famous tigress "Machli" (T-16) was the world's most photographed tiger. The park's dry deciduous forests make tiger sightings relatively easier.`,
      history: `Jaipur Maharajas' hunting ground. Wildlife sanctuary 1955. Tiger Reserve 1973 (Project Tiger). National Park 1980. Famous tigress Machli (T-16). 10th cent. Ranthambore Fort inside.`,
      significance: 'Premier tiger reserve. Ranthambore Fort inside park. High tiger density. 3 lakes. Easy tiger sightings (dry deciduous). Fort + wildlife combo. Accessible from Jaipur.',
      bestTimeToVisit: 'October to March (best); Summer (Apr-Jun) for tigers at lakes; Monsoon closed (Jul-Sep)',
      visitDuration: '3-4 days recommended',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹1,500 (gypsy per vehicle) / ₹1,000 (canter per person)',
      entryFeeVerified: true,
      howToReachRoad: '180 km from Jaipur via NH52 (3.5 hrs). 11 km from Sawai Madhopur. Regular buses from Jaipur.',
      nearestRailway: 'Sawai Madhopur (11 km) - on Delhi-Mumbai line',
      nearestAirport: 'Jaipur (180 km)',
      localTransport: 'Gypsy safari (book online). Canter safari. No private vehicles inside. Taxis from Sawai Madhopur.',
      facilities: ['parking', 'restroom', 'drinking_water', 'safari_booking', 'fort_inside', 'interpretation_center', 'souvenir_shop', 'cafeteria'],
      accessibility: 'Safari vehicles accessible. Fort has steps. Park terrain not accessible. Interpretation center accessible.',
      accommodation: 'Luxury resorts (Oberoi, Taj, Aman), jungle lodges, budget hotels. Book early.',
      foodOptions: 'Rajasthani cuisine. Resort dining. Simple vegetarian in town.',
      images: [
        { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200', altText: 'Ranthambore tiger at lake', caption: 'Tiger at Padam Talao', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Book safaris online (Rajasthan Forest Dept) - 90 days ahead. 2. Morning/evening slots. 3. Summer (Apr-Jun) best for tigers at lakes. 4. Zone 3, 4 best for tigers. 5. Carry binoculars. 6. Ranthambore Fort inside park - visit.',
      safetyInfo: 'Safe on safari. Follow guide. No getting off vehicle. No feeding. Emergency: Sawai Madhopur hospital.',
      officialWebsite: 'https://ranthambore.rajasthan.gov.in',
      sourceReferences: ['https://ranthambore.rajasthan.gov.in/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-08'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-10'),
    },
    // CHITTORGARH FORT
    {
      name: 'Chittorgarh Fort',
      slug: 'chittorgarh-fort',
      category: DestinationCategory.FORT,
      subCategory: 'hill_fort',
      stateId: rajasthan.id,
      districtId: getDistrict('chittorgarh').id,
      cityId: null,
      address: 'Chittorgarh Fort, Chittorgarh, Rajasthan 312001',
      latitude: 24.8887,
      longitude: 74.6269,
      shortDescription: 'Largest fort in India - 700 acres, 7 gates, Vijay Stambh, Kirti Stambh, Rani Padmini\'s palace, and tales of Rajput valor and jauhar.',
      fullDescription: `Chittorgarh Fort, the largest fort in India and a UNESCO World Heritage Site, sprawls over 700 acres atop a 180-meter hill. This massive fort, the citadel of Mewar, witnessed three major sieges and three jauhars (mass self-immolation by women) - epitomes of Rajput valor and sacrifice.

The fort's 7 massive gates (Padan Pol, Bhairon Pol, Hanuman Pol, Ganesh Pol, Jorla Pol, Lakshman Pol, Ram Pol) lead to a vast complex with 65 historic structures: 4 palaces, 19 temples, 20 water bodies, and 4 memorials. Key structures include the Vijay Stambh (Tower of Victory, 37m, 9 stories), Kirti Stambh (Tower of Fame, 22m, Jain), Rana Kumbha Palace, Padmini Palace (with mirror where Alauddin saw Rani Padmini), and Meera Temple.

The fort's history is written in blood - three jauhars (1303, 1535, 1568) where thousands of women chose death over capture. The Sound & Light show narrates this saga. The fort is a symbol of Rajput pride, valor, and the indomitable spirit of Mewar.`,
      history: `Mewar capital (7th-16th cent.). 3 sieges (1303 Alauddin, 1535 Bahadur Shah, 1568 Akbar). 3 jauhars. Rani Padmini legend. Maharana Pratap born here. UNESCO 2013. Largest fort in India.`,
      significance: 'Largest fort in India (700 acres). UNESCO World Heritage. 3 jauhars. Vijay Stambh (37m). Kirti Stambh. Rani Padmini. Meera Temple. Rajput valor symbol.',
      bestTimeToVisit: 'October to March; evening Sound & Light show',
      visitDuration: '4-5 hours',
      visitingHours: JSON.stringify({ mon: '9:00-18:00', tue: '9:00-18:00', wed: '9:00-18:00', thu: '9:00-18:00', fri: '9:00-18:00', sat: '9:00-18:00', sun: '9:00-18:00' }),
      entryFee: '₹50 Indians, ₹600 Foreigners; Sound & Light ₹100',
      entryFeeVerified: true,
      howToReachRoad: '110 km from Udaipur. 300 km from Jaipur. 200 km from Kota. Good rail/road connectivity.',
      nearestRailway: 'Chittorgarh Junction (8 km)',
      nearestAirport: 'Udaipur (110 km) / Jaipur (300 km)',
      localTransport: 'Auto-rickshaws, taxis, tongas. Auto/cycle for fort circuit (7 km). Walking paths.',
      facilities: ['parking', 'restroom', 'drinking_water', 'palaces', 'temples', 'towers', 'sound_light_show', 'museum', 'cafeteria', 'guide_available'],
      accessibility: 'Partially accessible. Auto for circuit. Some areas flat. Towers have stairs. Palace ruins uneven.',
      accommodation: 'Hotels in Chittorgarh town. Budget near station. Udaipur (110 km) for more options.',
      foodOptions: 'Rajasthani thali. Simple meals at fort. Chittorgarh town for more.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Chittorgarh Fort Vijay Stambh', caption: 'Vijay Stambh - Tower of Victory', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Auto-rickshaw for 7 km circuit. 2. Vijay Stambh climb (9 stories). 3. Sound & Light show (evening). 3. Padmini Palace mirror story. 4. Rana Kumbha Palace ruins. 5. Carry water, sunscreen. 6. Massive - allow 4-5 hours.',
      safetyInfo: 'Safe. Fort vast - don\'t wander alone. Steps uneven. Monsoon slippery. Emergency: Chittorgarh hospital.',
      officialWebsite: 'https://chittorgarhfort.org',
      sourceReferences: ['https://whc.unesco.org/en/list/247/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-07'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-15'),
    },
    // BUNDI
    {
      name: 'Bundi',
      slug: 'bundi',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'palace_fort',
      stateId: rajasthan.id,
      districtId: getDistrict('bundi').id,
      cityId: null,
      address: 'Bundi, Rajasthan 323001',
      latitude: 25.4400,
      longitude: 75.6400,
      shortDescription: 'Hidden gem - Taragarh Fort, stepwells (Raniji ki Baori), miniature paintings palace, and blue city lanes without tourist crowds.',
      fullDescription: `Bundi, a hidden gem in the Hadoti region, is a picturesque town nestled in a narrow valley surrounded by the Aravalli Hills. This medieval town retains its old-world charm with its magnificent Taragarh Fort, intricately carved stepwells (baoris), and the Garh Palace with its world-famous miniature paintings.

The Taragarh Fort (1354) crowns the hill with its massive battlements, bastions, and the Bhim Burj housing the massive Garbh Gunjam cannon. The Garh Palace complex houses the Chitrashala (picture gallery) with exquisite Bundi school miniature paintings depicting Ragamala, Raslila, and court scenes.

Bundi is famous for its stepwells (baoris) - over 50, with Raniji ki Baori (1699) being the most spectacular - a 46-meter deep stepwell with exquisite carvings. The Nawal Sagar Lake with its half-submerged Varuna Temple and the 84-pillared cenotaph add to the charm. The town's blue-painted houses (like Jodhpur) and lack of tourist crowds make it a photographer's paradise.`,
      history: `Founded 1241 by Hada Chauhans. Taragarh 1354. Garh Palace expanded 17th-18th cent. Stepwells - water management. Miniature paintings (Bundi school). Never mass tourism. Hidden gem.`,
      significance: 'Hidden gem. Taragarh Fort. Stepwells (Raniji ki Baori). Miniature paintings (Chitrashala). Blue city. No crowds. Authentic Rajasthan.',
      bestTimeToVisit: 'October to March; Bundi Utsav (Nov) for culture',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '8:00-17:00', tue: '8:00-17:00', wed: '8:00-17:00', thu: '8:00-17:00', fri: '8:00-17:00', sat: '8:00-17:00', sun: '8:00-17:00' }),
      entryFee: '₹100 (palace) / ₹50 (fort) / Free (stepwells)',
      entryFeeVerified: true,
      howToReachRoad: '210 km from Jaipur. 35 km from Kota. 150 km from Udaipur. Regular buses.',
      nearestRailway: 'Bundi (2 km) / Kota (35 km)',
      nearestAirport: 'Jaipur (210 km) / Udaipur (150 km) / Kota (35 km)',
      localTransport: 'Auto-rickshaws, cycle-rickshaws, walking. Cycle for town exploration.',
      facilities: ['parking', 'restroom', 'drinking_water', 'fort', 'palace', 'stepwells', 'paintings', 'lake', 'cafeteria', 'guide_available'],
      accessibility: 'Partially accessible. Fort/palace have steps. Stepwells - steps. Town lanes narrow but flat.',
      accommodation: 'Heritage hotels (Hadee Rani, Bundi Haveli), budget hotels, homestays. Very affordable.',
      foodOptions: 'Rajasthani (dal baati, gatte ki sabzi). Bundi famous for kesar peda. Simple meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Bundi Taragarh Fort', caption: 'Taragarh Fort overlooking blue city', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. No crowds - peaceful exploration. 2. Raniji ki Baori (stepwell) - architectural marvel. 3. Chitrashala paintings - world-class miniatures. 3. Taragarh Fort sunset. 4. Nawal Sagar Lake evening. 5. Very affordable. 6. Combine with Kota (35 km).',
      safetyInfo: 'Very safe. Quiet town. Friendly locals. Emergency: Bundi/Kota hospital.',
      officialWebsite: 'https://bundi.rajasthan.gov.in',
      sourceReferences: ['https://bundi.rajasthan.gov.in/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-06'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-01'),
    },
    // BHARATPUR BIRD SANCTUARY
    {
      name: 'Keoladeo National Park (Bharatpur Bird Sanctuary)',
      slug: 'keoladeo-national-park',
      category: DestinationCategory.FOREST_WILDLIFE,
      subCategory: 'bird_sanctuary',
      stateId: rajasthan.id,
      districtId: getDistrict('bharatpur').id,
      cityId: getCity('bharatpur')?.id,
      address: 'Keoladeo National Park, Bharatpur, Rajasthan 321001',
      latitude: 27.1767,
      longitude: 77.5167,
      shortDescription: 'UNESCO World Heritage bird paradise - 370+ bird species, Siberian cranes (winter), cycle rickshaw safaris, and wetland ecosystem.',
      fullDescription: `Keoladeo National Park (formerly Bharatpur Bird Sanctuary) is a UNESCO World Heritage Site and one of the world's finest bird sanctuaries. This 29 sq km man-made wetland, created 250 years ago by Maharaja Suraj Mal, transforms into a birdwatcher's paradise every winter.

The park hosts 370+ bird species, including the endangered Siberian Crane (now rare), Sarus Crane, Painted Stork, Black-necked Stork, and numerous migratory ducks, geese, and waders from Siberia, Central Asia, and Europe. The park's diverse habitats - wetlands, woodlands, grasslands, and scrublands - support rich biodiversity.

The best way to explore is by cycle rickshaw (guided) or bicycle on the well-maintained trails. The park is a photographer's paradise, especially November-February when migratory birds arrive. The park also hosts 50+ fish species, 13 snake species, and various mammals (nilgai, chital, sambar, wild boar, jackal).`,
      history: `Royal duck hunting reserve (Maharaja Suraj Mal). Bird sanctuary 1956. National Park 1982. UNESCO 1985. Ramsar Wetland 1981. Siberian Crane reintroduction attempts.`,
      significance: 'UNESCO World Heritage. 370+ bird species. Siberian Crane (winter). Cycle rickshaw safaris. Man-made wetland. Ramsar site. Birdwatcher\'s paradise.',
      bestTimeToVisit: 'November to February (migratory birds); October-March (resident birds)',
      visitDuration: '1-2 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹75 Indians, ₹500 Foreigners; Rickshaw ₹200/hr; Bicycle ₹50/day',
      entryFeeVerified: true,
      howToReachRoad: '55 km from Agra. 180 km from Jaipur. 200 km from Delhi. On Agra-Jaipur highway. Excellent rail/road.',
      nearestRailway: 'Bharatpur Junction (5 km)',
      nearestAirport: 'Agra (55 km) / Jaipur (180 km) / Delhi (200 km)',
      localTransport: 'Cycle rickshaw (guided, best), bicycle, walking. No motor vehicles inside.',
      facilities: ['parking', 'restroom', 'drinking_water', 'rickshaw_safari', 'bicycle_rental', 'interpretation_center', 'watchtowers', 'cafeteria', 'souvenir_shop', 'guide_available'],
      accessibility: 'Cycle rickshaw accessible. Flat trails. Bicycle requires fitness. Watchtowers have steps.',
      accommodation: 'ITDC Forest Lodge, heritage hotels (Laxmi Vilas), budget hotels. Book early Nov-Feb.',
      foodOptions: 'Simple vegetarian. Bharatpur famous for petha, dal baati. Hotel dining.',
      images: [
        { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200', altText: 'Keoladeo painted storks', caption: 'Painted storks at Keoladeo', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Nov-Feb for migratory birds. 2. Cycle rickshaw with guide (best). 3. Early morning (6-8 AM) best. 4. Carry binoculars, camera. 5. Wear earth colors. 6. Carry water, snacks. 7. No plastic.',
      safetyInfo: 'Safe. Flat trails. Well-maintained. No dangerous wildlife. Emergency: Bharatpur hospital.',
      officialWebsite: 'https://keoladeo.rajasthan.gov.in',
      sourceReferences: ['https://keoladeo.rajasthan.gov.in/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-05'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-10'),
    },
    // SAM SAND DUNES
    {
      name: 'Sam Sand Dunes (Jaisalmer)',
      slug: 'sam-sand-dunes',
      category: DestinationCategory.OTHER,
      subCategory: 'desert_safari',
      stateId: rajasthan.id,
      districtId: getDistrict('jaisalmer').id,
      cityId: null,
      address: 'Sam Sand Dunes, Jaisalmer District, Rajasthan 345001',
      latitude: 26.5000,
      longitude: 70.8000,
      shortDescription: 'Thar Desert experience - camel safaris, desert camps, cultural evenings, sunset over dunes, and star-gazing 40km from Jaisalmer.',
      fullDescription: `The Sam Sand Dunes, 40 km from Jaisalmer, offer the quintessential Thar Desert experience. These sweeping golden dunes stretch as far as the eye can see, creating a mesmerizing landscape that changes color with the sun.

The desert experience includes camel safaris (short rides to overnight treks), luxury desert camps with cultural programs (folk music, dance, puppet shows), jeep safaris over dunes, and spectacular sunsets that paint the sands in shades of gold, orange, and red. The night sky, free from light pollution, offers incredible star-gazing.

The Desert Festival (January/February) brings the dunes alive with camel races, turban-tying competitions, folk music, and dance. The nearby Khuri and Khaba dunes offer quieter alternatives. The experience of sleeping under the stars in the Thar Desert is unforgettable.`,
      history: `Ancient Silk Road caravan route. Desert Festival started 1979. Camel safaris evolved from trade routes. Luxury camps 1990s+. Major desert tourism hub. Cultural preservation.`,
      significance: 'Thar Desert experience. Camel safaris. Desert camps. Cultural evenings. Sunset over dunes. Star-gazing. Desert Festival (Jan/Feb). 40 km from Jaisalmer.',
      bestTimeToVisit: 'October to March; Desert Festival (Jan/Feb); avoid summer (extreme heat)',
      visitDuration: '1 night (desert camp) + day',
      visitingHours: JSON.stringify({ mon: '6:00-22:00', tue: '6:00-22:00', wed: '6:00-22:00', thu: '6:00-22:00', fri: '6:00-22:00', sat: '6:00-22:00', sun: '6:00-22:00' }),
      entryFee: 'Free (camps ₹3,000-15,000/night; camel safari ₹500-2,000)',
      entryFeeVerified: true,
      howToReachRoad: '40 km from Jaisalmer via Sam Road (1 hr). 600 km from Jaipur. Regular buses/taxis from Jaisalmer.',
      nearestRailway: 'Jaisalmer (40 km)',
      nearestAirport: 'Jaisalmer (57 km) / Jodhpur (280 km)',
      localTransport: 'Camel safari, jeep safari, desert camp transfers. Taxis from Jaisalmer.',
      facilities: ['parking', 'restroom', 'drinking_water', 'camel_safari', 'desert_camps', 'cultural_shows', 'jeep_safari', 'star_gazing', 'sunset_point'],
      accessibility: 'Desert camps vary. Camels require mobility. Jeeps accessible. Dunes - sand, uneven.',
      accommodation: 'Luxury desert camps (Serai, Rajputana), mid-range, budget camps. Book early Nov-Feb.',
      foodOptions: 'Rajasthani (ker sangri, dal baati). Camp dining. Cultural dinner. Bhang lassi (licensed).',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Sam Sand Dunes sunset', caption: 'Golden dunes at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Stay overnight in desert camp. 2. Camel safari at sunset. 3. Jeep safari for dune bashing. 3. Star-gazing - no light pollution. 4. Desert Festival Jan/Feb. 5. Carry woolens (nights cold). 6. Book camps early Nov-Feb.',
      safetyInfo: 'Safe. Camps secure. Camels - follow guide. Dunes - stay with group. Nights cold. Emergency: Jaisalmer hospital.',
      officialWebsite: 'https://jaisalmer.rajasthan.gov.in',
      sourceReferences: ['https://jaisalmer.rajasthan.gov.in/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-04'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-20'),
    },
    // NAKKI LAKE MOUNT ABU
    {
      name: 'Nakki Lake',
      slug: 'nakki-lake',
      category: DestinationCategory.LAKE,
      subCategory: 'hill_station_lake',
      stateId: rajasthan.id,
      districtId: getDistrict('sirohi').id,
      cityId: null,
      address: 'Nakki Lake, Mount Abu, Rajasthan 307501',
      latitude: 24.5925,
      longitude: 72.7156,
      shortDescription: 'Heart-shaped lake in Mount Abu - boating, legends of gods digging with nails, Toad Rock, and hill station charm at 1,220m.',
      fullDescription: `Nakki Lake, the heart-shaped artificial lake in Mount Abu, is the centerpiece of Rajasthan's only hill station. Legend says the lake was dug by gods using their nails (nakh = nails), hence the name. This serene lake at 1,220 meters is surrounded by hills, gardens, and the famous Toad Rock (a rock formation resembling a toad).

The lake offers boating (pedal boats, rowboats, shikaras), and the promenade is perfect for evening walks. The nearby Toad Rock offers a short climb with panoramic views. The lake's surroundings include the Raghunath Temple, the Maharaja Jaipur Palace, and numerous viewpoints.

Mount Abu's cool climate, pine forests, and the lake's tranquility make it a perfect retreat. The annual Summer Festival (May) features boat races on Nakki Lake, folk dances, and fireworks. The lake is also associated with legends of the Hindu gods and the sage Vashishta.`,
      history: `Dug by gods' nails (legend). Artificial lake 19th cent. British summer retreat. Nakki = nails. Toad Rock formation. Summer Festival boat races. Central to Mount Abu.`,
      significance: 'Heart of Mount Abu. Gods\' nails legend. Boating. Toad Rock. Cool climate retreat. Summer Festival. Only hill station lake in Rajasthan.',
      bestTimeToVisit: 'October to March; Summer Festival (May); avoid monsoon',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (boating ₹50-200)',
      entryFeeVerified: true,
      howToReachRoad: 'Mount Abu town center. 165 km from Udaipur. 270 km from Ahmedabad. Ghat roads.',
      nearestRailway: 'Abu Road (28 km)',
      nearestAirport: 'Udaipur (185 km) / Ahmedabad (270 km)',
      localTransport: 'Auto-rickshaws, taxis, walking around lake. Boats for hire.',
      facilities: ['parking', 'restroom', 'drinking_water', 'boating', 'viewpoints', 'toad_rock', 'temples', 'cafeteria', 'souvenir_shop'],
      accessibility: 'Lake promenade accessible. Boating requires mobility. Toad Rock - steps. Viewpoints accessible.',
      accommodation: 'Hotels in Mount Abu. Lake view rooms premium. Budget options.',
      foodOptions: 'Rajasthani/Gujarati. Lake snacks. Dilwara prasad. Multi-cuisine.',
      images: [
        { url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200', altText: 'Nakki Lake Mount Abu', caption: 'Heart-shaped Nakki Lake at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Evening boating for sunset. 2. Toad Rock climb (short). 3. Evening promenade walk. 3. Combine with Dilwara Temples. 4. Summer Festival boat races (May). 5. Carry woolens.',
      safetyInfo: 'Safe. Lake has railings. Boating safe. Viewpoints railings. Emergency: Abu Road hospital.',
      officialWebsite: 'https://mountabu.rajasthan.gov.in',
      sourceReferences: ['https://mountabu.rajasthan.gov.in/', 'https://tourism.rajasthan.gov.in/'],
      lastVerifiedDate: new Date('2024-01-03'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-25'),
    },
    // ANASAGAR LAKE AJMER
    {
      name: 'Ana Sagar Lake',
      slug: 'ana-sagar-lake',
      category: DestinationCategory.LAKE,
      subCategory: 'artificial_lake',
      stateId: rajasthan.id,
      districtId: getDistrict('ajmer').id,
      cityId: null,
      address: 'Ana Sagar Lake, Ajmer, Rajasthan 305001',
      latitude: 26.4499,
      longitude: 74.6399,
      shortDescription: 'Historic artificial lake - 12th century Baradari pavilions, Daulat Bagh gardens, island temple, and sunset point in heart of Ajmer.',
      fullDescription: `Ana Sagar Lake, a historic artificial lake in the heart of Ajmer, was built by Arnoraja (Anaji) Chauhan in the 12th century (1135-1150 CE) by damming the Luni River. This 13 km long lake has been the lifeline of Ajmer for centuries.

The lake's highlight is the Baradari (12-doored pavilion) built by Mughal Emperor Shah Jahan in 1637, showcasing exquisite Mughal architecture with marble arches and delicate carvings. The Daulat Bagh Gardens, laid out by Emperor Jahangir, add to the charm. An island in the lake houses a temple accessible by boat.

The lake's embankment is a popular evening spot with food stalls, boating, and sunset views. The nearby Ajmer Sharif Dargah (Khwaja Moinuddin Chishti) and the Jain Temple (Soniji Ki Nasiyan) make Ajmer a major pilgrimage hub. The lake's water is used for irrigation and city supply.`,
      history: `Built 1135-1150 by Arnoraja (Anaji) Chauhan. Baradari 1637 (Shah Jahan). Daulat Bagh (Jahangir). Lifeline of Ajmer for centuries. Marble pavilions. Irrigation + recreation.`,
      significance: '12th century artificial lake. Shah Jahan Baradari. Daulat Bagh gardens. Ajmer pilgrimage hub. Boating. Sunset point. Historic Mughal architecture.',
      bestTimeToVisit: 'October to March; evening for sunset and Baradari lights',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-20:00', tue: '6:00-20:00', wed: '6:00-20:00', thu: '6:00-20:00', fri: '6:00-20:00', sat: '6:00-20:00', sun: '6:00-20:00' }),
      entryFee: 'Free (boating ₹50-100)',
      entryFeeVerified: true,
      howToReachRoad: 'Ajmer city center. 135 km from Jaipur. 400 km from Delhi. Excellent rail/road connectivity.',
      nearestRailway: 'Ajmer Junction (2 km)',
      nearestAirport: 'Jaipur (135 km) / Kishangarh (25 km)',
      localTransport: 'Auto-rickshaws, taxis, cycle-rickshaws. Boats for island. Walking promenade.',
      facilities: ['parking', 'restroom', 'drinking_water', 'baradari', 'daulat_bagh', 'boating', 'island_temple', 'promenade', 'food_stalls', 'cafeteria'],
      accessibility: 'Promenade accessible. Baradari has steps. Boating requires mobility. Gardens flat.',
      accommodation: 'Hotels in Ajmer. Budget near station. Pushkar (15 km) for more options.',
      foodOptions: 'Rajasthani, Mughlai. Ajmer famous for sohan halwa, kadhi kachori. Dargah langar.',
      images: [
        { url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200', altText: 'Ana Sagar Lake Baradari', caption: 'Shah Jahan\'s Baradari at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Evening for Baradari lights and sunset. 2. Boating to island temple. 3. Combine with Ajmer Sharif Dargah (2 km). 3. Daulat Bagh gardens. 4. Evening street food. 5. Pushkar (15 km) nearby.',
      safetyInfo: 'Safe. Lake promenade railings. Boating safe. Crowded evenings. Emergency: Ajmer hospital.',
      officialWebsite: 'https://ajmer.rajasthan.gov.in',
      sourceReferences: ['https://ajmer.rajasthan.gov.in/', 'https://tourism.rajasthan.gov.in/'],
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
  const stateCount = await prisma.destination.count({ where: { stateId: rajasthan.id, isPublished: true } })
  await prisma.state.update({ where: { id: rajasthan.id }, data: { destinationCount: stateCount } })

  console.log('🎉 Rajasthan seeding complete!')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })