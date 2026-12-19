import { PrismaClient, DestinationCategory, VerificationStatus, StateType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Goa data...')
  
  const india = await prisma.country.findUnique({ where: { code: 'IN' } })
  if (!india) throw new Error('India not found')

  const goa = await prisma.state.upsert({
    where: { slug: 'goa' },
    update: {},
    create: {
      name: 'Goa',
      slug: 'goa',
      code: 'GA',
      type: StateType.STATE,
      countryId: india.id,
      description: 'Goa, India\'s smallest state, is a tropical paradise of sun, sand, and sea. Famous for its pristine beaches, Portuguese heritage, vibrant nightlife, and laid-back susegad lifestyle. From the bustling beaches of North Goa to the serene shores of South Goa, from the UNESCO churches of Old Goa to the spice plantations of Ponda, Goa offers a perfect blend of relaxation and adventure.',
      shortIntro: 'India\'s beach paradise - sun, sand, Portuguese heritage, nightlife & susegad.',
      heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200',
      destinationCount: 0,
      isLaunched: true,
      sortOrder: 8,
    },
  })

  const districtsData = [
    { name: 'North Goa', slug: 'north-goa', lat: 15.5941, lng: 73.8267 },
    { name: 'South Goa', slug: 'south-goa', lat: 15.0159, lng: 74.0159 },
  ]

  const districts: Array<{ id: string; name: string; slug: string; stateId: string; latitude: number | null; longitude: number | null }> = []
  for (const d of districtsData) {
    const district = await prisma.district.upsert({
      where: { stateId_slug: { stateId: goa.id, slug: d.slug } },
      update: {},
      create: { name: d.name, slug: d.slug, stateId: goa.id, latitude: d.lat, longitude: d.lng, destinationCount: 0 },
    })
    districts.push(district)
  }
  console.log(`✅ Created ${districts.length} districts`)

  const getDistrict = (slug: string) => districts.find(d => d.slug === slug)!

  const citiesData = [
    { name: 'Panaji', slug: 'panaji', districtSlug: 'north-goa', lat: 15.4909, lng: 73.8278 },
    { name: 'Margao', slug: 'margao', districtSlug: 'south-goa', lat: 15.2750, lng: 73.9513 },
    { name: 'Vasco da Gama', slug: 'vasco-da-gama', districtSlug: 'south-goa', lat: 15.3983, lng: 73.8110 },
    { name: 'Mapusa', slug: 'mapusa', districtSlug: 'north-goa', lat: 15.5941, lng: 73.8267 },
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
    // CALANGUTE BEACH
    {
      name: 'Calangute Beach',
      slug: 'calangute-beach',
      category: DestinationCategory.BEACH,
      subCategory: 'popular',
      stateId: goa.id,
      districtId: getDistrict('north-goa').id,
      cityId: null,
      address: 'Calangute Beach, North Goa, Goa 403516',
      latitude: 15.5442,
      longitude: 73.7597,
      shortDescription: 'Queen of Beaches - largest beach in North Goa, water sports, shacks, nightlife, and vibrant atmosphere.',
      fullDescription: `Calangute Beach, the "Queen of Beaches," is the largest and most popular beach in North Goa. This 7-km long crescent of golden sand is lined with beach shacks, water sports operators, flea markets, and a vibrant nightlife scene. The beach is divided into sections - the main Calangute stretch, Candolim to the south, and Baga to the north.

The beach is famous for water sports (parasailing, jet skiing, banana boat rides, bumper rides), beach shacks serving Goan seafood and international cuisine, and the famous Saturday Night Market at Arpora (nearby). The beach is busiest during peak season (November-March) and especially during Christmas/New Year.

Nearby attractions include the St. Alex Church (1594), the Kerkar Art Gallery, and easy access to Baga Beach, Anjuna, and Vagator. The beach is 15 km from Panaji and 40 km from Dabolim Airport.`,
      history: `Fishing village. Hippie destination 1960s-70s. "Queen of Beaches" title. Tourist boom 1980s+. Saturday Night Market 2000s. Major North Goa hub.`,
      significance: 'Queen of Beaches. Largest North Goa beach. Water sports hub. Nightlife. Saturday Night Market nearby. 15 km from Panaji.',
      bestTimeToVisit: 'November to March; avoid monsoon (rough seas, erosion)',
      visitDuration: 'Half day to full day',
      visitingHours: JSON.stringify({ mon: '6:00-22:00', tue: '6:00-22:00', wed: '6:00-22:00', thu: '6:00-22:00', fri: '6:00-22:00', sat: '6:00-22:00', sun: '6:00-22:00' }),
      entryFee: 'Free (water sports extra)',
      entryFeeVerified: true,
      howToReachRoad: '15 km from Panaji via NH66. 40 km from Dabolim Airport. Regular buses, taxis, rental bikes.',
      nearestRailway: 'Thivim (20 km) / Karmali (15 km)',
      nearestAirport: 'Dabolim Airport (40 km) / Mopa Airport (50 km)',
      localTransport: 'Rental bikes/scooters (best), taxis, auto-rickshaws, local buses.',
      facilities: ['parking', 'restroom', 'drinking_water', 'water_sports', 'beach_shacks', 'flea_market', 'nightlife', 'church', 'art_gallery'],
      accessibility: 'Good accessibility. Beach flat. Shacks accessible. Water sports require mobility.',
      accommodation: 'Beach shacks (basic), resorts, guesthouses, homestays. Book early peak season.',
      foodOptions: 'Goan seafood (prawns, crab, fish curry), bebinca, feni. Shacks, restaurants, cafes.',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Calangute Beach sunset', caption: 'Queen of Beaches at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Rental bike best for Goa exploration. 2. Water sports morning (calmer seas). 3. Saturday Night Market (Arpora) - 6 PM onwards. 4. Baga Beach walk (connected). 5. Avoid peak Christmas/NY - extreme crowds. 6. Carry sunscreen, hat.',
      safetyInfo: 'Safe. Lifeguards on duty. Strong currents monsoon - swim designated zones. Nightlife - watch drinks. Emergency: 112.',
      officialWebsite: 'https://goatourism.gov.in',
      sourceReferences: ['https://goatourism.gov.in/', 'https://www.goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-15'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-01'),
    },
    // BAGA BEACH
    {
      name: 'Baga Beach',
      slug: 'baga-beach',
      category: DestinationCategory.BEACH,
      subCategory: 'nightlife',
      stateId: goa.id,
      districtId: getDistrict('north-goa').id,
      cityId: null,
      address: 'Baga Beach, North Goa, Goa 403516',
      latitude: 15.5597,
      longitude: 73.7517,
      shortDescription: 'Nightlife capital - Tito\'s, Mambo\'s, Britto\'s, water sports, and vibrant beach party scene connected to Calangute.',
      fullDescription: `Baga Beach, the nightlife capital of Goa, is famous for its legendary beach parties and iconic clubs. Connected to Calangute Beach, Baga has its own distinct vibe - more energetic, younger crowd, and the epicenter of Goa's nightlife.

The beach is home to iconic venues like Tito's (Goa's oldest nightclub, 1981), Mambo's, Britto's (famous for seafood), and Cape Town Cafe. The beach comes alive after sunset with music, dancing, and beachside dining. During the day, it offers water sports, dolphin watching trips, and the famous Baga River cruise.

The Baga Creek separates it from Calangute, and the Baga Bridge connects them. The famous Mackie's Saturday Night Market (nearby) and the St. Anthony's Chapel on the hill add to the charm.`,
      history: `Fishing village. Baga Creek natural harbor. Tito's opened 1981 - Goa's first nightclub. Nightlife boom 1990s+. "Baga" from "Vag" (tiger in Konkani).`,
      significance: 'Nightlife capital. Tito\'s (oldest club). Britto\'s seafood. Connected to Calangute. Dolphin trips. River cruise. Young crowd.',
      bestTimeToVisit: 'November to March; Christmas/New Year peak; avoid monsoon',
      visitDuration: 'Day + night',
      visitingHours: JSON.stringify({ mon: '6:00-03:00', tue: '6:00-03:00', wed: '6:00-03:00', thu: '6:00-03:00', fri: '6:00-03:00', sat: '6:00-03:00', sun: '6:00-03:00' }),
      entryFee: 'Free (clubs have entry fees)',
      entryFeeVerified: true,
      howToReachRoad: '16 km from Panaji. Connected to Calangute. Regular transport from Panaji/Mapusa.',
      nearestRailway: 'Thivim (20 km) / Karmali (15 km)',
      nearestAirport: 'Dabolim Airport (42 km) / Mopa Airport (52 km)',
      localTransport: 'Rental bikes, taxis, auto-rickshaws. Walking from Calangute.',
      facilities: ['parking', 'restroom', 'drinking_water', 'nightclubs', 'water_sports', 'dolphin_trips', 'river_cruise', 'beach_shacks', 'creek_bridge'],
      accessibility: 'Good accessibility. Beach flat. Clubs have steps. River cruise accessible.',
      accommodation: 'Resorts, guesthouses, homestays. Book early peak season. Baga/Calangute area best for nightlife.',
      foodOptions: 'Britto\'s (seafood), beach shacks, Goan cuisine, international. Late night food.',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Baga Beach nightlife', caption: 'Baga Beach nightlife at Tito\'s', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Nightlife starts 10 PM onwards. 2. Britto\'s for seafood lunch. 3. Dolphin trip morning (7-9 AM). 3. River cruise at sunset. 4. Connected to Calangute - walkable. 5. Watch drinks in clubs. 6. Rental bike best.',
      safetyInfo: 'Safe. Lifeguards. Strong currents monsoon. Nightlife - watch drinks, buddy system. Emergency: 112.',
      officialWebsite: 'https://goatourism.gov.in',
      sourceReferences: ['https://goatourism.gov.in/', 'https://www.goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-14'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-05'),
    },
    // ANJUNA BEACH
    {
      name: 'Anjuna Beach',
      slug: 'anjuna-beach',
      category: DestinationCategory.BEACH,
      subCategory: 'flea_market',
      stateId: goa.id,
      districtId: getDistrict('north-goa').id,
      cityId: null,
      address: 'Anjuna Beach, North Goa, Goa 403509',
      latitude: 15.5833,
      longitude: 73.7333,
      shortDescription: 'Hippie legacy - famous Wednesday Flea Market, full moon parties, rocky cliffs, and bohemian vibe at Ozran/Vagator.',
      fullDescription: `Anjuna Beach, the birthplace of Goa's hippie movement in the 1960s, retains its bohemian soul. Famous for its iconic Wednesday Flea Market (since 1980s) where travelers and locals trade everything from jewelry to clothes to antiques, Anjuna has a unique free-spirited vibe.

The beach is framed by dramatic laterite cliffs and the famous Albuquerque Mansion (Portuguese mansion). The nearby Ozran Beach (Little Vagator) and Vagator Beach offer stunning cliff-side views. The famous Shiva Valley (open-air club) hosts legendary full moon parties. The Chapora Fort (Aguada Fort) overlooks the beach.

Anjuna's Wednesday Flea Market is legendary - hundreds of stalls selling everything from Tibetan jewelry to Kashmiri shawls, leather goods to antiques. The market attracts travelers from across the world. The nearby Curlies and Shiva Valley are iconic beach clubs.`,
      history: `Hippie haven 1960s-70s. "Eight-finger Eddie" started flea market 1980s. Full moon parties. Albuquerque Mansion (Portuguese). Chapora Fort (Aguada). Bohemian legacy.`,
      significance: 'Hippie legacy. Wednesday Flea Market (iconic). Full moon parties. Albuquerque Mansion. Chapora Fort views. Bohemian vibe. Ozran/Vagator nearby.',
      bestTimeToVisit: 'November to March; Wednesday for Flea Market; full moon for parties',
      visitDuration: 'Day + evening',
      visitingHours: JSON.stringify({ mon: '6:00-23:00', tue: '6:00-23:00', wed: '6:00-23:00 (Flea Market)', thu: '6:00-23:00', fri: '6:00-23:00', sat: '6:00-23:00', sun: '6:00-23:00' }),
      entryFee: 'Free (Flea Market free entry)',
      entryFeeVerified: true,
      howToReachRoad: '21 km from Panaji via NH66. 8 km from Mapusa. Regular buses from Panaji/Mapusa.',
      nearestRailway: 'Thivim (18 km) / Karmali (12 km)',
      nearestAirport: 'Dabolim Airport (45 km) / Mopa Airport (55 km)',
      localTransport: 'Rental bikes (best), taxis, auto-rickshaws, buses from Mapusa/Panaji.',
      facilities: ['parking', 'restroom', 'drinking_water', 'flea_market', 'full_moon_parties', 'clubs', 'fort_views', 'cliffs', 'portuguese_mansion'],
      accessibility: 'Partially accessible. Beach flat. Cliffs - steps. Market crowded. Clubs have steps.',
      accommodation: 'Beach huts, guesthouses, hostels, resorts. Ozran/Vagator for cliff stays. Book early.',
      foodOptions: 'German bakery, Israeli cuisine, seafood, German/pizza. German Bakery famous. Curlies, Shiva Valley.',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Anjuna Flea Market', caption: 'Legendary Wednesday Flea Market', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Wednesday Flea Market (arrive early). 2. Full moon parties at Shiva Valley/Curlies. 3. Chapora Fort for views. 3. German Bakery for breakfast. 4. Ozran/Vagator for cliffs. 5. Rent bike - best for North Goa. 6. Carry cash for market.',
      safetyInfo: 'Safe. Crowded market - watch belongings. Full moon parties - buddy system. Cliffs - stay back. Emergency: 112.',
      officialWebsite: 'https://goatourism.gov.in',
      sourceReferences: ['https://goatourism.gov.in/', 'https://www.goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-13'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-10'),
    },
    // VAGATOR BEACH
    {
      name: 'Vagator Beach',
      slug: 'vagator-beach',
      category: DestinationCategory.BEACH,
      subCategory: 'cliff_beach',
      stateId: goa.id,
      districtId: getDistrict('north-goa').id,
      cityId: null,
      address: 'Vagator Beach, North Goa, Goa 403509',
      latitude: 15.5958,
      longitude: 73.7333,
      shortDescription: 'Dramatic red cliffs - Big Vagator, Little Vagator (Ozran), Chapora Fort views, and HillTop/Chrysalis clubs.',
      fullDescription: `Vagator Beach, split into Big Vagator and Little Vagator (Ozran), is famous for its dramatic red laterite cliffs plunging into the Arabian Sea. The beach offers some of Goa's most spectacular sunset views from the cliff-top.

Big Vagator is more commercial with shacks and the famous HillTop club (famous for psychedelic trance parties). Little Vagator (Ozran) is quieter with rocky outcrops and the famous Thalassa (Greek restaurant) perched on the cliff. The 17th-century Chapora Fort (Aguada Fort) atop the hill offers panoramic views of the coastline.

The beach has a more laid-back, alternative vibe compared to Calangute/Baga. The rock formations, tidal pools, and cliff-side cafes create a unique atmosphere. The New Year's Eve parties at HillTop are legendary.`,
      history: `Portuguese era - Chapora Fort (1717). Hippie discovery 1970s. HillTop club 1990s. Ozran (Little Vagator) quieter alternative. Cliff erosion concern.`,
      significance: 'Red laterite cliffs. Chapora Fort (Dil Chahta Hai fame). HillTop club (trance). Thalassa Greek restaurant. Ozran quieter. Sunset views. Laid-back vibe.',
      bestTimeToVisit: 'November to March; sunset for cliff views; NYE at HillTop',
      visitDuration: 'Day + evening',
      visitingHours: JSON.stringify({ mon: '6:00-23:00', tue: '6:00-23:00', wed: '6:00-23:00', thu: '6:00-23:00', fri: '6:00-23:00', sat: '6:00-23:00', sun: '6:00-23:00' }),
      entryFee: 'Free (clubs have entry)',
      entryFeeVerified: true,
      howToReachRoad: '22 km from Panaji. 3 km from Anjuna. Chapora Fort road access. Regular transport from Mapusa/Panaji.',
      nearestRailway: 'Thivim (16 km) / Karmali (10 km)',
      nearestAirport: 'Dabolim Airport (45 km) / Mopa Airport (55 km)',
      localTransport: 'Rental bikes (best), taxis, auto-rickshaws. Steep road down to beach.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cliffs', 'chapora_fort', 'clubs', 'cliff_cafes', 'greek_restaurant', 'tidal_pools'],
      accessibility: 'Limited. Steep road down. Cliffs - steps. Clubs have steps. Cliff-top cafes accessible.',
      accommodation: 'Cliff-top resorts, guesthouses, homestays. Ozran quieter. Book early peak season.',
      foodOptions: 'Thalassa (Greek), cliff cafes, seafood, Israeli, international. Antares (fine dining).',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Vagator Beach cliffs sunset', caption: 'Red cliffs and Arabian Sea at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Sunset from Chapora Fort or cliff cafes. 2. HillTop for trance parties. 3. Thalassa for Greek food + views. 3. Ozran for quieter vibe. 4. Dil Chahta Hai filming location. 5. Carry torch for night. 6. Carry cash.',
      safetyInfo: 'Safe. Cliffs - stay behind railings. Clubs - buddy system. Steep road - careful driving. Emergency: 112.',
      officialWebsite: 'https://goatourism.gov.in',
      sourceReferences: ['https://goatourism.gov.in/', 'https://www.goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-12'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-15'),
    },
    // PALOLEM BEACH
    {
      name: 'Palolem Beach',
      slug: 'palolem-beach',
      category: DestinationCategory.BEACH,
      subCategory: 'crescent',
      stateId: goa.id,
      districtId: getDistrict('south-goa').id,
      cityId: null,
      address: 'Palolem Beach, South Goa, Goa 403702',
      latitude: 15.0159,
      longitude: 74.0159,
      shortDescription: 'Postcard-perfect crescent beach - calm waters, beach huts, dolphin trips, butterfly beach, and laid-back South Goa vibe.',
      fullDescription: `Palolem Beach, a picture-perfect crescent-shaped bay in South Goa, is often called the most beautiful beach in Goa. This 1.5-km long beach is fringed with coconut palms, backed by a gentle hill, and has calm, shallow waters protected by a natural headland - perfect for swimming.

The beach is lined with colorful beach huts (basic to luxury), yoga centers, and beach shacks serving fresh seafood. The beach is famous for its "Silent Noise" parties (headphone parties), dolphin spotting trips (early morning), and trips to Butterfly Beach (accessible only by boat).

The beach has a relaxed, tropical vibe without the commercial hustle of North Goa. The Patnem Beach (quieter neighbor) and Agonda Beach (turtle nesting) are nearby. The Cotigao Wildlife Sanctuary and Cabo de Rama Fort are nearby attractions.`,
      history: `Traditional fishing village. Backpacker discovery 1990s. "Paradise Beach" reputation. Silent Noise parties (headphones). Butterfly Beach access by boat. Turtle nesting (Agonda nearby).`,
      significance: 'Most beautiful Goa beach (crescent). Calm waters (swimming). Beach huts. Silent Noise parties. Dolphin trips. Butterfly Beach access. Laid-back South Goa.',
      bestTimeToVisit: 'November to March; avoid monsoon (rough seas, erosion)',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '6:00-22:00', tue: '6:00-22:00', wed: '6:00-22:00', thu: '6:00-22:00', fri: '6:00-22:00', sat: '6:00-22:00', sun: '6:00-22:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '75 km from Panaji via NH66 (2 hrs). 40 km from Margao. Regular buses from Margao/Canacona.',
      nearestRailway: 'Canacona (2 km) / Margao (40 km)',
      nearestAirport: 'Dabolim Airport (65 km) / Mopa Airport (85 km)',
      localTransport: 'Rental bikes, taxis, auto-rickshaws. Boat to Butterfly Beach. Walking on beach.',
      facilities: ['parking', 'restroom', 'drinking_water', 'beach_huts', 'yoga_centers', 'dolphin_trips', 'butterfly_beach_boat', 'silent_noise_parties', 'kayaking'],
      accessibility: 'Good accessibility. Beach flat, calm waters. Huts vary. Boat to Butterfly Beach requires mobility.',
      accommodation: 'Beach huts (iconic), eco-resorts, guesthouses, homestays. Book early peak season.',
      foodOptions: 'Seafood (Palolem famous for fish), Israeli, continental. Beach shacks, cafes. Fresh coconut water.',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Palolem Beach crescent', caption: 'Perfect crescent bay at Palolem', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Stay in beach hut (iconic experience). 2. Dolphin trip 7 AM. 3. Butterfly Beach boat trip. 3. Silent Noise party (unique). 4. Kayaking in calm bay. 5. Patnem for quieter. 6. Carry cash - limited ATMs.',
      safetyInfo: 'Safe. Calm waters - safe swimming. Lifeguards. Silent Noise - headphones. Emergency: Canacona hospital.',
      officialWebsite: 'https://goatourism.gov.in',
      sourceReferences: ['https://goatourism.gov.in/', 'https://www.goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-11'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-20'),
    },
    // AGONDA BEACH
    {
      name: 'Agonda Beach',
      slug: 'agonda-beach',
      category: DestinationCategory.BEACH,
      subCategory: 'turtle_nesting',
      stateId: goa.id,
      districtId: getDistrict('south-goa').id,
      cityId: null,
      address: 'Agonda Beach, South Goa, Goa 403702',
      latitude: 15.0333,
      longitude: 74.0167,
      shortDescription: 'Pristine 3-km beach - Olive Ridley turtle nesting, quiet, no commercial shacks, yoga retreats, and peaceful South Goa gem.',
      fullDescription: `Agonda Beach, a pristine 3-km long beach in South Goa, is a designated turtle nesting site for Olive Ridley turtles. Unlike its commercialized neighbors, Agonda has no permanent beach shacks - only seasonal huts that are removed during nesting season (October-March).

The beach is a designated "No Commercial Activity" zone, preserving its pristine beauty. It's a haven for yoga retreats, meditation centers, and those seeking true peace. The beach is wide, clean, and lined with palm trees. The northern end has a small hill with a viewpoint.

Agonda is a turtle nesting site (Olive Ridley, October-March), and the forest department monitors nesting. The beach is quiet, with only a few seasonal huts and yoga retreats. The nearby Cabo de Rama Fort and Cotigao Wildlife Sanctuary are nearby attractions.`,
      history: `Traditional fishing village. Turtle nesting site designated. "No Commercial Activity" zone. Yoga retreat hub. Turtle conservation. Peaceful alternative to Palolem.`,
      significance: 'Turtle nesting site (Olive Ridley). No commercial shacks. Yoga retreats. Pristine 3-km beach. Quiet South Goa. Turtle conservation. Peaceful.',
      bestTimeToVisit: 'November to March; turtle nesting Oct-Mar; avoid monsoon',
      visitDuration: '2-3 days (retreat style)',
      visitingHours: JSON.stringify({ mon: '6:00-20:00', tue: '6:00-20:00', wed: '6:00-20:00', thu: '6:00-20:00', fri: '6:00-20:00', sat: '6:00-20:00', sun: '6:00-20:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '78 km from Panaji. 3 km from Palolem. Regular buses from Canacona/Margao.',
      nearestRailway: 'Canacona (3 km) / Margao (40 km)',
      nearestAirport: 'Dabolim Airport (65 km) / Mopa Airport (85 km)',
      localTransport: 'Rental bikes, taxis, auto-rickshaws. Walking on beach. Cycle for area.',
      facilities: ['parking', 'restroom', 'drinking_water', 'turtle_nesting', 'yoga_retreats', 'meditation_centers', 'viewpoint', 'pristine_beach'],
      accessibility: 'Good accessibility. Beach flat. Yoga centers accessible. Viewpoint - steps.',
      accommodation: 'Eco-huts, yoga retreat centers, homestays. No permanent shacks. Book early.',
      foodOptions: 'Yoga retreat meals (vegetarian/vegan), seafood, healthy/organic. Simple cafes.',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Agonda Beach pristine', caption: 'Pristine Agonda - turtle nesting beach', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Turtle nesting Oct-Mar (watch hatchlings). 2. Yoga retreat (book ahead). 3. No loud music/parties. 3. Carry cash - no ATMs. 4. Carry essentials - limited shops. 5. Respect quiet zone. 6. Carry torch.',
      safetyInfo: 'Very safe. Quiet. No nightlife. Turtle nesting - no disturbance. Emergency: Canacona hospital.',
      officialWebsite: 'https://goatourism.gov.in',
      sourceReferences: ['https://goatourism.gov.in/', 'https://www.goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-10'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-06-25'),
    },
    // OLD GOA CHURCHES
    {
      name: 'Basilica of Bom Jesus',
      slug: 'basilica-of-bom-jesus',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'unesco_church',
      stateId: goa.id,
      districtId: getDistrict('north-goa').id,
      cityId: null,
      address: 'Old Goa, North Goa, Goa 403402',
      latitude: 15.5009,
      longitude: 73.9117,
      shortDescription: 'UNESCO World Heritage - 16th century basilica holding St. Francis Xavier\'s incorrupt body, Baroque architecture, and Christian pilgrimage center.',
      fullDescription: `The Basilica of Bom Jesus (Good Jesus) in Old Goa is a UNESCO World Heritage Site and one of India's most revered Christian monuments. This 16th-century Baroque masterpiece (completed 1605) houses the mortal remains of St. Francis Xavier, the "Apostle of the Indies," in a silver casket - his body remarkably incorrupt since 1552.

The basilica's architecture is a stunning example of Baroque style with its three-story façade, Ionic, Doric, and Corinthian columns, and intricate basalt carvings. The interior features gilded altars, marble flooring, and the silver casket of St. Francis Xavier (exposed every 10 years, next in 2024). The church also houses paintings of St. Francis Xavier's life.

Old Goa (Velha Goa) was the Portuguese capital (1510-1843) and a UNESCO World Heritage Site with multiple churches: Se Cathedral (largest in Asia), Church of St. Francis of Assisi, Church of St. Cajetan, and the Archaeological Museum. The annual Feast of St. Francis Xavier (December 3) attracts millions.`,
      history: `Portuguese capital 1510-1843. Basilica 1594-1605. St. Francis Xavier died 1552, body brought 1553. Incorrupt body. UNESCO 1986 (Churches of Old Goa). Christian pilgrimage center.`,
      significance: 'UNESCO World Heritage. St. Francis Xavier incorrupt body. Baroque masterpiece. Old Goa churches ensemble. Christian pilgrimage. Portuguese heritage. Feast Dec 3.',
      bestTimeToVisit: 'October to March; Feast Dec 3 (millions); Exposition every 10 years (2024, 2034)',
      visitDuration: '2-3 hours (Old Goa circuit half day)',
      visitingHours: JSON.stringify({ mon: '9:00-18:30', tue: '9:00-18:30', wed: '9:00-18:30', thu: '9:00-18:30', fri: '9:00-18:30', sat: '9:00-18:30', sun: '9:00-18:30' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '10 km from Panaji via NH748. 25 km from Dabolim Airport. Regular buses from Panaji/Margao.',
      nearestRailway: 'Karmali (5 km) / Vasco da Gama (10 km)',
      nearestAirport: 'Dabolim Airport (25 km) / Mopa Airport (35 km)',
      localTransport: 'Auto-rickshaws, taxis, buses. Walking between Old Goa churches.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'silver_casket', 'paintings', 'old_goa_churches', 'archaeological_museum', 'guide_available'],
      accessibility: 'Good accessibility. Church flat. Museum accessible. Old Goa circuit walkable.',
      accommodation: 'Hotels in Panaji (10 km). Old Goa guesthouses. Budget options.',
      foodOptions: 'Goan Christian cuisine (sorpotel, vindaloo). Panaji for more options. Simple meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Basilica of Bom Jesus facade', caption: 'Baroque masterpiece housing St. Francis Xavier', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Combine with Se Cathedral, St. Francis Church, St. Cajetan (Old Goa circuit). 2. Exposition every 10 years (2024 next). 3. Feast Dec 3 - millions attend. 4. Archaeological Museum. 4. Carry water. 5. Respect dress code.',
      safetyInfo: 'Very safe. Pilgrimage site. Well-managed crowds. Emergency: 112, Goa Medical College.',
      officialWebsite: 'https://basilicaofbomjesus.org',
      sourceReferences: ['https://whc.unesco.org/en/list/234/', 'https://basilicaofbomjesus.org/'],
      lastVerifiedDate: new Date('2024-01-09'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-01'),
    },
    // SE CATHEDRAL
    {
      name: 'Se Cathedral',
      slug: 'se-cathedral',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'unesco_church',
      stateId: goa.id,
      districtId: getDistrict('north-goa').id,
      cityId: null,
      address: 'Old Goa, North Goa, Goa 403402',
      latitude: 15.5017,
      longitude: 73.9100,
      shortDescription: 'Largest church in Asia - 16th century Portuguese cathedral with Golden Bell, Tuscan architecture, and UNESCO World Heritage (Old Goa).',
      fullDescription: `The Se Cathedral (Sé Catedral de Santa Catarina) in Old Goa is the largest church in Asia and a masterpiece of Portuguese-Gothic architecture. Built between 1562-1619 to commemorate the Portuguese victory over the Muslim rulers of Goa on St. Catherine's Day (1510), this massive cathedral is dedicated to St. Catherine of Alexandria.

The cathedral's Tuscan exterior contrasts with its Corinthian interior. The famous Golden Bell (Sino de Ouro) is one of the largest in the world and its sound could be heard across Goa. The main altar is dedicated to St. Catherine with gilded reredos depicting her martyrdom. The cathedral has 15 altars and 8 chapels.

The cathedral is part of the UNESCO World Heritage "Churches and Convents of Goa" ensemble. The cross in the cathedral is said to have miraculous properties. The annual feast of St. Catherine (November 25) is celebrated grandly. The Archbishop's Palace is adjacent.`,
      history: `Built 1562-1619. Commemorates 1510 victory on St. Catherine's Day. Largest church in Asia. Golden Bell. UNESCO 1986. Archbishop's seat. Portuguese-Gothic architecture.`,
      significance: 'Largest church in Asia. Golden Bell. Portuguese-Gothic. UNESCO Old Goa. St. Catherine patronage. Archbishop\'s seat. 15 altars, 8 chapels.',
      bestTimeToVisit: 'October to March; Feast Nov 25; combine with Bom Jesus (walking distance)',
      visitDuration: '1-2 hours',
      visitingHours: JSON.stringify({ mon: '7:30-18:00', tue: '7:30-18:00', wed: '7:30-18:00', thu: '7:30-18:00', fri: '7:30-18:00', sat: '7:30-18:00', sun: '7:30-18:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: 'Old Goa, 10 km from Panaji. Walking distance from Bom Jesus. Regular buses.',
      nearestRailway: 'Karmali (5 km) / Vasco da Gama (10 km)',
      nearestAirport: 'Dabolim Airport (25 km) / Mopa Airport (35 km)',
      localTransport: 'Walking from Bom Jesus. Auto-rickshaws, taxis. Old Goa circuit walkable.',
      facilities: ['parking', 'restroom', 'drinking_water', 'golden_bell', 'altars', 'chapels', 'archbishop_palace', 'guide_available', 'old_goa_circuit'],
      accessibility: 'Good accessibility. Cathedral flat. Chapels accessible. Palace accessible.',
      accommodation: 'Hotels in Panaji (10 km). Old Goa guesthouses. Budget options.',
      foodOptions: 'Goan Christian cuisine. Panaji for more. Simple meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Se Cathedral facade', caption: 'Largest church in Asia - Portuguese-Gothic', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Combine with Bom Jesus (5 min walk). 2. Golden Bell - largest in Asia. 3. 15 altars, 8 chapels. 3. Archbishop\'s Palace adjacent. 4. Old Goa circuit half day. 5. Carry water.',
      safetyInfo: 'Very safe. Pilgrimage site. Well-maintained. Emergency: 112, Goa Medical College.',
      officialWebsite: 'https://secathedralgoa.org',
      sourceReferences: ['https://whc.unesco.org/en/list/234/', 'https://secathedralgoa.org/'],
      lastVerifiedDate: new Date('2024-01-08'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-07-10'),
    },
    // DUDHSAGAR FALLS
    {
      name: 'Dudhsagar Falls',
      slug: 'dudhsagar-falls',
      category: DestinationCategory.WATERFALL,
      subCategory: 'highest',
      stateId: goa.id,
      districtId: getDistrict('south-goa').id,
      cityId: null,
      address: 'Dudhsagar Falls, South Goa, Goa 403401',
      latitude: 15.3147,
      longitude: 74.3147,
      shortDescription: 'Sea of Milk - India\'s 5th highest waterfall (310m) on Mandovi River, 4-tier cascade through Bhagwan Mahavir Sanctuary, train passes through.',
      fullDescription: `Dudhsagar Falls (Sea of Milk), India's 5th highest waterfall at 310 meters (1,017 ft), is a spectacular four-tiered cascade on the Mandovi River in the Bhagwan Mahavir Wildlife Sanctuary. The falls resemble a sea of milk cascading down the rocky cliffs - hence the name "Dudhsagar" (Milk Ocean).

The falls are at their magnificent best during monsoon (June-September) when the Mandovi River is in full spate. The famous train route (Goa Express) passes right through the falls - a spectacular sight as the train emerges from a tunnel right before the falls.

The falls are accessible via a 14-km jeep safari from Castle Rock (Karnataka) or a 10-km trek from Kulem. The Bhagwan Mahavir Sanctuary surrounding the falls is home to tigers, leopards, gaur, and diverse birdlife. The Devil's Canyon near the falls is a popular swimming spot (post-monsoon).`,
      history: `Mandovi River source. Portuguese era - Castle Rock railway. "Sea of Milk" name. Bhagwan Mahavir Sanctuary 1978. Train through falls iconic. Monsoon spectacle.`,
      significance: 'India\'s 5th highest (310m). 4-tier cascade. Train through falls. Bhagwan Mahavir Sanctuary. Monsoon spectacle. Devil\'s Canyon. Karnataka border.',
      bestTimeToVisit: 'Monsoon (Jul-Sep) for full flow; Oct-Jan for access; avoid summer (dry)',
      visitDuration: 'Full day (jeep safari/trek)',
      visitingHours: JSON.stringify({ mon: '6:00-17:00', tue: '6:00-17:00', wed: '6:00-17:00', thu: '6:00-17:00', fri: '6:00-17:00', sat: '6:00-17:00', sun: '6:00-17:00' }),
      entryFee: '₹50 (sanctuary) + ₹500 (jeep safari) / ₹300 (trek permit)',
      entryFeeVerified: true,
      howToReachRoad: '60 km from Panaji via NH748. Castle Rock (Karnataka) - jeep safari. Kulem - trek. NH748 passes nearby.',
      nearestRailway: 'Castle Rock (Karnataka, 14 km) / Kulem (10 km) / Madgaon (30 km)',
      nearestAirport: 'Dabolim Airport (65 km) / Mopa Airport (80 km) / Belgaum (80 km)',
      localTransport: 'Jeep safari from Castle Rock (book at Mollem). Trek from Kulem (10 km). No private vehicles in sanctuary.',
      facilities: ['parking', 'restroom', 'drinking_water', 'jeep_safari', 'trekking', 'wildlife_sanctuary', 'devils_canyon', 'train_view', 'guide_available'],
      accessibility: 'Jeep safari accessible. Trek strenuous (10 km). Devil\'s Canyon accessible. No wheelchair access to falls.',
      accommodation: 'Forest rest house at Molem. Resorts near Mollem. Panaji/Margao hotels (60 km).',
      foodOptions: 'Forest canteen (simple). Mollem for meals. Carry snacks/water.',
      images: [
        { url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200', altText: 'Dudhsagar Falls monsoon', caption: 'Sea of Milk - train passing through falls', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Monsoon (Jul-Sep) for full flow. 2. Jeep safari from Castle Rock (easier). 3. Trek from Kulem (10 km, moderate). 3. Train through falls - check schedule. 4. Devil\'s Canyon swim (post-monsoon). 4. Carry raincoat, leech socks monsoon. 5. No private vehicles in sanctuary.',
      safetyInfo: 'Safe on jeep/trek. Monsoon - leeches, slippery. Strong currents - no swimming near falls. Sanctuary rules. Emergency: Margao hospital.',
      officialWebsite: 'https://goaforest.gov.in',
      sourceReferences: ['https://goaforest.gov.in/', 'https://goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-07'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-15'),
    },
    // FORT AGUADA
    {
      name: 'Fort Aguada',
      slug: 'fort-aguada',
      category: DestinationCategory.FORT,
      subCategory: 'coastal',
      stateId: goa.id,
      districtId: getDistrict('north-goa').id,
      cityId: null,
      address: 'Fort Aguada, North Goa, Goa 403514',
      latitude: 15.4917,
      longitude: 73.7683,
      shortDescription: '17th century Portuguese fort - lighthouse, freshwater spring, Sinquerim Beach views, and Bollywood filming location (Dil Chahta Hai).',
      fullDescription: `Fort Aguada, a well-preserved 17th-century Portuguese fort, stands majestically on the Sinquerim Beach overlooking the Arabian Sea. Built in 1612 to defend against Dutch and Maratha invasions, this massive fort features a four-story lighthouse (one of Asia's oldest), a massive freshwater spring (aguada = water) that supplied ships, and massive walls with 79 cannons.

The fort's upper fort served as a watering station for ships, while the lower fort housed the garrison. The lighthouse (1864) guided ships for over a century. The fort's ramparts offer stunning views of the Arabian Sea, the Mandovi River estuary, and the surrounding coastline.

The fort gained pop culture fame as the filming location for the iconic "Dil Chahta Hai" climax scene. The adjacent Sinquerim Beach is popular for water sports. The fort is beautifully illuminated at night. The nearby Reis Magos Fort (across the river) complements the defense system.`,
      history: `Built 1612 (Portuguese). Defense against Dutch/Marathas. Aguada = water (spring). Lighthouse 1864 (Asia's oldest). 79 cannons. Dil Chahta Hai filming. Never conquered.`,
      significance: '17th century Portuguese fort. Aguada = water spring. Lighthouse (Asia\'s oldest). 79 cannons. Sinquerim Beach. Dil Chahta Hai location. Never conquered. Mandovi estuary views.',
      bestTimeToVisit: 'October to March; sunset for views; avoid monsoon',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '9:30-18:00', tue: '9:30-18:00', wed: '9:30-18:00', thu: '9:30-18:00', fri: '9:30-18:00', sat: '9:30-18:00', sun: '9:30-18:00' }),
      entryFee: '₹25 Indians, ₹300 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '18 km from Panaji via NH66. 8 km from Calangute. Sinquerim Beach road. Regular buses/taxis.',
      nearestRailway: 'Thivim (20 km) / Karmali (10 km)',
      nearestAirport: 'Dabolim Airport (35 km) / Mopa Airport (45 km)',
      localTransport: 'Taxis, auto-rickshaws, rental bikes. Walking from Sinquerim Beach.',
      facilities: ['parking', 'restroom', 'drinking_water', 'lighthouse', 'spring', 'cannons', 'ramparts', 'sinquerim_beach', 'dil_chahta_hai_spot', 'guide_available'],
      accessibility: 'Partially accessible. Ramparts have steps. Lighthouse - spiral staircase. Lower fort accessible. Beach accessible.',
      accommodation: 'Taj Fort Aguada Resort (luxury), hotels in Candolim/Calangute. Budget in Panaji.',
      foodOptions: 'Sinquerim Beach shacks. Taj resort dining. Candolim/Calangute for more.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Fort Aguada lighthouse', caption: '17th century fort with Asia\'s oldest lighthouse', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Sunset from ramparts. 2. Lighthouse climb (if open). 3. Sinquerim Beach water sports. 3. Dil Chahta Hai spot. 4. Combine with Reis Magos Fort (ferry). 4. Carry water, sunscreen. 5. Carry torch for lighthouse.',
      safetyInfo: 'Safe. Lighthouse - spiral stairs. Ramparts - railings. Beach - lifeguards. Emergency: 112.',
      officialWebsite: 'https://goatourism.gov.in',
      sourceReferences: ['https://goatourism.gov.in/', 'https://www.goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-06'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-20'),
    },
    // CHAPORA FORT
    {
      name: 'Chapora Fort',
      slug: 'chapora-fort',
      category: DestinationCategory.FORT,
      subCategory: 'hill_fort',
      stateId: goa.id,
      districtId: getDistrict('north-goa').id,
      cityId: null,
      address: 'Chapora Fort, North Goa, Goa 403509',
      latitude: 15.5958,
      longitude: 73.7333,
      shortDescription: 'Dil Chahta Hai fame - hilltop fort with panoramic views of Vagator/Chapora rivers, Arabian Sea, and red laterite cliffs.',
      fullDescription: `Chapora Fort, perched on a hillock overlooking the Chapora River and Vagator Beach, is famous as the filming location for the iconic "Dil Chahta Hai" climax scene. Originally built by Adil Shah of Bijapur and rebuilt by the Portuguese in 1717, this hill fort offers breathtaking panoramic views.

The fort's laterite walls and bastions command views of the Chapora River meeting the Arabian Sea, the red cliffs of Vagator Beach, the Arabian Sea horizon, and the surrounding coconut groves. The fort's zigzag walls and steep approach made it strategically important.

The fort is a popular sunset spot, with the golden light painting the river and sea in magical hues. The steep climb up the laterite steps is rewarded with 360-degree views. The fort's ruins - walls, bastions, and the Muslim shrine - tell stories of Adil Shahi and Portuguese rule.`,
      history: `Adil Shah (Bijapur) original. Portuguese rebuilt 1717. Chapora River defense. Abandoned 1892. Dil Chahta Hai (2001) fame. Popular sunset spot. Laterite construction.`,
      significance: 'Dil Chahta Hai fame. Panoramic views (river, sea, Vagator cliffs). Chapora River meeting Arabian Sea. Adil Shahi + Portuguese. Sunset spot. Laterite fort.',
      bestTimeToVisit: 'October to March; sunset for photography; avoid monsoon (slippery)',
      visitDuration: '1-2 hours',
      visitingHours: JSON.stringify({ mon: '9:00-18:30', tue: '9:00-18:30', wed: '9:00-18:30', thu: '9:00-18:30', fri: '9:00-18:30', sat: '9:00-18:30', sun: '9:00-18:30' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '10 km from Mapusa. 22 km from Panaji. Chapora village road. Steep climb (10 min). Regular transport from Mapusa/Panaji.',
      nearestRailway: 'Thivim (16 km) / Karmali (10 km)',
      nearestAirport: 'Dabolim Airport (45 km) / Mopa Airport (55 km)',
      localTransport: 'Rental bikes, taxis, auto-rickshaws. Steep walk up (10 min). Taxis from Mapusa.',
      facilities: ['parking', 'restroom', 'drinking_water', 'views', 'dil_chahta_hai_spot', 'river_views', 'vagator_views', 'sunset_point', 'guide_available'],
      accessibility: 'Limited. Steep laterite steps (10 min climb). Uneven surfaces. No wheelchair access. Sunset viewpoints accessible from top.',
      accommodation: 'Hotels in Vagator/Anjuna (cliff-top). Mapusa budget. Panaji for more options.',
      foodOptions: 'Vagator cliff cafes (Thalassa, Antares). Mapusa for Goan cuisine. Panaji for more.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Chapora Fort sunset', caption: 'Dil Chahta Hai fort at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Sunset for best views/photos. 2. Dil Chahta Hai spot. 3. Combine with Vagator Beach (below). 3. Carry water, torch. 4. Steep climb - wear shoes. 5. Monsoon - slippery, avoid. 6. Carry camera.',
      safetyInfo: 'Safe. Steps steep/uneven. Edges - stay back. Monsoon - slippery, avoid. Emergency: 112.',
      officialWebsite: 'https://goatourism.gov.in',
      sourceReferences: ['https://goatourism.gov.in/', 'https://www.goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-05'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-01'),
    },
    // DIVAR ISLAND
    {
      name: 'Divar Island',
      slug: 'divar-island',
      category: DestinationCategory.ISLAND,
      subCategory: 'river_island',
      stateId: goa.id,
      districtId: getDistrict('north-goa').id,
      cityId: null,
      address: 'Divar Island, North Goa, Goa 403403',
      latitude: 15.5500,
      longitude: 73.9500,
      shortDescription: 'Serene Mandovi River island - Portuguese villages, paddy fields, Our Lady of Compassion Church, Bonderam festival, and ferry ride from Old Goa.',
      fullDescription: `Divar Island, a serene island in the Mandovi River accessible only by ferry from Old Goa, is a step back in time. This peaceful island preserves its Portuguese-era villages (Piedade, São Matias, Goltim, Navelim), verdant paddy fields, ancient temples, and beautiful churches.

The island's highlights include the Our Lady of Compassion Church (17th century), the ancient Saptakoteshwar Temple (relocated from Goa Velha), the Bonderam Festival (August - mock battle with flags), and the tranquil village lanes with Portuguese-style houses. The island is free from heavy tourism and traffic.

The ferry ride from Old Goa (Ribandar) takes 10 minutes and offers beautiful river views. The island's slow pace, cycling paths through paddy fields, and the annual Bonderam Festival (August - unique flag festival with mock battles) make it a unique Goa experience.`,
      history: `Ancient Saptakoteshwar Temple (Kadamba). Portuguese 1510. Villages - Piedade, S. Matias, Goltim, Navelim. Bonderam Festival (flag mock battle). Slow tourism.`,
      significance: 'Mandovi River island. Portuguese villages. Paddy fields. Bonderam Festival (Aug). Ferry from Old Goa. Slow tourism. Saptakoteshwar Temple. No heavy tourism.',
      bestTimeToVisit: 'October to March; Bonderam Festival (Aug) for unique culture',
      visitDuration: 'Half day (ferry + cycling)',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (ferry ₹10-20)',
      entryFeeVerified: true,
      howToReachRoad: 'Ferry from Ribandar (Old Goa) - 10 min. 10 km from Panaji. Ferry every 30 min.',
      nearestRailway: 'Karmali (5 km to ferry) / Vasco da Gama (10 km)',
      nearestAirport: 'Dabolim Airport (25 km) / Mopa Airport (35 km)',
      localTransport: 'Ferry (10 min). Cycling (best) - rent at ferry. Walking. Auto-rickshaws on island.',
      facilities: ['parking', 'restroom', 'drinking_water', 'ferry', 'cycling', 'churches', 'temple', 'paddy_fields', 'bonderam_festival', 'cafeteria'],
      accessibility: 'Ferry accessible. Cycling flat. Village lanes narrow. Churches have steps. Temple has steps.',
      accommodation: 'Homestays on island (few). Old Goa/Panaji for hotels. Day trip recommended.',
      foodOptions: 'Goan Christian cuisine. Village simple meals. Fish curry rice. Local toddy.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Divar Island paddy fields', caption: 'Serene paddy fields and Portuguese villages', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Rent cycle at ferry (best exploration). 2. Visit all 3 churches. 3. Bonderam Festival (Aug) unique. 3. Saptakoteshwar Temple history. 4. Carry water, snacks. 5. Slow pace - relax. 6. Carry cash.',
      safetyInfo: 'Very safe. Quiet island. No nightlife. Ferry safe. Emergency: Panaji/Goa Medical College.',
      officialWebsite: 'https://goatourism.gov.in',
      sourceReferences: ['https://goatourism.gov.in/', 'https://www.goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-04'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-10'),
    },
    // GRAND ISLAND
    {
      name: 'Grand Island (Ilha Grande)',
      slug: 'grand-island',
      category: DestinationCategory.ISLAND,
      subCategory: 'marine_island',
      stateId: goa.id,
      districtId: getDistrict('south-goa').id,
      cityId: null,
      address: 'Grand Island, South Goa, Goa',
      latitude: 15.3500,
      longitude: 73.7500,
      shortDescription: 'Marine paradise - scuba diving, snorkeling, dolphin watching, shipwreck diving, and pristine beaches off Vasco da Gama coast.',
      fullDescription: `Grand Island (Ilha Grande), located off the coast of Vasco da Gama, is Goa's premier marine adventure destination. This uninhabited island, 2 km offshore, offers world-class scuba diving, snorkeling, dolphin watching, and shipwreck exploration in crystal-clear waters.

The island's coral reefs host diverse marine life - colorful reef fish, sea turtles, rays, and occasional reef sharks. The famous shipwrecks (SS Rita, MV River Princess) attract wreck divers. Dolphin watching tours (bottlenose and humpback) operate from Bogmalo and Vasco. The island's beaches are pristine and often deserted.

Day trips include boat rides from Bogmalo/Vasco, multiple dive sites (Davy Jones Locker, Surge City, Bounty Bay), and beach BBQs. The island is a marine sanctuary with rich biodiversity. Non-divers can enjoy snorkeling and glass-bottom boat rides.`,
      history: `Portuguese era - strategic island. Shipwrecks (colonial trade). Marine sanctuary. Scuba destination 1990s+. Shipwrecks - SS Rita, MV River Princess. Marine biodiversity hotspot.`,
      significance: 'Goa\'s premier scuba/snorkel. Shipwrecks. Dolphin watching. Coral reefs. Marine sanctuary. 2 km offshore. Day trips from Bogmalo/Vasco.',
      bestTimeToVisit: 'October to May (best visibility); Monsoon closed (Jun-Sep rough seas)',
      visitDuration: 'Full day (boat trip + diving)',
      visitingHours: JSON.stringify({ mon: '8:00-17:00', tue: '8:00-17:00', wed: '8:00-17:00', thu: '8:00-17:00', fri: '8:00-17:00', sat: '8:00-17:00', sun: '8:00-17:00' }),
      entryFee: 'Free (diving ₹4,000-8,000; snorkeling ₹1,500; dolphin trip ₹1,000; boat ₹2,000)',
      entryFeeVerified: true,
      howToReachRoad: 'Boat from Bogmalo (15 min) / Vasco (20 min). 30 km from Panaji. Dive operators provide transfers.',
      nearestRailway: 'Vasco da Gama (5 km to jetty)',
      nearestAirport: 'Dabolim Airport (5 km) / Mopa Airport (35 km)',
      localTransport: 'Boat from Bogmalo/Vasco (dive operators provide). Dive boats. Glass-bottom boats.',
      facilities: ['parking', 'restroom', 'drinking_water', 'scuba_diving', 'snorkeling', 'dolphin_watching', 'shipwrecks', 'coral_reefs', 'beach_bbq', 'glass_bottom_boat'],
      accessibility: 'Boat access only. Diving requires certification. Snorkeling basic swimming. Glass-bottom boat accessible.',
      accommodation: 'Hotels in Vasco/Bogmalo. Dive resorts. Panaji/Margao for more options.',
      foodOptions: 'Beach BBQ (dive operators). Goan seafood in Vasco. Fresh catch BBQ.',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Grand Island scuba diving', caption: 'Scuba diving at Grand Island coral reefs', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Book dive operator in advance (PADI certified). 2. Oct-May best visibility. 3. Dolphin watching morning. 3. Shipwreck dives for certified. 4. Carry underwater camera. 5. Carry seasickness meds. 6. Carry towel, change.',
      safetyInfo: 'Dive operators certified. Safety briefings. Buddy system. Weather dependent. Monsoon closed. Emergency: Vasco hospital/Goa Medical College.',
      officialWebsite: 'https://goatourism.gov.in',
      sourceReferences: ['https://goatourism.gov.in/', 'https://www.goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-03'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-15'),
    },
    // SPICE PLANTATIONS
    {
      name: 'Sahakari Spice Farm',
      slug: 'sahakari-spice-farm',
      category: DestinationCategory.FOOD_EXPERIENCE,
      subCategory: 'spice_plantation',
      stateId: goa.id,
      districtId: getDistrict('north-goa').id,
      cityId: null,
      address: 'Sahakari Spice Farm, Curti, Ponda, North Goa, Goa 403401',
      latitude: 15.4000,
      longitude: 74.0167,
      shortDescription: 'Authentic spice plantation tour - organic spices, traditional lunch, elephant bath, and Goan cultural experience in Ponda.',
      fullDescription: `Sahakari Spice Farm in Ponda offers an authentic Goan spice plantation experience. Spread across lush green acres, this family-run farm grows organic spices - black pepper, cardamom, cinnamon, nutmeg, cloves, vanilla, and exotic spices like allspice and long pepper.

The guided tour includes walking through the spice gardens, learning about cultivation and medicinal uses, a traditional Goan lunch served on banana leaves (fish curry rice, sol kadhi, bebinca), elephant bath and feeding (ethical), and a cultural program with folk dances. The farm also produces cashew feni (distilled cashew apple liquor) and coconut feni.

The experience is educational, immersive, and supports sustainable agriculture. The farm shop sells organic spices, feni, and handicrafts. It's a perfect half-day trip from Panaji (30 km) or beaches (40 km).`,
      history: `Family-run since 1980s. Organic farming. Traditional Goan lunch. Elephant interaction. Cultural preservation. Sustainable tourism. Ponda - temple town.`,
      significance: 'Authentic spice plantation. Organic spices. Traditional Goan lunch (banana leaf). Elephant bath (ethical). Folk dances. Cashew/coconut feni. Sustainable tourism. Ponda location.',
      bestTimeToVisit: 'October to March; morning tour (9 AM) best; avoid monsoon (slippery)',
      visitDuration: '3-4 hours (guided tour + lunch)',
      visitingHours: JSON.stringify({ mon: '9:00-16:00', tue: '9:00-16:00', wed: '9:00-16:00', thu: '9:00-16:00', fri: '9:00-16:00', sat: '9:00-16:00', sun: '9:00-16:00' }),
      entryFee: '₹1,500 (tour + lunch + elephant)',
      entryFeeVerified: true,
      howToReachRoad: '30 km from Panaji via NH748. 40 km from beaches. Ponda town. Regular buses/taxis.',
      nearestRailway: 'Karmali (15 km) / Madgaon (25 km)',
      nearestAirport: 'Dabolim Airport (30 km) / Mopa Airport (40 km)',
      localTransport: 'Taxis, auto-rickshaws from Ponda/Panaji. Farm provides pickup (book ahead).',
      facilities: ['parking', 'restroom', 'drinking_water', 'guided_tour', 'spice_gardens', 'traditional_lunch', 'elephant_interaction', 'folk_dance', 'feni_tasting', 'shop'],
      accessibility: 'Partially accessible. Farm paths uneven. Lunch area accessible. Elephant area - steps. Shop accessible.',
      accommodation: 'Hotels in Ponda. Panaji/Margao for more options. Day trip from beaches.',
      foodOptions: 'Traditional Goan lunch (banana leaf) - fish curry rice, sol kadhi, bebinca. Feni tasting. Organic spices.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Sahakari Spice Farm plantation', caption: 'Organic spice gardens and traditional lunch', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Morning tour (9 AM) best. 2. Wear comfortable shoes. 3. Carry mosquito repellent. 3. Try feni (cashew/coconut). 4. Buy organic spices. 4. Elephant bath - ethical. 5. Carry water. 6. Combine with temples (Ponda).',
      safetyInfo: 'Safe. Family-run. Elephant - supervised. Farm paths - watch step. Emergency: Ponda/Goa Medical College.',
      officialWebsite: 'https://sahakarispicefarm.com',
      sourceReferences: ['https://sahakarispicefarm.com/', 'https://goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-02'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-20'),
    },
    // MORMUGAO FORT
    {
      name: 'Mormugao Fort',
      slug: 'mormugao-fort',
      category: DestinationCategory.FORT,
      subCategory: 'coastal',
      stateId: goa.id,
      districtId: getDistrict('south-goa').id,
      cityId: getCity('vasco-da-gama')?.id,
      address: 'Mormugao Fort, Vasco da Gama, South Goa, Goa 403803',
      latitude: 15.4167,
      longitude: 73.8000,
      shortDescription: 'Portuguese coastal fortress - guarding Mormugao harbor, lighthouse, naval base views, and maritime history near Vasco da Gama.',
      fullDescription: `Mormugao Fort, built by the Portuguese in 1624 to protect the strategic Mormugao harbor, is a massive coastal fortress at the mouth of the Zuari River. This fort played a crucial role in controlling maritime trade and defending Portuguese Goa's western flank.

The fort's massive laterite walls, bastions, and the lighthouse (still operational) command views of the Arabian Sea, the Zuari River estuary, the Mormugao Port (India's largest iron ore export port), and the Indian Naval Base INS Hansa. The fort's chapel and barracks ruins tell stories of Portuguese maritime power.

The fort is adjacent to the Mormugao Port Trust area and the Indian Navy's INS Hansa. The nearby Vasco da Gama city is Goa's commercial hub. The fort's ramparts offer views of ships entering the harbor, the naval air station, and the sunset over the Arabian Sea.`,
      history: `Built 1624 (Portuguese). Mormugao harbor defense. Portuguese maritime power. Lighthouse operational. Naval base INS Hansa adjacent. Port trust. Maritime history.`,
      significance: 'Portuguese coastal fortress. Mormugao harbor defense. Lighthouse. Naval base views. Port operations. Maritime trade history. Vasco da Gama adjacent.',
      bestTimeToVisit: 'October to March; sunset for harbor views; avoid monsoon',
      visitDuration: '1-2 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:30', tue: '9:30-17:30', wed: '9:30-17:30', thu: '9:30-17:30', fri: '9:30-17:30', sat: '9:30-17:30', sun: '9:30-17:30' }),
      entryFee: 'Free (restricted areas - naval base)',
      entryFeeVerified: true,
      howToReachRoad: 'Vasco da Gama city. 4 km from Vasco station. 30 km from Panaji. NH66 passes nearby.',
      nearestRailway: 'Vasco da Gama (2 km)',
      nearestAirport: 'Dabolim Airport (5 km) / Mopa Airport (35 km)',
      localTransport: 'Auto-rickshaws, taxis from Vasco. Walking from city. Restricted naval areas.',
      facilities: ['parking', 'restroom', 'drinking_water', 'lighthouse', 'harbor_views', 'naval_base_views', 'chapel_ruins', 'cannons', 'guide_available'],
      accessibility: 'Partially accessible. Some areas restricted (naval base). Ramparts have steps. Chapel accessible.',
      accommodation: 'Hotels in Vasco da Gama. Port trust guest house. Mormugao area hotels.',
      foodOptions: 'Vasco da Gama - Goan, Maharashtrian, seafood. Port canteen. Simple meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Mormugao Fort lighthouse', caption: 'Coastal fortress guarding Mormugao harbor', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Sunset for harbor/naval views. 2. Restricted areas - respect signs. 3. Combine with Vasco city exploration. 3. Dabolim Airport nearby. 4. Carry ID (naval area). 5. Carry water. 6. Carry camera.',
      safetyInfo: 'Safe. Naval area - restricted zones. Follow signs. Lighthouse - stairs. Emergency: Vasco hospital/Goa Medical College.',
      officialWebsite: 'https://goatourism.gov.in',
      sourceReferences: ['https://goatourism.gov.in/', 'https://www.goatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-01'),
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
  const stateCount = await prisma.destination.count({ where: { stateId: goa.id, isPublished: true } })
  await prisma.state.update({ where: { id: goa.id }, data: { destinationCount: stateCount } })

  console.log('🎉 Goa seeding complete!')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })