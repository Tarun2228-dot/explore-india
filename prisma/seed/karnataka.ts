import { PrismaClient, DestinationCategory, VerificationStatus, StateType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Karnataka data...')
  
  const india = await prisma.country.findUnique({ where: { code: 'IN' } })
  if (!india) throw new Error('India not found')

  const karnataka = await prisma.state.upsert({
    where: { slug: 'karnataka' },
    update: {},
    create: {
      name: 'Karnataka',
      slug: 'karnataka',
      code: 'KA',
      type: StateType.STATE,
      countryId: india.id,
      description: 'Karnataka, in southwest India, blends ancient temple architecture with lush Western Ghats biodiversity. From the UNESCO World Heritage sites of Hampi and Pattadakal to the coffee hills of Coorg and the tech hub of Bengaluru, the state offers incredible diversity.',
      shortIntro: 'Temples, tech, coffee hills & UNESCO sites - South India\'s cultural powerhouse.',
      heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200',
      destinationCount: 0,
      isLaunched: true,
      sortOrder: 3,
    },
  })

  const districtsData = [
    { name: 'Bagalkot', slug: 'bagalkot', lat: 16.1850, lng: 75.6980 },
    { name: 'Ballari', slug: 'ballari', lat: 15.1394, lng: 76.9214 },
    { name: 'Belagavi', slug: 'belagavi', lat: 15.8497, lng: 74.4977 },
    { name: 'Bengaluru Rural', slug: 'bengaluru-rural', lat: 13.1979, lng: 77.7063 },
    { name: 'Bengaluru Urban', slug: 'bengaluru-urban', lat: 12.9716, lng: 77.5946 },
    { name: 'Bidar', slug: 'bidar', lat: 17.9104, lng: 77.5199 },
    { name: 'Chamarajanagar', slug: 'chamarajanagar', lat: 11.9265, lng: 76.9412 },
    { name: 'Chikballapur', slug: 'chikballapur', lat: 13.4355, lng: 77.7315 },
    { name: 'Chikkamagaluru', slug: 'chikkamagaluru', lat: 13.3161, lng: 75.7720 },
    { name: 'Chitradurga', slug: 'chitradurga', lat: 14.2251, lng: 76.3980 },
    { name: 'Dakshina Kannada', slug: 'dakshina-kannada', lat: 12.8438, lng: 74.8410 },
    { name: 'Davanagere', slug: 'davanagere', lat: 14.4644, lng: 75.9218 },
    { name: 'Dharwad', slug: 'dharwad', lat: 15.4589, lng: 75.0078 },
    { name: 'Gadag', slug: 'gadag', lat: 15.4313, lng: 75.6355 },
    { name: 'Hassan', slug: 'hassan', lat: 13.0033, lng: 76.1004 },
    { name: 'Haveri', slug: 'haveri', lat: 14.7951, lng: 75.3990 },
    { name: 'Kalaburagi', slug: 'kalaburagi', lat: 17.3297, lng: 76.8343 },
    { name: 'Kodagu', slug: 'kodagu', lat: 12.3375, lng: 75.8069 },
    { name: 'Kolar', slug: 'kolar', lat: 13.1319, lng: 78.1280 },
    { name: 'Koppal', slug: 'koppal', lat: 15.3520, lng: 76.1580 },
    { name: 'Mandya', slug: 'mandya', lat: 12.5236, lng: 76.8956 },
    { name: 'Mysuru', slug: 'mysuru', lat: 12.2958, lng: 76.6394 },
    { name: 'Raichur', slug: 'raichur', lat: 16.2076, lng: 77.3552 },
    { name: 'Ramanagara', slug: 'ramanagara', lat: 12.7214, lng: 77.2811 },
    { name: 'Shivamogga', slug: 'shivamogga', lat: 13.9299, lng: 75.5681 },
    { name: 'Tumakuru', slug: 'tumakuru', lat: 13.3409, lng: 77.1010 },
    { name: 'Udupi', slug: 'udupi', lat: 13.3409, lng: 74.7421 },
    { name: 'Uttara Kannada', slug: 'uttara-kannada', lat: 14.6686, lng: 74.3201 },
    { name: 'Vijayanagara', slug: 'vijayanagara', lat: 15.3350, lng: 76.4600 },
    { name: 'Yadgir', slug: 'yadgir', lat: 16.7619, lng: 77.1376 },
  ]

  const districts: Array<{ id: string; name: string; slug: string; stateId: string; latitude: number | null; longitude: number | null }> = []
  for (const d of districtsData) {
    const district = await prisma.district.upsert({
      where: { stateId_slug: { stateId: karnataka.id, slug: d.slug } },
      update: {},
      create: { name: d.name, slug: d.slug, stateId: karnataka.id, latitude: d.lat, longitude: d.lng, destinationCount: 0 },
    })
    districts.push(district)
  }
  console.log(`✅ Created ${districts.length} districts`)

  const getDistrict = (slug: string) => districts.find(d => d.slug === slug)!

  const citiesData = [
    { name: 'Bengaluru', slug: 'bengaluru', districtSlug: 'bengaluru-urban', lat: 12.9716, lng: 77.5946 },
    { name: 'Mysuru', slug: 'mysuru', districtSlug: 'mysuru', lat: 12.2958, lng: 76.6394 },
    { name: 'Hubballi-Dharwad', slug: 'hubballi-dharwad', districtSlug: 'dharwad', lat: 15.3647, lng: 75.1240 },
    { name: 'Mangaluru', slug: 'mangaluru', districtSlug: 'dakshina-kannada', lat: 12.9141, lng: 74.8560 },
    { name: 'Belagavi', slug: 'belagavi', districtSlug: 'belagavi', lat: 15.8497, lng: 74.4977 },
    { name: 'Kalaburagi', slug: 'kalaburagi', districtSlug: 'kalaburagi', lat: 17.3297, lng: 76.8343 },
    { name: 'Davanagere', slug: 'davanagere', districtSlug: 'davanagere', lat: 14.4644, lng: 75.9218 },
    { name: 'Ballari', slug: 'ballari', districtSlug: 'ballari', lat: 15.1394, lng: 76.9214 },
    { name: 'Shivamogga', slug: 'shivamogga', districtSlug: 'shivamogga', lat: 13.9299, lng: 75.5681 },
    { name: 'Tumakuru', slug: 'tumakuru', districtSlug: 'tumakuru', lat: 13.3409, lng: 77.1010 },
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
    // HAMPI - UNESCO World Heritage
    {
      name: 'Hampi',
      slug: 'hampi',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'unesco',
      stateId: karnataka.id,
      districtId: getDistrict('vijayanagara').id,
      cityId: null,
      address: 'Hampi, Vijayanagara District, Karnataka 583239',
      latitude: 15.3350,
      longitude: 76.4600,
      shortDescription: 'UNESCO World Heritage Site - ruins of Vijayanagara Empire capital with 1600+ monuments across 41 sq km.',
      fullDescription: `Hampi, the ruined capital of the Vijayanagara Empire (14th-16th centuries), is one of India's most spectacular archaeological sites. Spread across 41 sq km along the Tungabhadra River, this UNESCO World Heritage Site contains over 1,600 surviving monuments including temples, palaces, aquatic structures, ancient market streets, royal pavilions, bastions, and platforms.

The landscape is surreal - massive boulders strewn across hills and valleys, with ancient structures emerging from the rocky terrain. Key monuments include the Virupaksha Temple (still active), Vittala Temple with its iconic stone chariot, the Royal Enclosure, Lotus Mahal, Elephant Stables, and the massive monolithic statues of Narasimha and Ganesha.

Hampi was one of the richest and largest cities in the world during its peak (1500-1565 CE) before being sacked by Deccan Sultanates. The site's unique landscape of giant boulders creates a natural fortress.`,
      history: `Capital of Vijayanagara Empire (1336-1565 CE). Peak under Krishnadevaraya (1509-1529). Sacked in 1565 after Battle of Talikota. Rediscovered by Colin Mackenzie in 1800. UNESCO listing in 1986.`,
      significance: 'UNESCO World Heritage. Vijayanagara capital. 1600+ monuments. Unique boulder landscape. Major archaeological site.',
      bestTimeToVisit: 'October to March; avoid summer (very hot)',
      visitDuration: '2-3 days recommended',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹40 Indians, ₹600 Foreigners (combined ticket for main sites)',
      entryFeeVerified: true,
      howToReachRoad: '350 km from Bengaluru via NH48. 13 km from Hospet. Regular KSRTC buses from Bengaluru, Goa, Hyderabad.',
      nearestRailway: 'Hospet Junction (13 km) - well connected',
      nearestAirport: 'Hubli (145 km) / Bengaluru (350 km)',
      localTransport: 'Auto-rickshaws, bicycles, mopeds for hire. Coracle rides on Tungabhadra.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'guide_available', 'cafeteria', 'coracle_rides'],
      accessibility: 'Partially accessible. Main temples have steps. Rocky terrain. Bicycle/moped recommended.',
      accommodation: 'KSTDC Mayura Hotel, homestays, guesthouses in Hampi Bazaar. Hospet has more options.',
      foodOptions: 'Simple vegetarian meals. Israeli cafes popular. Karnataka thali.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Hampi stone chariot', caption: 'Iconic Vittala Temple stone chariot', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Rent bicycle/moped - best way to explore. 2. Start early (6 AM) to beat heat/crowds. 3. Carry water, sunscreen, hat. 4. Hire ASI guide (₹500/day). 5. Sunset at Matanga Hill. 6. Coracle ride at sunset.',
      safetyInfo: 'Safe. Boulders can be slippery. Monsoon - paths muddy. Emergency: Hospet hospital.',
      officialWebsite: 'https://hampi.in',
      sourceReferences: ['https://whc.unesco.org/en/list/241/', 'https://asi.nic.in/'],
      lastVerifiedDate: new Date('2024-01-15'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-01'),
    },
    // MYSURU PALACE
    {
      name: 'Mysuru Palace',
      slug: 'mysuru-palace',
      category: DestinationCategory.PALACE,
      subCategory: 'royal',
      stateId: karnataka.id,
      districtId: getDistrict('mysuru').id,
      cityId: getCity('mysuru')?.id,
      address: 'Mysuru Palace, Mysuru, Karnataka 570001',
      latitude: 12.3052,
      longitude: 76.6552,
      shortDescription: 'Magnificent Indo-Saracenic royal palace - seat of Wodeyar dynasty, illuminated with 97,000 lights on Sundays.',
      fullDescription: `The Mysuru Palace (Amba Vilas Palace) is one of India's most magnificent royal palaces and the official residence of the Wodeyar dynasty. Built in Indo-Saracenic style blending Hindu, Muslim, Rajput, and Gothic architectures, the three-story stone palace with marble domes and a 145-foot five-story tower is a visual masterpiece.

The palace was commissioned in 1897 by Maharaja Krishnaraja Wodeyar IV and completed in 1912 by British architect Henry Irwin. The interior features ornate ceilings, stained glass, chandeliers, Belgian mirrors, and intricate carvings. The Durbar Hall has a stunning gold throne. The palace houses a remarkable collection of art, weapons, and royal memorabilia.

The palace is illuminated with 97,000 lights on Sundays and public holidays (7-7:45 PM), creating a breathtaking spectacle. The annual Dasara festival (10 days in Sep/Oct) sees the palace at its grandest with processions, cultural programs, and the golden howdah on the royal elephant.`,
      history: `Original wooden palace burnt in 1897. Current palace built 1897-1912 by Henry Irwin. Wodeyar dynasty ruled 1399-1947. Palace became government property after independence but remains royal residence.`,
      significance: 'Second most visited monument in India after Taj Mahal. Indo-Saracenic architecture masterpiece. Dasara festival grandeur. Royal heritage symbol.',
      bestTimeToVisit: 'October to March; Dasara (Sep/Oct) for illuminated palace',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '10:00-17:30', tue: '10:00-17:30', wed: '10:00-17:30', thu: '10:00-17:30', fri: '10:00-17:30', sat: '10:00-17:30', sun: '10:00-17:30' }),
      entryFee: '₹70 Indians, ₹200 Foreigners (includes audio guide); ₹40 for museum only',
      entryFeeVerified: true,
      howToReachRoad: '145 km from Bengaluru via NH275 (3 hrs). Well connected by KSRTC buses, trains.',
      nearestRailway: 'Mysuru Junction (2 km) - major station',
      nearestAirport: 'Mysuru Airport (12 km) / Bengaluru (145 km)',
      localTransport: 'Auto-rickshaws, tongas (horse carriages), city buses, taxis.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'audio_guide', 'souvenir_shop', 'cafeteria'],
      accessibility: 'Good accessibility. Ramps available. Ground floor accessible. Upper floors have stairs.',
      accommodation: 'KSTDC Mayura Hotel, luxury hotels (Lalitha Mahal), budget options. Book early during Dasara.',
      foodOptions: 'Palace restaurant (veg). Mysuru pak, Mysuru masala dosa. Traditional Karnataka cuisine.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Mysuru Palace illuminated', caption: 'Palace illuminated with 97,000 lights', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit 10 AM or 3 PM for best light. 2. Sunday 7 PM for illumination (free entry after 7 PM). 3. Audio guide recommended. 4. Remove shoes at entrance. 5. Photography allowed (no flash inside). 6. Combine with Chamundi Hill, Brindavan Gardens.',
      safetyInfo: 'Very safe. Security checks at entry. Crowded during Dasara. Emergency: 112.',
      officialWebsite: 'https://mysorepalace.karnataka.gov.in',
      sourceReferences: ['https://mysorepalace.karnataka.gov.in/', 'https://karnatakatravel.in/'],
      lastVerifiedDate: new Date('2024-01-14'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-10'),
    },
    // COORG (KODAGU)
    {
      name: 'Coorg (Kodagu)',
      slug: 'coorg',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'hill_station',
      stateId: karnataka.id,
      districtId: getDistrict('kodagu').id,
      cityId: null,
      address: 'Madikeri, Kodagu District, Karnataka 571201',
      latitude: 12.4244,
      longitude: 75.7382,
      shortDescription: 'Scotland of India - misty coffee plantations, spice gardens, waterfalls, and rich Kodava warrior culture.',
      fullDescription: `Coorg (Kodagu), often called the "Scotland of India," is a stunning hill district in the Western Ghats at 900-1,750 meters elevation. Famous for its coffee plantations (producing 40% of India's coffee), spice gardens (pepper, cardamom), misty mountains, and the unique Kodava warrior culture.

The district headquarters Madikeri (Mercara) sits at 1,170 meters with attractions like Raja's Seat (sunset point), Madikeri Fort, Omkareshwara Temple, and Abbey Falls. The region is a trekker's paradise with trails to Tadiandamol (highest peak at 1,750m), Brahmagiri, and Pushpagiri. The Dubare Elephant Camp offers elephant interactions.

Coorg's distinct culture includes the Kodava language, traditional dress (kupya), martial traditions, and unique cuisine (pork pandi curry, kadambuttu rice balls). Homestays in coffee estates offer immersive experiences.`,
      history: `Ruled by Kodava chieftains. Haleri dynasty (1600-1834). British annexed in 1834. Coffee introduced 1854. Post-independence: Part of Mysore State, then Karnataka. Kodavas maintain distinct identity and martial traditions.`,
      significance: 'Scotland of India. Coffee capital (40% of India). Unique Kodava culture. Biodiversity hotspot. Trekker paradise.',
      bestTimeToVisit: 'October to March; Monsoon (Jun-Sep) for lush greenery and waterfalls',
      visitDuration: '3-4 days recommended',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (individual attractions may charge)',
      entryFeeVerified: true,
      howToReachRoad: '265 km from Bengaluru via NH275 (5-6 hrs). 120 km from Mysuru. Regular KSRTC buses.',
      nearestRailway: 'Mysuru (120 km) / Mangaluru (135 km)',
      nearestAirport: 'Mangaluru (135 km) / Bengaluru (265 km)',
      localTransport: 'Private vehicle recommended. KSRTC buses connect towns. Taxis for plantations.',
      facilities: ['parking', 'restroom', 'drinking_water', 'homestays', 'plantation_tours', 'trekking_guides', 'elephant_camp'],
      accessibility: 'Limited. Ghat roads with hairpin bends. Plantations have uneven terrain. Homestays vary.',
      accommodation: 'Coffee estate homestays (best experience). KSTDC Mayura. Resorts. Book early.',
      foodOptions: 'Pork pandi curry, kadambuttu, bamboo shoot. Coffee estate meals. Filter coffee.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Coorg coffee plantation', caption: 'Misty coffee plantations in Coorg', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Stay in coffee estate homestay for authentic experience. 2. Visit Dubare Elephant Camp (book ahead). 3. Trek to Tadiandamol (moderate). 3. Buy fresh coffee/spices. 4. Respect Kodava culture. 5. Carry light woolens.',
      safetyInfo: 'Safe. Ghat roads drive carefully. Monsoon - landslides possible. Leeches in forests.',
      officialWebsite: 'https://kodagu.nic.in',
      sourceReferences: ['https://kodagu.nic.in/', 'https://karnatakatravel.in/'],
      lastVerifiedDate: new Date('2024-01-12'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-01'),
    },
    // GOKARNA BEACHES
    {
      name: 'Gokarna',
      slug: 'gokarna',
      category: DestinationCategory.BEACH,
      subCategory: 'pilgrimage_beach',
      stateId: karnataka.id,
      districtId: getDistrict('uttara-kannada').id,
      cityId: null,
      address: 'Gokarna, Uttara Kannada District, Karnataka 581326',
      latitude: 14.5469,
      longitude: 74.3179,
      shortDescription: 'Sacred temple town with pristine beaches - Om, Kudle, Half Moon, Paradise - quieter alternative to Goa.',
      fullDescription: `Gokarna is a unique blend of pilgrimage and beach destination. This ancient temple town on the Karwar coast houses the famous Mahabaleshwar Temple with the Atmalinga of Lord Shiva. Beyond the temple, Gokarna offers some of India's most beautiful and relatively unspoiled beaches.

The main beaches - Om Beach (shaped like Om symbol), Kudle Beach, Half Moon Beach, and Paradise Beach - are connected by scenic cliff-side trails. Unlike Goa's commercialized beaches, Gokarna retains a laid-back, spiritual vibe with beachside shacks, yoga retreats, and stunning sunsets over the Arabian Sea.

The town is also a base for the Kumta-Gokarna coastal trek and visits to nearby attractions like Mirjan Fort, Yana Caves, and Vibhooti Falls.`,
      history: `Ancient Shaivite pilgrimage site. Mentioned in Puranas. Atmalinga legend: Ravana tried to carry it to Lanka. Temple architecture: Dravidian style. Portuguese/Dutch trading post nearby.`,
      significance: 'Major Shiva pilgrimage (Mahabaleshwar). Pristine beaches. Spiritual + beach combo. Quieter Goa alternative. Yoga/meditation hub.',
      bestTimeToVisit: 'October to March; avoid monsoon (rough seas)',
      visitDuration: '3-4 days',
      visitingHours: JSON.stringify({ mon: '6:00-20:00', tue: '6:00-20:00', wed: '6:00-20:00', thu: '6:00-20:00', fri: '6:00-20:00', sat: '6:00-20:00', sun: '6:00-20:00' }),
      entryFee: 'Free (temple free)',
      entryFeeVerified: true,
      howToReachRoad: '485 km from Bengaluru via NH66 (9-10 hrs). 235 km from Goa. Overnight buses from Bengaluru.',
      nearestRailway: 'Gokarna Road (10 km) / Ankola (20 km) - Konkan Railway',
      nearestAirport: 'Goa (140 km) / Mangaluru (200 km)',
      localTransport: 'Auto-rickshaws, shared jeeps. Boat rides between beaches. Trekking trails.',
      facilities: ['parking', 'restroom', 'drinking_water', 'beach_shacks', 'yoga_centers', 'temple_facilities', 'trekking_guides'],
      accessibility: 'Partially accessible. Temple has steps. Beaches require trekking/cliff paths. Om Beach accessible by road.',
      accommodation: 'Beach shacks (basic), homestays, resorts, ashrams. Book early Nov-Feb.',
      foodOptions: 'Seafood, Konkani cuisine, vegetarian ashram food. Beach shack cafes.',
      images: [
        { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200', altText: 'Gokarna Om Beach', caption: 'Om Beach at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Trek between beaches (cliff paths). 2. Visit Mahabaleshwar Temple early morning. 3. Respect temple dress code. 4. Carry cash - limited ATMs. 5. Mahashivaratri huge crowds. 6. Sunset at Kudle Beach.',
      safetyInfo: 'Safe. Beach currents can be strong - swim in designated areas. Monsoon - avoid beach trekking.',
      officialWebsite: 'https://gokarnatemple.com',
      sourceReferences: ['https://gokarnatemple.com/', 'https://karnatakatravel.in/'],
      lastVerifiedDate: new Date('2024-01-10'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-15'),
    },
    // JOG FALLS
    {
      name: 'Jog Falls',
      slug: 'jog-falls',
      category: DestinationCategory.WATERFALL,
      subCategory: 'highest',
      stateId: karnataka.id,
      districtId: getDistrict('shivamogga').id,
      cityId: null,
      address: 'Jog Falls, Shivamogga District, Karnataka 577435',
      latitude: 14.2308,
      longitude: 74.8105,
      shortDescription: 'India\'s second-highest plunge waterfall (830 ft) - four distinct cascades (Raja, Rani, Roarer, Rocket) on Sharavathi River.',
      fullDescription: `Jog Falls (Gerosoppa Falls) is the second-highest plunge waterfall in India, where the Sharavathi River drops 830 feet (253 meters) in four distinct cascades - Raja (the king, main fall), Rani (the queen, gentle), Roarer (noisy), and Rocket (jet-like). Unlike tiered waterfalls, this is a direct plunge, creating a spectacular sight especially during monsoon.

The falls are part of the Sharavathi Hydroelectric Project. The Linganamakki Dam upstream regulates water flow. During monsoon (July-September), all four cascades merge into a massive single sheet of water. The viewpoint offers panoramic views, and a staircase of 1,400 steps leads to the base for a closer experience.

The surrounding Sharavathi Valley is a biodiversity hotspot in the Western Ghats. The area has several viewpoints and a small park.`,
      history: `Known locally for centuries. Sharavathi Hydroelectric Project commissioned 1964 (1,035 MW). Linganamakki Dam built 1964. Falls developed as tourist destination by Karnataka Tourism.`,
      significance: 'Second-highest plunge waterfall in India (830 ft). Four distinct cascades. Major hydroelectric source. Western Ghats biodiversity.',
      bestTimeToVisit: 'July to December (monsoon best for full flow); avoid summer (dry)',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹50 (parking/viewpoint)',
      entryFeeVerified: true,
      howToReachRoad: '380 km from Bengaluru via NH206. 100 km from Shivamogga. Regular KSRTC buses.',
      nearestRailway: 'Talguppa (13 km) / Shivamogga (100 km)',
      nearestAirport: 'Mangaluru (200 km) / Bengaluru (380 km)',
      localTransport: 'Private vehicle recommended. KSRTC buses to Sagara, then local transport.',
      facilities: ['parking', 'restroom', 'drinking_water', 'viewpoint', 'staircase_to_base', 'cafeteria', 'souvenir_shop'],
      accessibility: 'Viewpoint accessible. 1,400 steps to base - strenuous. Not wheelchair accessible to base.',
      accommodation: 'KSTDC Mayura Hotel at Jog Falls. Hotels in Sagara (30 km) or Shivamogga (100 km).',
      foodOptions: 'Cafeteria at site. Malnad cuisine in Sagara. Simple vegetarian meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200', altText: 'Jog Falls monsoon cascade', caption: 'Four cascades during monsoon', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Monsoon (Jul-Sep) for spectacular full flow. 2. Early morning for rainbows in mist. 3. 1,400 steps to base - wear good shoes. 4. Carry raincoat in monsoon. 5. Combine with Sigandur Chowdeshwari Temple (nearby).',
      safetyInfo: 'Safe. Steps to base slippery in monsoon. Strong currents - no swimming. Viewpoint has railings.',
      officialWebsite: 'https://karnatakatravel.in',
      sourceReferences: ['https://karnatakatravel.in/', 'https://shivamogga.nic.in/'],
      lastVerifiedDate: new Date('2024-01-08'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-20'),
    },
    // BADAMI CAVES
    {
      name: 'Badami Cave Temples',
      slug: 'badami-cave-temples',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'rock_cut',
      stateId: karnataka.id,
      districtId: getDistrict('bagalkot').id,
      cityId: null,
      address: 'Badami, Bagalkot District, Karnataka 587201',
      latitude: 15.9167,
      longitude: 75.6833,
      shortDescription: 'UNESCO candidate - 6th century Chalukya rock-cut cave temples with exquisite sculptures overlooking Agastya Lake.',
      fullDescription: `The Badami Cave Temples are a complex of four rock-cut caves carved into the red sandstone cliffs of Badami, the early capital of the Chalukya dynasty (6th-8th centuries). These caves represent the earliest examples of Hindu temple architecture in South India and are a UNESCO World Heritage candidate.

Cave 1 (578 CE): Dedicated to Shiva as Nataraja - 18-armed dancing Shiva, Ardhanarishvara, Harihara.
Cave 2: Dedicated to Vishnu - Trivikrama (Vamana), Varaha, Krishna.
Cave 3 (578 CE): Largest and most ornate - Vishnu in various forms, Vaikuntha Narayana.
Cave 4: Jain cave - Mahavira, Parshvanatha, Bahubali.

The caves overlook the artificial Agastya Lake, with the Bhutanatha Temples on its banks. The nearby Badami Fort sits atop the cliffs. The Archaeological Museum houses sculptures from the site.`,
      history: `Early Chalukya capital (540-757 CE). Caves excavated 6th-7th centuries. Later capital moved to Pattadakal/Aihole. Vijayanagara, Adil Shahi, Maratha, British periods. ASI protection since 1900s.`,
      significance: 'Earliest Hindu rock-cut temples in South India. Chalukya architecture origin. UNESCO tentative list. Agastya Lake setting.',
      bestTimeToVisit: 'October to March; early morning for photography',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:30', tue: '9:00-17:30', wed: '9:00-17:30', thu: '9:00-17:30', fri: '9:00-17:30', sat: '9:00-17:30', sun: '9:00-17:30' }),
      entryFee: '₹25 Indians, ₹300 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '450 km from Bengaluru via NH50. 30 km from Bagalkot. Regular KSRTC buses.',
      nearestRailway: 'Badami (5 km) - on Gadag-Hubli line',
      nearestAirport: 'Hubli (110 km) / Belgaum (150 km)',
      localTransport: 'Auto-rickshaws, tongas. Walking distance between caves.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'guide_available', 'cafeteria'],
      accessibility: 'Partially accessible. Caves at cliff level - steps. Lake area flat.',
      accommodation: 'KSTDC Mayura Hotel. Budget lodges in Badami town.',
      foodOptions: 'Simple vegetarian meals. North Karnataka cuisine (jolada rotti, ennegayi).',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Badami Cave Temple facade', caption: 'Cave 3 - largest and most ornate', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Combine with Pattadakal (22 km) and Aihole (35 km) - Chalukya triangle. 2. Early morning best light. 3. Visit Agastya Lake at sunset. 4. Hire ASI guide. 4. Carry water/sunscreen.',
      safetyInfo: 'Safe. Cliff edges have railings. Steps to caves. ASI site well-maintained.',
      officialWebsite: 'https://asi.nic.in',
      sourceReferences: ['https://asi.nic.in/', 'https://whc.unesco.org/en/tentativelists/5706/'],
      lastVerifiedDate: new Date('2024-01-07'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-01'),
    },
    // CHIKMAGALUR
    {
      name: 'Chikkamagaluru',
      slug: 'chikkamagaluru',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'coffee_hills',
      stateId: karnataka.id,
      districtId: getDistrict('chikkamagaluru').id,
      cityId: null,
      address: 'Chikkamagaluru, Karnataka 577101',
      latitude: 13.3161,
      longitude: 75.7720,
      shortDescription: 'Coffee land of Karnataka - Mullayanagiri peak, Baba Budangiri, Hebbe Falls, and endless coffee estates.',
      fullDescription: `Chikkamagaluru, the "Coffee Land of Karnataka," is where coffee was first cultivated in India (1670 CE by Baba Budan). This picturesque hill station in the Western Ghats at 1,000-1,900 meters is famous for its rolling coffee plantations, misty mountains, and waterfalls.

Key attractions include Mullayanagiri (1,930m - highest peak in Karnataka), Baba Budangiri (shrine and trekking), Hebbe Falls (168m, two-stage), Kemmangundi hill station, Kudremukh National Park (nearby), and numerous coffee estate homestays. The region produces some of India's finest Arabica and Robusta coffee.

The Baba Budan Giri range has the Dattatreya Peetha (shrine revered by both Hindus and Muslims). The area is a trekker's paradise with trails to Mullayanagiri, Kemmangundi, and Kudremukh.`,
      history: `Coffee introduced 1670 by Sufi saint Baba Budan (smuggled 7 beans from Yemen). British developed plantations 1830s. First coffee estate in India. Region named "Chikkamagaluru" = younger daughter's town (legend).`,
      significance: 'Birthplace of Indian coffee. Mullayanagiri - highest peak in Karnataka. Baba Budangiri shrine. Coffee tourism pioneer.',
      bestTimeToVisit: 'September to March; Monsoon (Jun-Sep) for lush greenery and waterfalls',
      visitDuration: '3-4 days',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (individual attractions may charge)',
      entryFeeVerified: true,
      howToReachRoad: '245 km from Bengaluru via NH75 (4-5 hrs). Regular KSRTC buses from Bengaluru, Mangaluru.',
      nearestRailway: 'Chikkamagaluru (station in town) / Kadur (40 km)',
      nearestAirport: 'Mangaluru (150 km) / Bengaluru (245 km)',
      localTransport: 'Private vehicle recommended for estates. KSRTC buses connect towns. Jeeps for hills.',
      facilities: ['parking', 'restroom', 'drinking_water', 'homestays', 'plantation_tours', 'trekking_guides', 'coffee_tasting'],
      accessibility: 'Limited. Ghat roads. Estates have uneven terrain. Homestays vary.',
      accommodation: 'Coffee estate homestays (best). KSTDC Mayura. Resorts in Kemmangundi.',
      foodOptions: 'Malnad cuisine (akki rotti, bamboo shoot). Fresh coffee. Estate meals.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Chikkamagaluru coffee estate', caption: 'Misty coffee plantations at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Stay in coffee estate homestay. 2. Trek Mullayanagiri (moderate, 3-4 hrs). 3. Visit Hebbe Falls (jeep + trek). 3. Buy fresh coffee beans. 4. Respect wildlife - leopards in area. 5. Carry light woolens.',
      safetyInfo: 'Safe. Ghat roads careful. Monsoon - landslides. Leopard territory - follow guide.',
      officialWebsite: 'https://chikkamagaluru.nic.in',
      sourceReferences: ['https://chikkamagaluru.nic.in/', 'https://karnatakatravel.in/'],
      lastVerifiedDate: new Date('2024-01-05'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-07-25'),
    },
    // UDUPI
    {
      name: 'Udupi',
      slug: 'udupi',
      category: DestinationCategory.TEMPLE,
      subCategory: 'krishna',
      stateId: karnataka.id,
      districtId: getDistrict('udupi').id,
      cityId: null,
      address: 'Udupi, Karnataka 576101',
      latitude: 13.3409,
      longitude: 74.7421,
      shortDescription: 'Temple town of Lord Krishna - famous Krishna Matha, Paryaya festival, Udupi cuisine, and pristine beaches.',
      fullDescription: `Udupi is a major pilgrimage center and the birthplace of the famous Udupi cuisine (vegetarian, no onion/garlic). The Sri Krishna Matha, founded by 13th-century saint Madhvacharya, is one of the most important Vaishnavite temples in India. The unique feature is the Kanakana Kindi (window) through which devotees view Lord Krishna.

The Krishna Matha follows the Ashta Matha system (eight monasteries) with the Paryaya festival every two years where temple management rotates among the eight mathas. The temple's Rathotsava (chariot festival) is spectacular.

Udupi is also a coastal town with beautiful beaches like Malpe (with St. Mary's Island - basalt columns), Kaup (lighthouse), and Maravanthe (highway between sea and river). The region is famous for its educational institutions and banking sector.`,
      history: `Madhvacharya founded Krishna Matha in 13th century. Ashta Matha system established. Paryaya tradition since 1532. Udupi cuisine originated in temple kitchens. Major center of Dvaita philosophy.`,
      significance: 'Major Vaishnavite pilgrimage. Madhvacharya\'s seat. Paryaya festival. Udupi cuisine origin. Educational hub. Coastal beauty.',
      bestTimeToVisit: 'October to March; Paryaya (every 2 years, Jan) for grand festivities',
      visitDuration: '2-3 days',
      visitingHours: JSON.stringify({ mon: '4:30-21:00', tue: '4:30-21:00', wed: '4:30-21:00', thu: '4:30-21:00', fri: '4:30-21:00', sat: '4:30-21:00', sun: '4:30-21:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '400 km from Bengaluru via NH66. 60 km from Mangaluru. Excellent KSRTC connectivity.',
      nearestRailway: 'Udupi (on Konkan Railway) - major station',
      nearestAirport: 'Mangaluru (60 km)',
      localTransport: 'Auto-rickshaws, city buses, taxis. Ferry to St. Mary\'s Island.',
      facilities: ['parking', 'restroom', 'drinking_water', 'cloak_room', 'annadanam', 'museum', 'mathas_visit'],
      accessibility: 'Good accessibility. Temple has ramps. Beaches vary.',
      accommodation: 'KSTDC Mayura. Matha guesthouses. Hotels. Homestays near beaches.',
      foodOptions: 'Udupi cuisine (masala dosa, idli, sambar, rasam - no onion/garlic). Temple prasadam. Seafood at Malpe.',
      images: [
        { url: 'https://images.unsplash.com/photo-1600585154526-990dced4a0d4?w=1200', altText: 'Udupi Krishna Temple', caption: 'Sri Krishna Matha entrance', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. View Krishna through Kanakana Kindi window. 2. Try authentic Udupi meal at temple. 3. Malpe Beach + St. Mary\'s Island (basalt columns). 4. Kaup lighthouse sunset. 5. Respect matha traditions.',
      safetyInfo: 'Very safe. Temple well-managed. Beaches have lifeguards. Konkan coast safe.',
      officialWebsite: 'https://udupikrishna.org',
      sourceReferences: ['https://udupikrishna.org/', 'https://karnatakatravel.in/'],
      lastVerifiedDate: new Date('2024-01-04'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: false,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-08-10'),
    },
    // PATTADAKAL
    {
      name: 'Pattadakal',
      slug: 'pattadakal',
      category: DestinationCategory.HISTORICAL_MONUMENT,
      subCategory: 'unesco',
      stateId: karnataka.id,
      districtId: getDistrict('bagalkot').id,
      cityId: null,
      address: 'Pattadakal, Bagalkot District, Karnataka 587201',
      latitude: 15.9483,
      longitude: 75.8150,
      shortDescription: 'UNESCO World Heritage - Chalukya temple complex showcasing fusion of North & South Indian architectural styles.',
      fullDescription: `Pattadakal is a UNESCO World Heritage Site showcasing the pinnacle of Chalukya architecture (7th-8th centuries). This temple complex on the banks of the Malaprabha River represents the harmonious fusion of North Indian (Nagara) and South Indian (Dravida) architectural styles.

The site has 10 major temples - 4 in Nagara style, 4 in Dravida style, and 2 in hybrid style. The Virupaksha Temple (built by Queen Lokamahadevi) is the largest and most magnificent, serving as the model for the Kailasa Temple at Ellora. The Sangameshwara Temple is the oldest. The Mallikarjuna, Kashi Vishwanatha, and Galaganatha temples showcase architectural evolution.

Pattadakal was the coronation site for Chalukya kings. The temples depict scenes from Ramayana, Mahabharata, and Panchatantra. The site also includes a Jain temple and several smaller shrines.`,
      history: `Chalukya coronation site (7th-8th century). Virupaksha Temple c. 745 CE. Later under Vijayanagara, Adil Shahi, Marathas, British. UNESCO listing 1987.`,
      significance: 'UNESCO World Heritage. Chalukya architecture fusion. Coronation site. Model for Ellora Kailasa. 10 temples.',
      bestTimeToVisit: 'October to March; early morning for photography',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:30', tue: '9:00-17:30', wed: '9:00-17:30', thu: '9:00-17:30', fri: '9:00-17:30', sat: '9:00-17:30', sun: '9:00-17:30' }),
      entryFee: '₹40 Indians, ₹600 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '22 km from Badami, 450 km from Bengaluru. Regular KSRTC buses from Badami/Bagalkot.',
      nearestRailway: 'Badami (22 km) / Bagalkot (30 km)',
      nearestAirport: 'Hubli (130 km) / Belgaum (170 km)',
      localTransport: 'Auto-rickshaws from Badami. Walking distance between temples.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'guide_available', 'cafeteria'],
      accessibility: 'Partially accessible. Temple complexes flat. Some steps. Well-maintained paths.',
      accommodation: 'Hotels in Badami (22 km) or Bagalkot (30 km). KSTDC Mayura at Badami.',
      foodOptions: 'Simple vegetarian meals. North Karnataka cuisine.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Pattadakal Virupaksha Temple', caption: 'Virupaksha Temple - architectural masterpiece', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Combine with Badami (22 km) and Aihole (14 km) - Chalukya triangle. 2. Virupaksha Temple is highlight. 3. Early morning light best. 4. Hire ASI guide for all three sites. 5. Carry water.',
      safetyInfo: 'Safe. ASI site. Well-maintained. Guards present. Flat terrain.',
      officialWebsite: 'https://asi.nic.in',
      sourceReferences: ['https://whc.unesco.org/en/list/239/', 'https://asi.nic.in/'],
      lastVerifiedDate: new Date('2024-01-03'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-08-15'),
    },
    // BANDIPUR NATIONAL PARK
    {
      name: 'Bandipur National Park',
      slug: 'bandipur-national-park',
      category: DestinationCategory.FOREST_WILDLIFE,
      subCategory: 'tiger_reserve',
      stateId: karnataka.id,
      districtId: getDistrict('chamarajanagar').id,
      cityId: null,
      address: 'Bandipur, Chamarajanagar District, Karnataka 571126',
      latitude: 11.5583,
      longitude: 76.6167,
      shortDescription: 'Premier tiger reserve in Nilgiri Biosphere - 874 sq km of tiger, elephant, gaur, and diverse wildlife with safari options.',
      fullDescription: `Bandipur National Park, established in 1974 as a tiger reserve under Project Tiger, is one of India's premier wildlife destinations. Part of the Nilgiri Biosphere Reserve (India's first), this 874 sq km park shares boundaries with Nagarhole (Karnataka), Mudumalai (Tamil Nadu), and Wayanad (Kerala), forming the largest protected area in South India.

The park's diverse habitats - dry deciduous, moist deciduous, and scrub forests - support rich biodiversity: 70+ tigers, 1,500+ elephants, large gaur (Indian bison) herds, leopards, sloth bears, dholes (wild dogs), sambar, chital, and 200+ bird species. The Moyar River forms the boundary with Mudumalai.

Safari options include KSTDC bus safaris (morning/evening), private jeep safaris, and elephant rides. The park's location on the Bengaluru-Ooty highway makes it easily accessible. The Himavad Gopalaswamy Betta (peak with temple) offers panoramic views.`,
      history: `Private hunting reserve of Mysore Maharajas. Declared wildlife sanctuary 1931. National Park 1974. Tiger Reserve under Project Tiger 1973. Part of Nilgiri Biosphere 1986.`,
      significance: 'Premier tiger reserve. Nilgiri Biosphere core. Largest protected area in South India (with neighbors). 70+ tigers, 1,500+ elephants. Accessible on major highway.',
      bestTimeToVisit: 'October to March (best sightings); Monsoon closed (Jul-Sep)',
      visitDuration: '2-3 days recommended',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹250 (bus safari) / ₹3,000 (jeep safari per vehicle)',
      entryFeeVerified: true,
      howToReachRoad: '220 km from Bengaluru via NH275 (4.5 hrs). On Bengaluru-Ooty highway. Regular KSRTC buses.',
      nearestRailway: 'Mysuru (80 km) / Nanjangud (55 km)',
      nearestAirport: 'Mysuru (80 km) / Bengaluru (220 km)',
      localTransport: 'KSTDC safari buses (book online). Private jeeps (book ahead). No private vehicles inside.',
      facilities: ['parking', 'restroom', 'drinking_water', 'safari_booking', 'interpretation_center', 'souvenir_shop', 'cafeteria'],
      accessibility: 'Safari buses accessible. Park terrain not accessible. Interpretation center accessible.',
      accommodation: 'KSTDC cottages (book online). Jungle lodges. Bandipur Safari Lodge. Mysuru hotels (80 km).',
      foodOptions: 'KSTDC restaurant. Simple vegetarian. Mysuru cuisine nearby.',
      images: [
        { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200', altText: 'Bandipur tiger in wild', caption: 'Tiger spotted on safari', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Book safaris online (KSTDC) - morning/evening slots. 2. Morning safari best for tigers. 3. Carry binoculars, camera. 4. Wear earth colors. 5. No plastic inside park. 6. Combine with Nagarhole/Ooty.',
      safetyInfo: 'Safe on safari. Follow guide instructions. No getting off vehicle. No feeding animals. Emergency: park office.',
      officialWebsite: 'https://bandipur.nic.in',
      sourceReferences: ['https://bandipur.nic.in/', 'https://karnatakatravel.in/'],
      lastVerifiedDate: new Date('2024-01-02'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-08-20'),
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
  const stateCount = await prisma.destination.count({ where: { stateId: karnataka.id, isPublished: true } })
  await prisma.state.update({ where: { id: karnataka.id }, data: { destinationCount: stateCount } })

  console.log('🎉 Karnataka seeding complete!')
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })