import { PrismaClient, DestinationCategory, VerificationStatus, StateType } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding Telangana data...')
  
  // Create India country
  const india = await prisma.country.upsert({
    where: { code: 'IN' },
    update: {},
    create: {
      name: 'India',
      code: 'IN',
    },
  })
  
  // Create Telangana state
  const telangana = await prisma.state.upsert({
    where: { slug: 'telangana' },
    update: {},
    create: {
      name: 'Telangana',
      slug: 'telangana',
      code: 'TG',
      type: StateType.STATE,
      countryId: india.id,
      description: `Telangana, India's youngest state (formed 2014), is a treasure trove of ancient heritage, stunning architecture, and natural beauty. From the UNESCO World Heritage Ramappa Temple to the majestic Golconda Fort, from cascading waterfalls to serene lakes, Telangana offers diverse experiences for every traveler.`,
      shortIntro: 'Youngest state with ancient heritage - temples, forts, waterfalls, and vibrant culture.',
      heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200',
      destinationCount: 0,
      isLaunched: true,
      sortOrder: 1,
    },
  })
  
  // Create Telangana districts (33 districts)
  const districtsData = [
    { name: 'Adilabad', slug: 'adilabad', lat: 19.6643, lng: 78.5298 },
    { name: 'Bhadradri Kothagudem', slug: 'bhadradri-kothagudem', lat: 17.6667, lng: 80.6333 },
    { name: 'Hyderabad', slug: 'hyderabad', lat: 17.3850, lng: 78.4867 },
    { name: 'Jagtial', slug: 'jagtial', lat: 18.8000, lng: 78.9333 },
    { name: 'Jangaon', slug: 'jangaon', lat: 17.7500, lng: 79.1667 },
    { name: 'Jayashankar Bhupalpally', slug: 'jayashankar-bhupalpally', lat: 18.3333, lng: 80.0000 },
    { name: 'Jogulamba Gadwal', slug: 'jogulamba-gadwal', lat: 16.2333, lng: 77.8167 },
    { name: 'Kamareddy', slug: 'kamareddy', lat: 18.3167, lng: 78.3500 },
    { name: 'Karimnagar', slug: 'karimnagar', lat: 18.4333, lng: 79.1333 },
    { name: 'Khammam', slug: 'khammam', lat: 17.2500, lng: 80.1500 },
    { name: 'Kumuram Bheem Asifabad', slug: 'kumuram-bheem-asifabad', lat: 19.3333, lng: 79.5000 },
    { name: 'Mahabubabad', slug: 'mahabubabad', lat: 17.5500, lng: 80.0000 },
    { name: 'Mahabubnagar', slug: 'mahabubnagar', lat: 16.7500, lng: 77.9833 },
    { name: 'Mancherial', slug: 'mancherial', lat: 18.8667, lng: 79.4333 },
    { name: 'Medak', slug: 'medak', lat: 18.0500, lng: 78.2667 },
    { name: 'Medchal Malkajgiri', slug: 'medchal-malkajgiri', lat: 17.5000, lng: 78.5500 },
    { name: 'Mulugu', slug: 'mulugu', lat: 18.2667, lng: 80.0000 },
    { name: 'Nagarkurnool', slug: 'nagarkurnool', lat: 16.5000, lng: 78.3333 },
    { name: 'Nalgonda', slug: 'nalgonda', lat: 17.0500, lng: 79.2667 },
    { name: 'Narayanpet', slug: 'narayanpet', lat: 16.7500, lng: 77.5000 },
    { name: 'Nirmal', slug: 'nirmal', lat: 19.1000, lng: 78.3500 },
    { name: 'Nizamabad', slug: 'nizamabad', lat: 18.6833, lng: 78.0833 },
    { name: 'Peddapalli', slug: 'peddapalli', lat: 18.6167, lng: 79.3833 },
    { name: 'Rajanna Sircilla', slug: 'rajanna-sircilla', lat: 18.3833, lng: 78.8167 },
    { name: 'Rangareddy', slug: 'rangareddy', lat: 17.1000, lng: 78.3000 },
    { name: 'Sangareddy', slug: 'sangareddy', lat: 17.6167, lng: 78.0833 },
    { name: 'Siddipet', slug: 'siddipet', lat: 18.1000, lng: 78.8500 },
    { name: 'Suryapet', slug: 'suryapet', lat: 17.1333, lng: 79.6167 },
    { name: 'Vikarabad', slug: 'vikarabad', lat: 17.3333, lng: 77.9000 },
    { name: 'Wanaparthy', slug: 'wanaparthy', lat: 16.3667, lng: 78.0667 },
    { name: 'Warangal', slug: 'warangal', lat: 17.9689, lng: 79.5941 },
    { name: 'Hanumakonda', slug: 'hanumakonda', lat: 18.0000, lng: 79.5833 },
    { name: 'Yadadri Bhuvanagiri', slug: 'yadadri-bhuvanagiri', lat: 17.5833, lng: 78.9333 },
  ]
  
  const districts: Array<{ id: string; name: string; slug: string; stateId: string; latitude: number | null; longitude: number | null }> = []
  for (const d of districtsData) {
    const district = await prisma.district.upsert({
      where: { stateId_slug: { stateId: telangana.id, slug: d.slug } },
      update: {},
      create: {
        name: d.name,
        slug: d.slug,
        stateId: telangana.id,
        latitude: d.lat,
        longitude: d.lng,
        destinationCount: 0,
      },
    })
    districts.push(district)
  }
  
  console.log(`✅ Created ${districts.length} districts`)
  
  // Helper to get district by slug
  const getDistrict = (slug: string) => districts.find(d => d.slug === slug)!
  
  // Create major cities
  const citiesData = [
    { name: 'Hyderabad', slug: 'hyderabad', districtSlug: 'hyderabad', lat: 17.3850, lng: 78.4867 },
    { name: 'Warangal', slug: 'warangal', districtSlug: 'warangal', lat: 17.9689, lng: 79.5941 },
    { name: 'Karimnagar', slug: 'karimnagar', districtSlug: 'karimnagar', lat: 18.4333, lng: 79.1333 },
    { name: 'Nizamabad', slug: 'nizamabad', districtSlug: 'nizamabad', lat: 18.6833, lng: 78.0833 },
    { name: 'Khammam', slug: 'khammam', districtSlug: 'khammam', lat: 17.2500, lng: 80.1500 },
    { name: 'Mahabubnagar', slug: 'mahabubnagar', districtSlug: 'mahabubnagar', lat: 16.7500, lng: 77.9833 },
    { name: 'Adilabad', slug: 'adilabad', districtSlug: 'adilabad', lat: 19.6643, lng: 78.5298 },
    { name: 'Nalgonda', slug: 'nalgonda', districtSlug: 'nalgonda', lat: 17.0500, lng: 79.2667 },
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
  
  // Create Telangana destinations
  const destinationsData = [
    // TEMPLES
    {
      name: 'Ramappa Temple',
      slug: 'ramappa-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'unesco',
      stateId: telangana.id,
      districtId: getDistrict('mulugu').id,
      cityId: null,
      address: 'Palampet, Mulugu District, Telangana 506325',
      latitude: 18.2556,
      longitude: 79.9432,
      shortDescription: 'UNESCO World Heritage Site - 13th century Kakatiya temple renowned for its floating bricks and intricate carvings.',
      fullDescription: `The Ramappa Temple, also known as the Ramalingeswara Temple, is a magnificent 13th-century Hindu temple dedicated to Lord Shiva. Located in Palampet village in Mulugu district of Telangana, this temple is a UNESCO World Heritage Site inscribed in 2021.

Built during the reign of Kakatiya ruler Ganapati Deva by his general Recherla Rudra, the temple is named after its chief architect Ramappa - a rare instance of a temple being named after its architect rather than its deity.

The temple stands on a 6-foot high star-shaped platform and is renowned for its architectural brilliance. The most remarkable feature is the use of "floating bricks" in the construction of the roof - bricks so light they can float on water. These bricks were made from a special mixture of clay, sawdust, and other materials.

The temple complex includes the main temple, a Nandi mandapa, and several smaller shrines. The walls are adorned with exquisite carvings depicting scenes from Hindu mythology, including the Ramayana, Mahabharata, and various forms of Shiva. The pillars in the mandapa feature intricate sculptures of dancers, musicians, and mythological figures.

The temple's sandbox foundation technique, where the foundation was filled with sand to absorb earthquake shocks, demonstrates the advanced engineering knowledge of the Kakatiya period.`,
      history: `The temple was constructed in 1213 CE during the reign of Kakatiya king Ganapati Deva. It took nearly 40 years to complete. The temple survived the invasion of the Delhi Sultanate in the 14th century, though some damage occurred. It remained in worship throughout history, which contributed to its preservation.

In 2021, UNESCO inscribed the Ramappa Temple as a World Heritage Site, recognizing it as "a masterpiece of Kakatiya architecture" and "an exceptional testimony to the creative genius of the Kakatiya period."`,
      significance: `The temple is dedicated to Lord Shiva as Ramalingeswara. It represents the pinnacle of Kakatiya architecture and engineering. The floating bricks, sandbox foundation, and intricate carvings make it a unique monument in Indian temple architecture. The temple continues to be an active place of worship, with daily rituals and annual festivals like Maha Shivaratri drawing thousands of devotees.`,
      bestTimeToVisit: 'October to March (pleasant weather); Maha Shivaratri (February/March) for festival experience',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: 'Well connected by road. From Hyderabad (210 km): Take NH163 to Warangal, then SH to Mulugu and Palampet. From Warangal (65 km): Direct buses and taxis available to Palampet.',
      nearestRailway: 'Warangal Railway Station (65 km) - well connected to major cities',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (210 km)',
      localTransport: 'Auto-rickshaws and taxis available from Mulugu town (15 km). Limited bus service to Palampet village.',
      facilities: ['parking', 'restroom', 'drinking_water', 'guide_available', 'prasad_counter'],
      accessibility: 'Partially accessible. Main temple has steps. Wheelchair access limited to outer areas.',
      accommodation: 'Basic lodges in Mulugu town (15 km). Better hotels in Warangal (65 km) and Hyderabad (210 km).',
      foodOptions: 'Simple vegetarian meals available near temple. Traditional Telangana cuisine in Mulugu and Warangal.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Ramappa Temple main structure', caption: 'Main temple view', isPrimary: true, sortOrder: 0 },
        { url: 'https://images.unsplash.com/photo-1599661046289-44e9f64e3e10?w=1200', altText: 'Ramappa Temple intricate carvings', caption: 'Detailed carvings on pillars', isPrimary: false, sortOrder: 1 },
        { url: 'https://images.unsplash.com/photo-1600585154526-990dced4a0d4?w=1200', altText: 'Ramappa Temple Nandi mandapa', caption: 'Nandi mandapa', isPrimary: false, sortOrder: 2 },
      ],
      travelTips: '1. Visit early morning (6-8 AM) for best light and fewer crowds. 2. Wear comfortable shoes - the temple complex involves walking on uneven surfaces. 3. Carry water and sun protection. 4. Photography allowed but no flash inside sanctum. 5. Hire a local guide (available at entrance) for detailed history. 6. Combine with Laknavaram Lake for a full day trip. 7. Respect dress code - modest clothing recommended.',
      safetyInfo: 'The area is safe for tourists. Well-maintained roads. Local police station in Mulugu (15 km). Emergency: Dial 112. Nearest hospital in Mulugu.',
      officialWebsite: 'https://telanganatourism.gov.in',
      sourceReferences: ['https://whc.unesco.org/en/list/1570/', 'https://telanganatourism.gov.in/destination/ramappa-temple/', 'https://asi.nic.in/'],
      lastVerifiedDate: new Date('2024-01-15'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isHiddenGem: false,
      isPublished: true,
      publishedAt: new Date('2023-06-15'),
    },
    {
      name: 'Yadadri Temple',
      slug: 'yadadri-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'lakshmi_narasimha',
      stateId: telangana.id,
      districtId: getDistrict('yadadri-bhuvanagiri').id,
      address: 'Yadagirigutta, Yadadri Bhuvanagiri District, Telangana 508115',
      latitude: 17.5833,
      longitude: 78.9333,
      shortDescription: 'Famous Lakshmi Narasimha Swamy temple, one of the most visited pilgrimage sites in Telangana.',
      fullDescription: `The Yadadri Temple, also known as Sri Lakshmi Narasimha Swamy Temple, is one of the most prominent pilgrimage centers in Telangana. Located on a hillock in Yadagirigutta, the temple is dedicated to Lord Narasimha, an avatar of Lord Vishnu.

The temple has been completely renovated and expanded in recent years, transforming it into a massive spiritual complex. The new architecture blends traditional Dravidian style with modern amenities. The main sanctum houses the swayambhu (self-manifested) idol of Lord Narasimha along with Goddess Lakshmi.

The temple complex now spans over 14 acres and includes multiple mandapams, a massive rajagopuram (tower), annadanam (free meal) halls serving thousands daily, and modern facilities for pilgrims. The renovation was completed in 2022 at a cost of over ₹1,800 crores, making it one of the largest temple renovation projects in India.`,
      history: `The temple's origins date back several centuries. According to legend, the sage Yadarishi performed penance here, and Lord Narasimha appeared before him in five forms (Pancha Narasimha). The temple gained prominence during the Kakatiya period and has been a major pilgrimage site for centuries. The recent massive renovation was undertaken by the Telangana government to accommodate the growing number of devotees.`,
      significance: 'One of the most important Narasimha temples in South India. The five forms of Narasimha (Jwala, Yogananda, Gandabherunda, Ugra, Lakshmi) are worshipped here. Major festivals include Brahmotsavam, Narasimha Jayanti, and Vaikunta Ekadashi.',
      bestTimeToVisit: 'October to March; weekends and festivals are very crowded',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '4:00-21:00', tue: '4:00-21:00', wed: '4:00-21:00', thu: '4:00-21:00', fri: '4:00-21:00', sat: '4:00-21:00', sun: '4:00-21:00' }),
      entryFee: 'Free (special darshan tickets available)',
      entryFeeVerified: true,
      howToReachRoad: '60 km from Hyderabad via NH163. Regular TSRTC buses from MGBS, Hyderabad. Private vehicles can drive up to the hilltop.',
      nearestRailway: 'Bhongir Railway Station (14 km) / Secunderabad Junction (60 km)',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (70 km)',
      localTransport: 'Cable car service available. Regular buses from base to hilltop. Auto-rickshaws from Bhongir town.',
      facilities: ['parking', 'restroom', 'drinking_water', 'guide_available', 'annadanam', 'cloak_room', 'cable_car', 'medical_center'],
      accessibility: 'Good accessibility with ramps and elevators in the new complex. Cable car for those unable to climb.',
      accommodation: 'TTDC Haritha Hotel at Yadagirigutta. Many budget hotels in Bhongir town (14 km).',
      foodOptions: 'Free annadanam (meals) served to all devotees. Canteen with subsidized meals. Traditional Telangana cuisine available.',
      images: [
        { url: 'https://images.unsplash.com/photo-1600585154526-990dced4a0d4?w=1200', altText: 'Yadadri Temple main gopuram', caption: 'Main rajagopuram', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit early morning (before 7 AM) to avoid crowds. 2. Weekends and festivals extremely crowded - plan accordingly. 3. Use cable car for elderly/disabled. 4. Free meals available - don\'t miss annadanam. 4. Carry water - hilltop can get hot. 5. Photography restricted in sanctum.',
      safetyInfo: 'Very safe. Well-managed crowds. Police and medical facilities on-site. Emergency: 112.',
      officialWebsite: 'https://yadadritemple.telangana.gov.in',
      sourceReferences: ['https://yadadritemple.telangana.gov.in/', 'https://telanganatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-10'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isPublished: true,
      publishedAt: new Date('2023-06-20'),
    },
    {
      name: 'Thousand Pillar Temple',
      slug: 'thousand-pillar-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'kakatiya',
      stateId: telangana.id,
      districtId: getDistrict('hanumakonda').id,
      address: 'Hanumakonda, Warangal District, Telangana 506001',
      latitude: 18.0000,
      longitude: 79.5833,
      shortDescription: '12th century Kakatiya masterpiece with intricately carved pillars and star-shaped architecture.',
      fullDescription: `The Thousand Pillar Temple (Rudreshwara Temple) is a historic Hindu temple built in 1163 CE by Kakatiya king Rudra Deva. Located in Hanumakonda near Warangal, this temple is a masterpiece of Kakatiya architecture.

Despite its name, the temple has approximately 300-400 pillars (not literally 1000), each intricately carved with unique designs. The temple is built on a star-shaped platform (stellate plan) with three shrines dedicated to Shiva, Vishnu, and Surya - representing the Hindu trinity.

The temple's architecture features the distinctive Kakatiya style: sandbox foundation, floating bricks, and intricate carvings depicting mythological scenes, dancers, musicians, and floral patterns. The Nandi mandapa faces the main shrine with a magnificent monolithic Nandi statue.`,
      history: `Built in 1163 CE by Kakatiya ruler Rudra Deva. The temple was partially destroyed during the invasion of the Delhi Sultanate under Ghiyasuddin Tughlaq in 1323 CE. Many pillars were broken and the main shikhara (tower) was destroyed. The temple remained in ruins for centuries until the Archaeological Survey of India undertook restoration work in the 20th century.`,
      significance: 'Represents the peak of Kakatiya architecture. The star-shaped platform, sandbox foundation, and pillar architecture are engineering marvels. The temple is a protected monument under the Archaeological Survey of India.',
      bestTimeToVisit: 'October to March; early morning for photography',
      visitDuration: '1-2 hours',
      visitingHours: JSON.stringify({ mon: '6:00-20:00', tue: '6:00-20:00', wed: '6:00-20:00', thu: '6:00-20:00', fri: '6:00-20:00', sat: '6:00-20:00', sun: '6:00-20:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: 'In Hanumakonda, 6 km from Warangal city center. Well connected by city buses and auto-rickshaws from Warangal.',
      nearestRailway: 'Warangal Railway Station (6 km) / Kazipet Junction (4 km)',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (150 km)',
      localTransport: 'City buses, auto-rickshaws, and taxis readily available.',
      facilities: ['parking', 'restroom', 'drinking_water', 'guide_available'],
      accessibility: 'Partially accessible. Main shrine has steps. Ground level accessible.',
      accommodation: 'Many hotels in Warangal city (6 km). Budget to mid-range options.',
      foodOptions: 'Local restaurants in Hanumakonda and Warangal. Traditional Telangana thali available.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Thousand Pillar Temple pillars', caption: 'Intricately carved pillars', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit early morning for best light on pillars. 2. Combine with Warangal Fort and Bhadrakali Temple for a full day. 3. Photography allowed. 4. Hire ASI guide for detailed history. 5. Wear comfortable shoes.',
      safetyInfo: 'Safe area in city limits. Well-lit. Police station nearby.',
      officialWebsite: 'https://asi.nic.in',
      sourceReferences: ['https://asi.nic.in/', 'https://telanganatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-12'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isPublished: true,
      publishedAt: new Date('2023-06-25'),
    },
    {
      name: 'Bhadrachalam Temple',
      slug: 'bhadrachalam-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'rama',
      stateId: telangana.id,
      districtId: getDistrict('bhadradri-kothagudem').id,
      address: 'Bhadrachalam, Bhadradri Kothagudem District, Telangana 507111',
      latitude: 17.6667,
      longitude: 80.6333,
      shortDescription: 'Famous Sri Sita Ramachandra Swamy temple on the banks of Godavari River - major pilgrimage site.',
      fullDescription: `The Bhadrachalam Temple, officially Sri Sita Ramachandra Swamy Temple, is one of the most important Rama temples in South India. Located on the banks of the sacred Godavari River, this temple is associated with the Ramayana and the saint-composer Bhadrachala Ramadasu (Kancherla Gopanna).

The temple houses the swayambhu idols of Lord Rama, Sita, and Lakshmana. The main deity is Lord Rama with Sita on his left and Lakshmana on his right - a unique arrangement. The temple complex includes shrines for Anjaneya (Hanuman), Garuda, and Alwars.

The temple is famous for its connection to Kancherla Gopanna (1620-1680), a 17th-century devotee who built the temple using government revenue and was imprisoned by the Golconda ruler. According to legend, Lord Rama and Lakshmana appeared in the ruler's dream and repaid the money, leading to Gopanna's release.`,
      history: `The temple's origins are ancient, but the current structure was largely built in the 17th century by Kancherla Gopanna (Bhakta Ramadasu), a tahsildar (revenue officer) of the Golconda Sultanate. He used state funds to build the temple and was imprisoned. The temple was later patronized by the Nizams of Hyderabad. The annual Sri Rama Navami celebrations are world-famous, with the government of Telangana sending silk clothes (Mutyala Talambralu) for the celestial wedding.`,
      significance: 'One of the most important Rama temples in India. Associated with the saint-composer Ramadasu. The annual Sri Rama Navami Brahmotsavam (March/April) attracts lakhs of devotees. The temple is also a center for Carnatic music - Ramadasu\'s compositions are still sung here.',
      bestTimeToVisit: 'November to March; Sri Rama Navami (March/April) for grand celebrations',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '4:30-20:30', tue: '4:30-20:30', wed: '4:30-20:30', thu: '4:30-20:30', fri: '4:30-20:30', sat: '4:30-20:30', sun: '4:30-20:30' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '312 km from Hyderabad via NH163. Regular buses from Hyderabad (MGBS, JBS). Well connected from Khammam (115 km) and Rajahmundry (160 km).',
      nearestRailway: 'Bhadrachalam Road Station (25 km) / Kothagudem (40 km)',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (320 km) / Rajahmundry Airport (170 km)',
      localTransport: 'Auto-rickshaws, cycle-rickshaws, and taxis in town. Boat rides on Godavari available.',
      facilities: ['parking', 'restroom', 'drinking_water', 'guide_available', 'annadanam', 'cloak_room', 'prasad_counter'],
      accessibility: 'Partially accessible. Main temple has steps. River ghat access limited.',
      accommodation: 'TTDC Haritha Hotel, TTD choultries, many private lodges. Book early during festivals.',
      foodOptions: 'Free annadanam. Traditional Andhra/Telangana meals. Famous for pulihora (tamarind rice) and laddu prasadam.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Bhadrachalam Temple gopuram', caption: 'Temple gopuram on Godavari banks', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Sri Rama Navami (March/April) is extremely crowded - book months ahead. 2. Take a boat ride on Godavari at sunset. 3. Visit Parnasala (32 km) - where Rama stayed during exile. 4. Attend evening aarti at the river ghat. 5. Buy Ramadasu\'s compositions as souvenirs.',
      safetyInfo: 'Safe pilgrimage town. Well-managed during festivals. River currents can be strong - caution at ghats.',
      officialWebsite: 'https://bhadrachalam.telangana.gov.in',
      sourceReferences: ['https://bhadrachalam.telangana.gov.in/', 'https://telanganatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-08'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isPublished: true,
      publishedAt: new Date('2023-07-01'),
    },
    {
      name: 'Basara Saraswathi Temple',
      slug: 'basara-saraswathi-temple',
      category: DestinationCategory.TEMPLE,
      subCategory: 'saraswathi',
      stateId: telangana.id,
      districtId: getDistrict('nirmal').id,
      address: 'Basar, Nirmal District, Telangana 504101',
      latitude: 19.1000,
      longitude: 78.3500,
      shortDescription: 'Ancient Goddess Saraswathi temple on the banks of Godavari - famous for Aksharabhyasam (learning initiation).',
      fullDescription: `The Basara Saraswathi Temple (Sri Gnana Saraswathi Temple) is one of the few temples in India dedicated to Goddess Saraswathi, the deity of knowledge and learning. Located on the banks of the Godavari River in Basar (Basara), this temple is especially famous for Aksharabhyasam - the traditional ceremony initiating children into learning.

The temple is believed to have been installed by Sage Vyasa himself. The main deity is Goddess Saraswathi in a seated posture, holding a veena and book. The temple complex also houses shrines for Goddess Lakshmi and Goddess Kali (the trinity of goddesses - Saraswathi, Lakshmi, Kali).

The temple is particularly crowded during Vasant Panchami (Saraswathi Puja) in January/February and during the academic year start (June) when thousands of parents bring their children for Aksharabhyasam. The Godavari River here is considered especially sacred for ritual baths.`,
      history: `The temple's origins trace back to the Mahabharata period. Legend says that after the Kurukshetra war, Sage Vyasa came to this peaceful spot on the Godavari banks to meditate and installed the Goddess Saraswathi idol. The temple was later patronized by various dynasties including the Satavahanas, Chalukyas, and Kakatiyas. The current structure dates from the 17th-18th century with recent renovations.`,
      significance: 'One of only two major Saraswathi temples in South India (the other being Koothanur in Tamil Nadu). Center for Vidyarambham (learning initiation). The Godavari River here is considered as sacred as the Ganges for educational blessings.',
      bestTimeToVisit: 'October to March; Vasant Panchami (Jan/Feb) and June (academic year) for Aksharabhyasam',
      visitDuration: '1-2 hours',
      visitingHours: JSON.stringify({ mon: '4:00-21:00', tue: '4:00-21:00', wed: '4:00-21:00', thu: '4:00-21:00', fri: '4:00-21:00', sat: '4:00-21:00', sun: '4:00-21:00' }),
      entryFee: 'Free (Aksharabhyasam has nominal fee)',
      entryFeeVerified: true,
      howToReachRoad: '200 km from Hyderabad via NH44. 34 km from Nirmal town. Regular buses from Hyderabad, Nizamabad, and Nirmal.',
      nearestRailway: 'Basar Railway Station (2 km) - on Secunderabad-Manmad line',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (210 km)',
      localTransport: 'Auto-rickshaws from Basar station. Walkable from station.',
      facilities: ['parking', 'restroom', 'drinking_water', 'guide_available', 'aksharabhyasam_counter', 'river_ghat'],
      accessibility: 'Good accessibility. Temple on flat ground. River ghat has steps.',
      accommodation: 'TTDC Haritha Hotel, TTD choultries, budget lodges in Basar town.',
      foodOptions: 'Simple vegetarian meals. Famous for Godavari fish (nearby). Traditional Telangana cuisine.',
      images: [
        { url: 'https://images.unsplash.com/photo-1600585154526-990dced4a0d4?w=1200', altText: 'Basara Saraswathi Temple', caption: 'Temple on Godavari banks', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit early morning for peaceful darshan. 2. Vasant Panchami extremely crowded - plan accordingly. 3. Take a dip in Godavari before temple visit. 4. Book Aksharabhyasam slot in advance during peak season. 5. Carry extra clothes for river bath.',
      safetyInfo: 'Safe area. River currents can be strong during monsoon - caution at ghats.',
      officialWebsite: 'https://basarasaraswathi.telangana.gov.in',
      sourceReferences: ['https://basarasaraswathi.telangana.gov.in/', 'https://telanganatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-05'),
      verificationStatus: VerificationStatus.VERIFIED,
      isPublished: true,
      publishedAt: new Date('2023-07-10'),
    },
    {
      name: 'Medak Cathedral',
      slug: 'medak-cathedral',
      category: DestinationCategory.RELIGIOUS_OTHER,
      subCategory: 'church',
      stateId: telangana.id,
      districtId: getDistrict('medak').id,
      address: 'Medak, Medak District, Telangana 502110',
      latitude: 18.0500,
      longitude: 78.2667,
      shortDescription: 'Largest church in South Asia - magnificent Gothic architecture built by British Wesleyan Methodists.',
      fullDescription: `The Medak Cathedral, officially the Cathedral Church of the Holy Trinity, is the single largest diocese in Asia and the second largest in the world after the Vatican. Built between 1914 and 1924 by the British Wesleyan Methodists, this magnificent Gothic structure stands as a testament to colonial-era architecture in India.

The cathedral measures 200 feet in length and 100 feet in width, with a seating capacity of 5,000 people. Its most striking feature is the 175-foot high bell tower, visible from miles away. The cathedral's stained glass windows, imported from England, depict scenes from the Bible - the Nativity, the Crucifixion, and the Ascension.

The cathedral's architecture is pure Gothic Revival style with pointed arches, ribbed vaults, flying buttresses, and a magnificent rose window. The pipe organ, one of the largest in India, was installed in 1923. The cathedral complex includes the Bishop's residence, a theological college, and a large cemetery with historic graves.`,
      history: `The cathedral was built under the supervision of Reverend Charles Walker Posnett, a British missionary who arrived in Medak in 1896. Construction began in 1914 during World War I and was completed in 1924. The cathedral was built on the site of an earlier smaller church. The massive structure was built using local granite and sand, with skilled Indian craftsmen working under British architects. The cathedral became the seat of the Diocese of Medak in 1947 when the Church of South India was formed.`,
      significance: 'Largest church in South Asia. Seat of the Diocese of Medak (Church of South India). Architectural landmark representing Gothic Revival style in India. Active worship center with services in Telugu, English, and Tamil.',
      bestTimeToVisit: 'October to March; Christmas and Easter for special services',
      visitDuration: '1-2 hours',
      visitingHours: JSON.stringify({ mon: '7:00-18:00', tue: '7:00-18:00', wed: '7:00-18:00', thu: '7:00-18:00', fri: '7:00-18:00', sat: '7:00-18:00', sun: '6:00-19:00' }),
      entryFee: 'Free',
      entryFeeVerified: true,
      howToReachRoad: '100 km from Hyderabad via NH44. Regular buses from Hyderabad (MGBS, JBS). 90 km from Nizamabad.',
      nearestRailway: 'Medak Railway Station (3 km) - on Secunderabad-Manmad line',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (110 km)',
      localTransport: 'Auto-rickshaws from Medak town. Walkable from station.',
      facilities: ['parking', 'restroom', 'drinking_water', 'guide_available', 'pipe_organ'],
      accessibility: 'Good accessibility. Main hall on ground level. Tower access limited.',
      accommodation: 'TTDC Haritha Hotel, budget lodges in Medak town.',
      foodOptions: 'Simple meals at church canteen. Local restaurants in Medak town.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Medak Cathedral exterior', caption: 'Gothic architecture', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit during Sunday morning service for pipe organ music. 2. Christmas and Easter services are spectacular. 3. Photography allowed (no flash during service). 4. Combine with Pocharam Wildlife Sanctuary (20 km). 5. Respect ongoing services.',
      safetyInfo: 'Very safe. Active worship center with staff present.',
      officialWebsite: 'https://medakcsi.org',
      sourceReferences: ['https://medakcsi.org/', 'https://telanganatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-03'),
      verificationStatus: VerificationStatus.VERIFIED,
      isPublished: true,
      publishedAt: new Date('2023-07-15'),
    },
    // HISTORICAL MONUMENTS / FORTS
    {
      name: 'Golconda Fort',
      slug: 'golconda-fort',
      category: DestinationCategory.FORT,
      subCategory: 'qutb_shahi',
      stateId: telangana.id,
      districtId: getDistrict('hyderabad').id,
      cityId: null,
      address: 'Khair Complex, Ibrahim Bagh, Hyderabad, Telangana 500008',
      latitude: 17.3833,
      longitude: 78.4011,
      shortDescription: 'Magnificent 13th century fortress - capital of Qutb Shahi dynasty, famous for acoustics and diamond trade.',
      fullDescription: `Golconda Fort is a magnificent fortress complex that served as the capital of the Qutb Shahi dynasty (1518-1687) before the founding of Hyderabad. Originally built as a mud fort in the 13th century by the Kakatiya dynasty, it was expanded into a massive granite fortress by the Qutb Shahi rulers.

The fort spans 11 km in circumference with 8 gates and 87 bastions. Its most famous feature is the acoustic system - a hand clap at the Fateh Darwaza (Victory Gate) can be heard clearly at the Bala Hisar pavilion, nearly 1 km away at the highest point. This served as an early warning system.

The fort complex includes palaces, mosques, temples, water tanks, and an ingenious water supply system using Persian wheels and clay pipes. The famous Koh-i-Noor, Hope, and Daria-i-Noor diamonds were mined from the Golconda region and traded here. The fort fell to Mughal emperor Aurangzeb in 1687 after an 8-month siege.`,
      history: `Originally a mud fort built by Kakatiya ruler Prataparudra in the 13th century. Came under the Bahmani Sultanate in 1364. Became the capital of the Qutb Shahi dynasty in 1518 when Sultan Quli Qutb-ul-Mulk declared independence. The Qutb Shahi rulers (7 generations) transformed it into a massive granite fortress. The dynasty ended in 1687 when Mughal emperor Aurangzeb conquered it after an 8-month siege.`,
      significance: 'Capital of Qutb Shahi dynasty. Center of world diamond trade (Koh-i-Noor, Hope Diamond). Acoustic marvel. UNESCO World Heritage tentative list. Symbol of Hyderabad\'s heritage.',
      bestTimeToVisit: 'October to March; evenings for sound & light show',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:30', tue: '9:00-17:30', wed: '9:00-17:30', thu: '9:00-17:30', fri: '9:00-17:30', sat: '9:00-17:30', sun: '9:00-17:30' }),
      entryFee: '₹25 Indians, ₹300 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '11 km from Hyderabad city center. Well connected by city buses, metro (Blue Line to Golconda X Roads), auto-rickshaws, and taxis.',
      nearestRailway: 'Hyderabad Deccan Station (8 km) / Secunderabad Junction (10 km)',
      nearestAirport: 'Rajiv Gandhi International Airport (20 km)',
      localTransport: 'City buses, metro, auto-rickshaws, taxis. Golf carts available inside fort.',
      facilities: ['parking', 'restroom', 'drinking_water', 'guide_available', 'sound_light_show', 'cafeteria', 'souvenir_shop'],
      accessibility: 'Partially accessible. Main pathways paved but many steep sections and steps. Golf carts help.',
      accommodation: 'Wide range in Hyderabad city (8-15 km). Budget to luxury options.',
      foodOptions: 'Cafeteria at fort. Famous for Irani chai and Osmania biscuits nearby. Hyderabad biryani in city.',
      images: [
        { url: 'https://images.unsplash.com/photo-1599661046289-44e9f64e3e10?w=1200', altText: 'Golconda Fort main gate', caption: 'Fateh Darwaza (Victory Gate)', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit late afternoon, stay for sound & light show (Telugu/English/Hindi). 2. Wear comfortable shoes - lots of walking and climbing. 3. Carry water - limited shade. 4. Hire official guide for history. 5. Visit Qutb Shahi Tombs nearby. 6. Acoustic demo at Fateh Darwaza is a must.',
      safetyInfo: 'Safe, well-maintained ASI monument. Guards on duty. Steep climbs - caution with children/elderly.',
      officialWebsite: 'https://asi.nic.in',
      sourceReferences: ['https://asi.nic.in/', 'https://telanganatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-15'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isPublished: true,
      publishedAt: new Date('2023-06-10'),
    },
    {
      name: 'Warangal Fort',
      slug: 'warangal-fort',
      category: DestinationCategory.FORT,
      subCategory: 'kakatiya',
      stateId: telangana.id,
      districtId: getDistrict('warangal').id,
      address: 'Warangal Fort, Warangal, Telangana 506002',
      latitude: 17.9689,
      longitude: 79.5941,
      shortDescription: '13th century Kakatiya capital with iconic stone gateways (Kakatiya Kala Thoranam) - emblem of Telangana.',
      fullDescription: `Warangal Fort was the capital of the Kakatiya dynasty (12th-14th centuries) and one of the most impressive fort complexes in South India. Built in the 13th century by Kakatiya king Ganapati Deva and completed by his daughter Rudrama Devi, the fort originally had 45 towers and 4 main gateways.

The fort's most iconic feature is the Kakatiya Kala Thoranam (Kakatiya Arch) - four ornate stone gateways that once marked the four cardinal entrances to the Shiva temple at the center. These arches, with their intricate carvings of lotus buds, mythical creatures, and geometric patterns, have become the official emblem of Telangana state.

The fort complex covered a massive area with three concentric walls. The outer wall was of mud, the middle of stone, and the inner of granite. The famous Swayambhu Shiva Temple at the center was destroyed during the Delhi Sultanate invasion in 1323 CE. The remaining ruins include the four gateways, fragments of the temple, and several water tanks.`,
      history: `Built in the 13th century by Kakatiya king Ganapati Deva, expanded by Rudrama Devi and Prataparudra II. The fort was the center of Kakatiya power until 1323 CE when it fell to the Delhi Sultanate under Ulugh Khan (later Muhammad bin Tughlaq). The invasion resulted in massive destruction - the main temple was demolished, treasures looted, and the Kakatiya dynasty ended. The fort remained in ruins until ASI protection in the 20th century.`,
      significance: 'Capital of Kakatiya dynasty. Kakatiya Kala Thoranam is the state emblem of Telangana. Represents Kakatiya architectural genius. UNESCO World Heritage tentative list (along with other Kakatiya monuments).',
      bestTimeToVisit: 'October to March; early morning for photography',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:00', tue: '9:00-17:00', wed: '9:00-17:00', thu: '9:00-17:00', fri: '9:00-17:00', sat: '9:00-17:00', sun: '9:00-17:00' }),
      entryFee: '₹15 Indians, ₹200 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: 'In Warangal city, 5 km from railway station. Well connected by city transport. 150 km from Hyderabad via NH163.',
      nearestRailway: 'Warangal Railway Station (5 km) / Kazipet Junction (7 km)',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (150 km)',
      localTransport: 'Auto-rickshaws, city buses, taxis from Warangal city.',
      facilities: ['parking', 'restroom', 'drinking_water', 'guide_available'],
      accessibility: 'Partially accessible. Uneven terrain. Main gateways accessible.',
      accommodation: 'Hotels in Warangal city (5-8 km). Budget to mid-range.',
      foodOptions: 'Local restaurants in Warangal. Traditional Telangana cuisine.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Warangal Fort Kakatiya arch', caption: 'Kakatiya Kala Thoranam (State Emblem)', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit early morning for best light on the arches. 2. Combine with Thousand Pillar Temple and Bhadrakali Temple. 3. The four arches are at different locations - ask guide for all. 4. Photography allowed. 4. Wear hat/sun protection - limited shade.',
      safetyInfo: 'Safe, ASI protected monument. Well-lit pathways. Guards on duty.',
      officialWebsite: 'https://asi.nic.in',
      sourceReferences: ['https://asi.nic.in/', 'https://telanganatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-14'),
      verificationStatus: VerificationStatus.VERIFIED,
      isFeatured: true,
      isPublished: true,
      publishedAt: new Date('2023-06-28'),
    },
    {
      name: 'Bhongir Fort',
      slug: 'bhongir-fort',
      category: DestinationCategory.FORT,
      subCategory: 'hill_fort',
      stateId: telangana.id,
      districtId: getDistrict('yadadri-bhuvanagiri').id,
      address: 'Bhongir, Yadadri Bhuvanagiri District, Telangana 508116',
      latitude: 17.5167,
      longitude: 78.8833,
      shortDescription: 'Massive monolithic hill fort - unique egg-shaped rock formation with panoramic views.',
      fullDescription: `Bhongir Fort (Bhuvanagiri Fort) is a massive hill fort built on a unique monolithic rock formation that rises 600 feet above the surrounding plains. The fort's distinctive egg-shaped rock is visible from miles away and is one of the largest monolithic rocks in India.

The fort was built in the 10th century by the Western Chalukya ruler Tribhuvanamalla Vikramaditya VI and later expanded by the Kakatiyas and Qutb Shahis. The fort's unique geography made it nearly impregnable - the smooth, steep rock faces provided natural defense. The fort complex includes multiple gateways, palaces, stables, water tanks, and a moat.

The climb to the top involves steep steps carved into the rock and some exposed sections with railings. The panoramic views from the summit stretch for miles across the Deccan plains. The fort also has an underground chamber believed to have been used as a treasury or escape route.`,
      history: `Built in 10th century by Western Chalukya ruler Tribhuvanamalla Vikramaditya VI (after whom it's named Bhuvanagiri/Bhongir). Expanded by Kakatiyas in 12th century. Came under Bahmani Sultanate, then Qutb Shahis, then Mughals, then Asaf Jahis (Nizams). The fort was used as a prison during the Nizam period. It played a role in the 1857 uprising and the Telangana armed struggle (1946-51).`,
      significance: 'Unique monolithic rock formation. Strategic hill fort with panoramic views. Historical significance across multiple dynasties. Popular for trekking and rock climbing.',
      bestTimeToVisit: 'October to March; early morning or late afternoon for climb',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:00', tue: '9:00-17:00', wed: '9:00-17:00', thu: '9:00-17:00', fri: '9:00-17:00', sat: '9:00-17:00', sun: '9:00-17:00' }),
      entryFee: '₹10 Indians, ₹100 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '48 km from Hyderabad via NH163. 14 km from Yadadri Temple. Regular buses from Hyderabad (MGBS) and Bhongir town.',
      nearestRailway: 'Bhongir Railway Station (3 km) - on Secunderabad-Manmad line',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (60 km)',
      localTransport: 'Auto-rickshaws from Bhongir town. Walkable from station.',
      facilities: ['parking', 'restroom', 'drinking_water', 'guide_available', 'trekking_trails'],
      accessibility: 'Not accessible for mobility impaired. Steep climb with steps. Railings on exposed sections.',
      accommodation: 'Budget lodges in Bhongir town. Better options in Hyderabad (48 km) or Yadadri (14 km).',
      foodOptions: 'Local restaurants in Bhongir. Traditional Telangana cuisine.',
      images: [
        { url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1200', altText: 'Bhongir Fort monolithic rock', caption: 'Egg-shaped monolithic rock', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Start climb early morning (before 9 AM) to avoid heat. 2. Wear sturdy shoes - steep rock steps. 3. Carry water - no shops on top. 4. Railings on steep sections but caution needed. 5. Combine with Yadadri Temple visit (14 km). 6. Panoramic views best in clear weather.',
      safetyInfo: 'Steep climb - not for those with vertigo, heart conditions, or mobility issues. Railings on steep sections. Monsoon makes rocks slippery.',
      officialWebsite: 'https://telanganatourism.gov.in',
      sourceReferences: ['https://telanganatourism.gov.in/', 'https://asi.nic.in/'],
      lastVerifiedDate: new Date('2024-01-13'),
      verificationStatus: VerificationStatus.VERIFIED,
      isPublished: true,
      publishedAt: new Date('2023-07-20'),
    },
    // WATERFALLS
    {
      name: 'Bogatha Waterfalls',
      slug: 'bogatha-waterfalls',
      category: DestinationCategory.WATERFALL,
      subCategory: 'perennial',
      stateId: telangana.id,
      districtId: getDistrict('jayashankar-bhupalpally').id,
      address: 'Bogatha, Jayashankar Bhupalpally District, Telangana',
      latitude: 18.3722,
      longitude: 80.1234,
      shortDescription: 'Spectacular 30-meter waterfall on the Cheekupally stream - "Niagara of Telangana" in dense forest.',
      fullDescription: `Bogatha Waterfall, often called the "Niagara of Telangana," is a spectacular 30-meter (100 ft) waterfall on the Cheekupally stream, a tributary of the Godavari River. Located deep in the forests of Jayashankar Bhupalpally district, this waterfall is at its majestic best during and after the monsoon season (July-November).

The waterfall cascades down a rocky cliff in multiple tiers, creating a massive pool at the base perfect for swimming (during safe conditions). The surrounding dense deciduous forest adds to the pristine beauty. The approach involves a short trek through the forest from the parking area.

The area is also rich in biodiversity - part of the Kawal Tiger Reserve corridor. Visitors might spot various birds, butterflies, and occasionally wildlife. The forest department has developed basic facilities including viewpoints, changing rooms, and a small cafeteria.`,
      history: `The waterfall has been known to local tribal communities (Koya, Gond) for centuries. It gained wider recognition in the 2010s when the Telangana Tourism department developed it as a tourist destination. The area was traditionally used by local communities for fishing and gathering forest produce.`,
      significance: 'Second highest waterfall in Telangana. Part of Kawal Tiger Reserve corridor. Major monsoon destination. Tribal cultural significance.',
      bestTimeToVisit: 'July to November (monsoon & post-monsoon); avoid summer (dry)',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹20 per person',
      entryFeeVerified: true,
      howToReachRoad: '130 km from Hyderabad via NH163 to Warangal, then Mulugu, then forest road. 35 km from Mulugu town. Last 5 km through forest road (4x4 recommended in monsoon).',
      nearestRailway: 'Warangal Railway Station (85 km) / Mancherial (70 km)',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (150 km)',
      localTransport: 'Private vehicle essential. No public transport to waterfall. 4x4 recommended during monsoon. Trek 500m from parking.',
      facilities: ['parking', 'restroom', 'changing_room', 'viewpoint', 'cafeteria', 'forest_guide'],
      accessibility: 'Not accessible. Forest trek with uneven terrain. Steps to viewpoint.',
      accommodation: 'Forest guest house at Mulugu (35 km) - book via Forest Dept. Budget lodges in Mulugu town.',
      foodOptions: 'Cafeteria at site (basic snacks). Meals in Mulugu town. Carry water and snacks.',
      images: [
        { url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200', altText: 'Bogatha Waterfalls cascading', caption: 'Main cascade during monsoon', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit July-November for water flow. Summer is dry. 2. 4x4 vehicle recommended for last 5 km forest road. 3. Carry swimwear and quick-dry towel for pool. 4. Forest leeches in monsoon - wear leech socks/long pants. 5. No ATMs/shops nearby - carry cash. 6. Return before sunset - forest gets dark early.',
      safetyInfo: 'Strong currents in monsoon - swim only in designated areas. Leeches common. Slippery rocks. No mobile network in forest. Emergency: 112 (may not work). Inform forest guard on entry.',
      officialWebsite: 'https://telanganatourism.gov.in',
      sourceReferences: ['https://telanganatourism.gov.in/', 'https://kawaltigerreserve.telangana.gov.in/'],
      lastVerifiedDate: new Date('2024-01-12'),
      verificationStatus: VerificationStatus.VERIFIED,
      isPublished: true,
      publishedAt: new Date('2023-07-25'),
    },
    {
      name: 'Kuntala Waterfalls',
      slug: 'kuntala-waterfalls',
      category: DestinationCategory.WATERFALL,
      subCategory: 'highest',
      stateId: telangana.id,
      districtId: getDistrict('adilabad').id,
      address: 'Kuntala, Adilabad District, Telangana',
      latitude: 19.5000,
      longitude: 78.5000,
      shortDescription: 'Highest waterfall in Telangana (45m) on Kadam River - stunning cascade in Sahyadri foothills.',
      fullDescription: `Kuntala Waterfall is the highest waterfall in Telangana, cascading 45 meters (147 feet) down the Kadam River in the Sahyadri foothills of Adilabad district. This two-tiered waterfall is a spectacular sight during the monsoon and post-monsoon months.

The waterfall is located in the dense forests of the Kuntala reserved forest area. The approach involves a trek of about 1 km from the parking area through beautiful forest trails. The waterfall splits into two main streams that plunge into a deep gorge, creating a thunderous roar and mist that can be felt from a distance.

The area around the waterfall is rich in flora and fauna - part of the Kawal Tiger Reserve landscape. The Kadam River originates in the Sahyadri hills and flows through this region before joining the Godavari. The waterfall is at its best from July to December.`,
      history: `Known to local Gond and Kolam tribal communities for generations. The name "Kuntala" is believed to derive from a local legend. The waterfall area was developed as a tourist destination by the Telangana Tourism department in the 2010s. The Kadam Project (dam) upstream regulates water flow to some extent.`,
      significance: 'Highest waterfall in Telangana (45m). In Adilabad district - tribal heartland. Part of Sahyadri landscape. Monsoon tourism highlight.',
      bestTimeToVisit: 'July to December (monsoon & post-monsoon); avoid summer (dry)',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹20 per person',
      entryFeeVerified: true,
      howToReachRoad: '260 km from Hyderabad via NH44 to Nirmal, then Adilabad, then forest roads. 50 km from Adilabad town. Last 10 km forest road - 4x4 recommended.',
      nearestRailway: 'Adilabad Railway Station (50 km) / Nizamabad (100 km)',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (280 km)',
      localTransport: 'Private vehicle essential. No public transport. 4x4 recommended for forest roads. Trek 1km from parking.',
      facilities: ['parking', 'restroom', 'viewpoint', 'forest_guide'],
      accessibility: 'Not accessible. Forest trek with uneven terrain. Steep descent to base.',
      accommodation: 'Forest guest house at Adilabad (50 km) - book via Forest Dept. Budget lodges in Adilabad town.',
      foodOptions: 'No facilities at waterfall. Carry food and water. Meals in Adilabad town.',
      images: [
        { url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200', altText: 'Kuntala Waterfalls highest cascade', caption: 'Highest waterfall in Telangana', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Visit July-December for water. Summer is dry. 2. 4x4 essential for forest roads. 3. Trek 1km each way - wear good shoes. 4. Leeches in monsoon - wear protection. 5. No mobile network. 6. Carry all food, water, cash. 7. Return before 4 PM - forest gets dark.',
      safetyInfo: 'Remote location. Strong currents - no swimming. Leeches, slippery rocks. No mobile network. Inform forest guard. Emergency difficult - carry first aid.',
      officialWebsite: 'https://telanganatourism.gov.in',
      sourceReferences: ['https://telanganatourism.gov.in/', 'https://kawaltigerreserve.telangana.gov.in/'],
      lastVerifiedDate: new Date('2024-01-11'),
      verificationStatus: VerificationStatus.VERIFIED,
      isPublished: true,
      publishedAt: new Date('2023-07-28'),
    },
    // LAKES
    {
      name: 'Laknavaram Lake',
      slug: 'laknavaram-lake',
      category: DestinationCategory.LAKE,
      subCategory: 'reservoir',
      stateId: telangana.id,
      districtId: getDistrict('mulugu').id,
      address: 'Laknavaram, Mulugu District, Telangana 506325',
      latitude: 18.1892,
      longitude: 80.0678,
      shortDescription: 'Scenic 10,000-acre lake with 13 islands, suspension bridge, and boating - perfect weekend getaway.',
      fullDescription: `Laknavaram Lake is a massive irrigation reservoir spread over 10,000 acres, created by the Laknavaram Dam across the Laknavaram stream (a tributary of the Godavari). The lake is famous for its 13 islands, a 160-meter suspension bridge connecting two islands, and crystal clear water surrounded by deciduous forests.

Built in the 13th century by the Kakatiya dynasty (around 1213 CE) and later expanded, the lake is an engineering marvel of its time. The dam uses the same sandbox foundation technique as the Ramappa Temple. The lake has a catchment area of 140 sq km and a storage capacity of 2.1 TMC ft.

The lake is a paradise for birdwatchers - migratory birds visit in winter. The 13 islands vary in size, with the largest having a small temple. The suspension bridge offers stunning views and is a popular photography spot. Boating (pedal boats, motor boats) is available. The surrounding forests are part of the Eturunagaram Wildlife Sanctuary corridor.`,
      history: `Built in the 13th century by Kakatiya king Ganapati Deva (same period as Ramappa Temple). The Kakatiyas were master water engineers - they built thousands of tanks across their kingdom. The lake was later maintained by the Qutb Shahis and Nizams. In recent decades, the Telangana government developed it as a major eco-tourism destination with boating, cottages, and the suspension bridge (added in 2010s).`,
      significance: '13th century Kakatiya engineering marvel. 10,000 acres with 13 islands. 160m suspension bridge. Birdwatching hotspot. Eco-tourism model.',
      bestTimeToVisit: 'October to March (pleasant, birds); Monsoon for full lake',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹20 per person (boating extra)',
      entryFeeVerified: true,
      howToReachRoad: '120 km from Hyderabad via Warangal-Mulugu road. 15 km from Mulugu town. 18 km from Ramappa Temple - perfect combination.',
      nearestRailway: 'Warangal Railway Station (70 km) / Mulugu Road Station (20 km)',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (140 km)',
      localTransport: 'Auto-rickshaws from Mulugu. Private vehicle recommended. Boats at lake.',
      facilities: ['parking', 'restroom', 'drinking_water', 'boating', 'suspension_bridge', 'cottages', 'cafeteria', 'bird_watching'],
      accessibility: 'Partially accessible. Main area and bridge accessible. Boat access limited. Islands not accessible.',
      accommodation: 'Telangana Tourism cottages (book online). Forest guest house at Mulugu. Budget lodges in Mulugu.',
      foodOptions: 'Cafeteria at lake (fish fry famous). Cottages have kitchen. Meals in Mulugu town.',
      images: [
        { url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200', altText: 'Laknavaram Lake suspension bridge', caption: 'Suspension bridge and islands', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Combine with Ramappa Temple (18 km) for perfect day trip. 2. Sunset on suspension bridge is magical. 3. Winter mornings for birdwatching. 4. Book cottages early via Telangana Tourism website. 5. Carry binoculars for birds. 6. Fish fry at cafeteria is recommended.',
      safetyInfo: 'Safe, well-developed tourist spot. Life jackets mandatory for boating. Bridge has railings. Crocodiles reported in deeper areas - no swimming outside designated zones.',
      officialWebsite: 'https://telanganatourism.gov.in',
      sourceReferences: ['https://telanganatourism.gov.in/', 'https://irrigation.telangana.gov.in/'],
      lastVerifiedDate: new Date('2024-01-10'),
      verificationStatus: VerificationStatus.VERIFIED,
      isPublished: true,
      publishedAt: new Date('2023-07-05'),
    },
    {
      name: 'Nagarjuna Sagar',
      slug: 'nagarjuna-sagar',
      category: DestinationCategory.DAM_RESERVOIR,
      subCategory: 'dam',
      stateId: telangana.id,
      districtId: getDistrict('nalgonda').id,
      address: 'Nagarjuna Sagar, Nalgonda District, Telangana 508202',
      latitude: 16.5833,
      longitude: 79.3167,
      shortDescription: 'World\'s largest masonry dam on Krishna River - massive reservoir with island museum and Buddhist relics.',
      fullDescription: `Nagarjuna Sagar is one of the world's largest masonry dams, built across the Krishna River. Completed in 1969, the dam is 1.6 km long and 124 meters high, creating a massive reservoir with a capacity of 11.5 TMC ft - one of the largest man-made lakes in the world.

The project was a landmark in India's post-independence development, providing irrigation to over 2 million acres and generating hydroelectric power. The reservoir stretches over 150 km upstream, creating a vast water body with numerous islands.

The most famous island is Nagarjunakonda, which houses an archaeological museum preserving Buddhist relics excavated before the area was submerged. The island was once a major Buddhist center (2nd-3rd century CE) with universities, monasteries, and stupas. The museum displays Buddha relics, sculptures, and inscriptions.

The dam also features a massive hydroelectric power plant and the Nagarjuna Sagar left and right canals that transformed agriculture in the region. The viewpoint at the dam offers spectacular views of the gushing spillway gates during monsoon.`,
      history: `The project was conceived in the 1950s as part of India's Green Revolution. Construction began in 1955 and was completed in 1969 under Prime Minister Indira Gandhi. The reservoir submerged the ancient Buddhist site of Nagarjunakonda, leading to one of India's largest archaeological salvage operations. The relics were moved to the island museum. The project displaced thousands of villages but transformed the region's agriculture.`,
      significance: 'World\'s largest masonry dam. Major irrigation and hydroelectric project. Buddhist heritage site (Nagarjunakonda). Transformed regional economy. Engineering landmark of independent India.',
      bestTimeToVisit: 'October to March; Monsoon (July-Sep) for spillway views',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '9:00-17:00', tue: '9:00-17:00', wed: '9:00-17:00', thu: '9:00-17:00', fri: '9:00-17:00', sat: '9:00-17:00', sun: '9:00-17:00' }),
      entryFee: '₹20 (museum extra); boat to island separate',
      entryFeeVerified: true,
      howToReachRoad: '150 km from Hyderabad via NH65. Well connected by buses from Hyderabad (MGBS, JBS). 150 km from Vijayawada.',
      nearestRailway: 'Macherla Railway Station (25 km) / Miryalaguda (40 km)',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (160 km) / Vijayawada (180 km)',
      localTransport: 'Boats to Nagarjunakonda island. Auto-rickshaws, buses at dam site.',
      facilities: ['parking', 'restroom', 'drinking_water', 'museum', 'boating', 'viewpoint', 'hydroelectric_plant_tour'],
      accessibility: 'Partially accessible. Dam viewpoint accessible. Museum on island requires boat. Some steps at museum.',
      accommodation: 'AP Tourism Haritha Hotel, Telangana Tourism cottages. Budget lodges in nearby towns.',
      foodOptions: 'Hotel restaurant. Local Andhra/Telangana cuisine. Famous for Krishna River fish.',
      images: [
        { url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200', altText: 'Nagarjuna Sagar Dam', caption: 'Massive masonry dam', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Monsoon (July-Sep) for spectacular spillway gates opening. 2. Visit Nagarjunakonda island museum (boat 30 min each way). 3. Viewpoint at dam top for panoramic views. 4. Carry ID for dam entry. 5. Combine with Ethipothala Falls (14 km downstream).',
      safetyInfo: 'Safe, well-managed government facility. Life jackets for boats. Dam area restricted - follow signs. Strong currents near spillway.',
      officialWebsite: 'https://irrigation.telangana.gov.in',
      sourceReferences: ['https://irrigation.telangana.gov.in/', 'https://telanganatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-09'),
      verificationStatus: VerificationStatus.VERIFIED,
      isPublished: true,
      publishedAt: new Date('2023-07-08'),
    },
    // HILL STATIONS / MOUNTAINS
    {
      name: 'Ananthagiri Hills',
      slug: 'ananthagiri-hills',
      category: DestinationCategory.MOUNTAIN_HILL,
      subCategory: 'hill_station',
      stateId: telangana.id,
      districtId: getDistrict('vikarabad').id,
      address: 'Ananthagiri Hills, Vikarabad District, Telangana 501101',
      latitude: 17.3333,
      longitude: 77.9000,
      shortDescription: 'Serene hill station near Hyderabad - coffee plantations, trekking trails, and ancient Anantha Padmanabha Swamy temple.',
      fullDescription: `Ananthagiri Hills is a serene hill station located in the Vikarabad district, just 80 km from Hyderabad. Rising to about 600-700 meters above sea level, these hills offer a cool, misty escape from the plains' heat. The hills are part of the Eastern Ghats and are covered with dense deciduous forests and coffee plantations.

The area is named after the ancient Anantha Padmanabha Swamy Temple, a cave temple dedicated to Lord Vishnu in his Anantha Sayana (reclining) form. The temple is believed to be over 1000 years old and is located in a natural cave formation.

The hills offer several trekking trails of varying difficulty, passing through coffee estates, dense forests, and tribal villages. The Musi River, which flows through Hyderabad, originates from these hills. The viewpoint at the top offers panoramic views of the surrounding valleys and, on clear days, the Hyderabad skyline.

The hills are also home to the Kotapally Reservoir and several small waterfalls that come alive during monsoon. The area is being developed as an eco-tourism destination with camping facilities, nature walks, and birdwatching opportunities.`,
      history: `The Anantha Padmanabha Swamy Temple is believed to date back to the 10th-11th century. The hills were traditionally inhabited by tribal communities (Lambada, Yerukala). Coffee cultivation was introduced during the British period. The area was a summer retreat for the Nizams of Hyderabad. In recent years, the Telangana government has developed it as a weekend getaway from Hyderabad.`,
      significance: 'Closest hill station to Hyderabad (80 km). Source of Musi River. Ancient cave temple. Coffee plantations. Emerging eco-tourism destination.',
      bestTimeToVisit: 'July to February (monsoon for greenery, winter for mist); avoid summer',
      visitDuration: 'Full day or overnight',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (temple free)',
      entryFeeVerified: true,
      howToReachRoad: '80 km from Hyderabad via NH163 to Vikarabad, then hill road. 7 km from Vikarabad town. Regular buses from Hyderabad (MGBS) to Vikarabad.',
      nearestRailway: 'Vikarabad Junction (7 km) - on Secunderabad-Wadi line',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (90 km)',
      localTransport: 'Auto-rickshaws from Vikarabad. Private vehicle recommended for hills. Shared jeeps available.',
      facilities: ['parking', 'restroom', 'drinking_water', 'trekking_trails', 'camping', 'viewpoint', 'coffee_plantation_tour'],
      accessibility: 'Partially accessible. Temple in cave has steps. Hill roads steep. Viewpoints accessible by vehicle.',
      accommodation: 'Telangana Tourism cottages, Forest guest house, camping sites. Budget lodges in Vikarabad town.',
      foodOptions: 'Simple vegetarian at temple. Coffee estate homestays offer meals. Local tribal cuisine available.',
      images: [
        { url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200', altText: 'Ananthagiri Hills misty landscape', caption: 'Misty hills and coffee plantations', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Monsoon (July-Sep) for lush greenery and waterfalls. 2. Winter (Nov-Feb) for misty mornings and cool weather. 3. Carry light woolens in winter. 4. Trek to temple cave (moderate). 5. Visit coffee plantations (buy fresh coffee). 6. Camping available - book via Telangana Tourism. 7. Perfect weekend trip from Hyderabad.',
      safetyInfo: 'Safe area. Hill roads can be foggy in winter - drive carefully. Monsoon roads slippery. Temple cave has steps.',
      officialWebsite: 'https://telanganatourism.gov.in',
      sourceReferences: ['https://telanganatourism.gov.in/', 'https://telanganatourism.gov.in/destination/ananthagiri-hills/'],
      lastVerifiedDate: new Date('2024-01-07'),
      verificationStatus: VerificationStatus.VERIFIED,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-07-12'),
    },
    // HIDDEN GEMS
    {
      name: 'Mallela Theertham',
      slug: 'mallela-theertham',
      category: DestinationCategory.WATERFALL,
      subCategory: 'hidden_gem',
      stateId: telangana.id,
      districtId: getDistrict('nalgonda').id,
      address: 'Mallela Theertham, Nalgonda District, Telangana',
      latitude: 16.6500,
      longitude: 79.2500,
      shortDescription: 'Hidden 45-foot waterfall in Nallamala forest - sacred site where sages meditated, accessible via forest trek.',
      fullDescription: `Mallela Theertham is a hidden gem located in the dense Nallamala forests near the Krishna River. This 45-foot waterfall cascades down rocky cliffs into a crystal-clear pool, surrounded by pristine forest. The name "Mallela Theertham" means "Jasmine Sacred Water" in Telugu.

The waterfall is fed by a perennial stream that originates in the Nallamala hills. The approach involves a 2 km trek through beautiful forest trails from the nearest road point. The area is part of the Nagarjunasagar-Srisailam Tiger Reserve (NSTR) - the largest tiger reserve in India.

The waterfall has religious significance - it's believed that sages performed penance here. There's a small Shiva lingam near the waterfall that's worshipped by local tribal communities (Chenchu). The forest trek passes through diverse flora - teak, bamboo, terminalia - with chances to spot wildlife like deer, peacocks, and various birds.`,
      history: `Known to Chenchu tribal communities for centuries as a sacred site. The name suggests ancient religious use ("theertham" = sacred water). The area was part of the ancient Nallamala forest kingdom. Recently brought to wider attention by trekking groups and nature enthusiasts. Still relatively unknown compared to major waterfalls.`,
      significance: 'Hidden waterfall in Nallamala Tiger Reserve. Sacred site for Chenchu tribals. Pristine forest trek. Off-the-beaten-path experience.',
      bestTimeToVisit: 'July to December (post-monsoon best); avoid summer',
      visitDuration: '3-4 hours including trek',
      visitingHours: JSON.stringify({ mon: '6:00-17:00', tue: '6:00-17:00', wed: '6:00-17:00', thu: '6:00-17:00', fri: '6:00-17:00', sat: '6:00-17:00', sun: '6:00-17:00' }),
      entryFee: 'Forest entry permit required (₹50)',
      entryFeeVerified: true,
      howToReachRoad: '160 km from Hyderabad via Nagarjuna Sagar. Last 10 km forest road - 4x4 essential. 2 km trek from parking.',
      nearestRailway: 'Macherla (40 km) / Miryalaguda (50 km)',
      nearestAirport: 'Hyderabad (180 km) / Vijayawada (150 km)',
      localTransport: 'Private 4x4 essential. Forest guide mandatory. 2 km trek each way.',
      facilities: ['forest_guide_mandatory', 'trekking_trail'],
      accessibility: 'Not accessible. Forest trek with steep, uneven terrain.',
      accommodation: 'Forest guest house at Nagarjuna Sagar (30 km). Basic lodges in Macherla.',
      foodOptions: 'No facilities. Carry all food, water. Meals at Nagarjuna Sagar.',
      images: [
        { url: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=1200', altText: 'Mallela Theertham hidden waterfall', caption: 'Hidden cascade in Nallamala forest', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Forest permit mandatory - obtain at Nagarjuna Sagar forest office. 2. Forest guide mandatory - hire at entry. 3. 2 km trek each way - moderate difficulty. 4. Leeches in monsoon - wear leech socks. 5. No mobile network. 6. Carry all supplies. 7. Return before 3 PM. 8. Chenchu tribal guides available - support local community.',
      safetyInfo: 'Tiger reserve area - follow guide instructions strictly. Leeches, slippery rocks. No mobile network. Remote - medical help far. Travel in groups.',
      officialWebsite: 'https://telanganatourism.gov.in',
      sourceReferences: ['https://telanganatourism.gov.in/', 'https://nstr.telangana.gov.in/'],
      lastVerifiedDate: new Date('2024-01-06'),
      verificationStatus: VerificationStatus.VERIFIED,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-01'),
    },
    {
      name: 'Pocharam Wildlife Sanctuary',
      slug: 'pocharam-sanctuary',
      category: DestinationCategory.FOREST_WILDLIFE,
      subCategory: 'sanctuary',
      stateId: telangana.id,
      districtId: getDistrict('medak').id,
      address: 'Pocharam, Medak District, Telangana 502110',
      latitude: 18.0000,
      longitude: 78.2000,
      shortDescription: 'Former Nizam hunting ground turned sanctuary - 130 sq km of forest, lake, and diverse wildlife near Hyderabad.',
      fullDescription: `Pocharam Wildlife Sanctuary, spread over 130 sq km, was once the private hunting ground of the Nizams of Hyderabad. Declared a sanctuary in 1952, it's one of Telangana's oldest protected areas. The sanctuary surrounds the Pocharam Lake, created by the Pocharam Dam on the Allair River (a tributary of the Manjira).

The sanctuary's terrain varies from dry deciduous forest to scrubland, with the lake as the centerpiece. It's home to diverse wildlife including spotted deer, sambar, nilgai, wild boar, jackal, and numerous bird species (over 150 recorded). The lake attracts migratory birds in winter - painted storks, pelicans, flamingos, and various ducks.

The sanctuary has a 4.5 km nature trail, watchtowers for wildlife viewing, and a museum displaying local flora and fauna. The Pocharam Dam on the Allair River is an engineering landmark. The sanctuary is an easy day trip from Hyderabad (100 km) and combines well with Medak Cathedral (20 km).`,
      history: `Originally part of the Nizam's private shikar (hunting) grounds. The Pocharam Dam was built in 1916-1922 by the Nizam's government for irrigation. Declared a wildlife sanctuary in 1952 after the Nizam's rule ended. The sanctuary has faced challenges from encroachment and poaching but remains an important green lung near Hyderabad.`,
      significance: 'Former Nizam hunting ground. 130 sq km near Hyderabad. Pocharam Lake for birdwatching. Easy access from Hyderabad. Conservation success story.',
      bestTimeToVisit: 'October to March (birds, pleasant); Monsoon for greenery',
      visitDuration: '3-4 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹20 Indians, ₹100 Foreigners',
      entryFeeVerified: true,
      howToReachRoad: '100 km from Hyderabad via NH44. 15 km from Medak town. Regular buses from Hyderabad (MGBS) to Medak.',
      nearestRailway: 'Medak Railway Station (20 km) / Kamareddy (30 km)',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (110 km)',
      localTransport: 'Private vehicle recommended. Auto-rickshaws from Medak. Sanctuary vehicle for internal roads.',
      facilities: ['parking', 'restroom', 'drinking_water', 'nature_trail', 'watchtowers', 'museum', 'interpretation_center'],
      accessibility: 'Partially accessible. Museum and lakeside accessible. Nature trail uneven.',
      accommodation: 'Forest guest house (book via Forest Dept). Budget lodges in Medak (15 km).',
      foodOptions: 'No facilities inside. Carry food/water. Meals in Medak town.',
      images: [
        { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200', altText: 'Pocharam Wildlife Sanctuary lake', caption: 'Pocharam Lake with migratory birds', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Winter (Nov-Feb) best for migratory birds. 2. Early morning (6-8 AM) best for wildlife. 3. Carry binoculars and bird guide. 4. Nature trail 4.5 km - wear good shoes. 5. Combine with Medak Cathedral (20 km). 5. Book forest guest house early.',
      safetyInfo: 'Safe, well-managed sanctuary. Stay on trails. No swimming in lake. Respect wildlife distance.',
      officialWebsite: 'https://telanganatourism.gov.in',
      sourceReferences: ['https://telanganatourism.gov.in/', 'https://forest.telangana.gov.in/'],
      lastVerifiedDate: new Date('2024-01-04'),
      verificationStatus: VerificationStatus.VERIFIED,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-05'),
    },
    {
      name: 'Koilsagar Dam',
      slug: 'koilsagar-dam',
      category: DestinationCategory.LAKE,
      subCategory: 'dam_reservoir',
      stateId: telangana.id,
      districtId: getDistrict('mahabubnagar').id,
      address: 'Koilsagar, Mahabubnagar District, Telangana 509339',
      latitude: 16.7000,
      longitude: 77.5000,
      shortDescription: 'Scenic irrigation dam on Peddavagu stream - boating, birdwatching, and sunset views in tranquil setting.',
      fullDescription: `Koilsagar Dam is a medium irrigation project built across the Peddavagu stream (a tributary of the Krishna River) in Mahabubnagar district. The dam creates a picturesque reservoir surrounded by rocky hills and dry deciduous forest.

The dam was completed in the 1950s and provides irrigation to surrounding farmland. The reservoir is about 8 km long and offers boating facilities. The surrounding landscape of rocky outcrops, thorny scrub forest, and the water body creates a unique Deccan plateau aesthetic. Sunset views over the water are particularly spectacular.

The area is a birdwatching hotspot - painted storks, pelicans, cormorants, and various waders visit the reservoir. The dam site has a small garden, viewpoints, and a cafeteria. It's a peaceful, off-the-beaten-path destination for a day trip from Hyderabad (140 km).`,
      history: `Built in the 1950s as part of India's early irrigation development. The Peddavagu stream is a seasonal tributary of the Krishna River. The project was one of the early irrigation schemes in the region. The dam has been maintained by the Irrigation Department and recently developed as a minor tourist spot.`,
      significance: 'Peaceful reservoir in Deccan landscape. Birdwatching destination. Easy day trip from Hyderabad. Offbeat location.',
      bestTimeToVisit: 'October to March; Monsoon for full reservoir',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: 'Free (boating extra)',
      entryFeeVerified: true,
      howToReachRoad: '140 km from Hyderabad via NH44 to Mahabubnagar, then district roads. 25 km from Mahabubnagar town.',
      nearestRailway: 'Mahabubnagar Railway Station (25 km) / Jadcherla (30 km)',
      nearestAirport: 'Rajiv Gandhi International Airport, Hyderabad (150 km)',
      localTransport: 'Private vehicle recommended. Auto-rickshaws from Mahabubnagar. Boats at dam.',
      facilities: ['parking', 'restroom', 'drinking_water', 'boating', 'viewpoint', 'cafeteria'],
      accessibility: 'Partially accessible. Viewpoint and garden accessible. Dam top has steps.',
      accommodation: 'Budget lodges in Mahabubnagar (25 km). Forest guest house (book via Irrigation Dept).',
      foodOptions: 'Cafeteria at dam (basic). Meals in Mahabubnagar town.',
      images: [
        { url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200', altText: 'Koilsagar Dam reservoir', caption: 'Reservoir at sunset', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Sunset is the best time for views. 2. Winter for migratory birds. 3. Carry food/water - limited facilities. 4. Combine with Pillalamarri (800-year-old banyan, 20 km). 5. Peaceful weekday visit - weekends can be busy.',
      safetyInfo: 'Safe, well-maintained irrigation facility. No swimming. Follow dam safety signs.',
      officialWebsite: 'https://irrigation.telangana.gov.in',
      sourceReferences: ['https://irrigation.telangana.gov.in/', 'https://telanganatourism.gov.in/'],
      lastVerifiedDate: new Date('2024-01-02'),
      verificationStatus: VerificationStatus.VERIFIED,
      isHiddenGem: true,
      isPublished: true,
      publishedAt: new Date('2023-08-10'),
    },
    // ADVENTURE
    {
      name: 'Ethipothala Falls',
      slug: 'ethipothala-falls',
      category: DestinationCategory.WATERFALL,
      subCategory: 'adventure',
      stateId: telangana.id,
      districtId: getDistrict('nalgonda').id,
      address: 'Ethipothala, Nalgonda District, Telangana 508202',
      latitude: 16.5500,
      longitude: 79.3000,
      shortDescription: '21-meter cascade on Chandravanka River with crocodile breeding center and ancient caves - 14 km from Nagarjuna Sagar.',
      fullDescription: `Ethipothala Falls is a picturesque 21-meter (70 ft) waterfall on the Chandravanka River, a tributary of the Krishna River. Located just 14 km downstream from Nagarjuna Sagar Dam, this waterfall is unique for its setting - the water cascades into a deep lagoon that houses a crocodile breeding center.

The falls are formed by three streams - Chandravanka, Nakkala, and Tummala - that merge and plunge down a rocky cliff. The surrounding area is lush with vegetation, and the mist from the falls creates a cool microclimate. The crocodile breeding center, established in 1982, breeds mugger crocodiles for conservation and release into the wild.

Nearby are the ancient Ethipothala Caves, believed to have been used by Buddhist monks for meditation. The caves have simple rock-cut chambers and are accessible via a short trek. The area also has a viewpoint offering panoramic views of the falls and the river valley.`,
      history: `The falls have been a local picnic spot for generations. The crocodile breeding center was established in 1982 by the Forest Department as part of the mugger crocodile conservation program. The area was developed as a tourist destination in the 1990s. The name "Ethipothala" in Telugu means "lift and pour" - describing the waterfall's action.`,
      significance: 'Unique combination of waterfall, crocodile breeding center, and Buddhist caves. Close to Nagarjuna Sagar. Conservation and heritage site.',
      bestTimeToVisit: 'July to February (post-monsoon best); Monsoon for full flow',
      visitDuration: '2-3 hours',
      visitingHours: JSON.stringify({ mon: '6:00-18:00', tue: '6:00-18:00', wed: '6:00-18:00', thu: '6:00-18:00', fri: '6:00-18:00', sat: '6:00-18:00', sun: '6:00-18:00' }),
      entryFee: '₹20 per person',
      entryFeeVerified: true,
      howToReachRoad: '165 km from Hyderabad via NH65 to Nagarjuna Sagar, then 14 km downstream. Well marked from dam.',
      nearestRailway: 'Macherla (20 km) / Miryalaguda (35 km)',
      nearestAirport: 'Hyderabad (175 km) / Vijayawada (170 km)',
      localTransport: 'Private vehicle recommended. Auto-rickshaws from Nagarjuna Sagar. Short walk from parking.',
      facilities: ['parking', 'restroom', 'drinking_water', 'crocodile_center', 'viewpoint', 'cafeteria', 'caves'],
      accessibility: 'Partially accessible. Main viewpoint accessible. Crocodile center has steps. Caves require trek.',
      accommodation: 'Nagarjuna Sagar hotels (14 km). Forest guest house nearby.',
      foodOptions: 'Cafeteria at site. Meals at Nagarjuna Sagar.',
      images: [
        { url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=1200', altText: 'Ethipothala Falls cascade', caption: 'Waterfall with crocodile center', isPrimary: true, sortOrder: 0 },
      ],
      travelTips: '1. Combine with Nagarjuna Sagar (14 km). 2. Visit crocodile feeding time (check schedule). 3. Trek to Buddhist caves (moderate). 4. Post-monsoon (Oct-Feb) best for flow and weather. 5. Carry water/snacks - limited facilities.',
      safetyInfo: 'Crocodile enclosures are secure. Viewpoint has railings. Slippery near falls. No swimming.',
      officialWebsite: 'https://telanganatourism.gov.in',
      sourceReferences: ['https://telanganatourism.gov.in/', 'https://forest.telangana.gov.in/'],
      lastVerifiedDate: new Date('2024-01-01'),
      verificationStatus: VerificationStatus.VERIFIED,
      isPublished: true,
      publishedAt: new Date('2023-08-15'),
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
    
    // Add images
    for (const img of images) {
      await prisma.destinationImage.upsert({
        where: { 
          id: img.url // Using URL as unique identifier for upsert
        },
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
  
  // Update district destination counts
  for (const district of districts) {
    const count = await prisma.destination.count({
      where: { districtId: district.id, isPublished: true }
    })
    await prisma.district.update({
      where: { id: district.id },
      data: { destinationCount: count }
    })
  }
  
  // Update state destination count
  const stateCount = await prisma.destination.count({
    where: { stateId: telangana.id, isPublished: true }
  })
  await prisma.state.update({
    where: { id: telangana.id },
    data: { destinationCount: stateCount }
  })
  
  // Create nearby destination relationships (sample)
  const destinations = await prisma.destination.findMany({
    where: { stateId: telangana.id },
    select: { id: true, slug: true, latitude: true, longitude: true, category: true }
  })
  
  // Create some nearby relationships
  const ramappa = destinations.find(d => d.slug === 'ramappa-temple')
  const laknavaram = destinations.find(d => d.slug === 'laknavaram-lake')
  const bogatha = destinations.find(d => d.slug === 'bogatha-waterfalls')
  const warangalFort = destinations.find(d => d.slug === 'warangal-fort')
  const thousandPillar = destinations.find(d => d.slug === 'thousand-pillar-temple')
  
  const nearbyPairs = [
    { from: ramappa, to: laknavaram, dist: 18.5, time: 35 },
    { from: ramappa, to: bogatha, dist: 25.3, time: 45 },
    { from: ramappa, to: warangalFort, dist: 65, time: 90 },
    { from: warangalFort, to: thousandPillar, dist: 6, time: 15 },
    { from: bogatha, to: laknavaram, dist: 30, time: 50 },
    { from: laknavaram, to: warangalFort, dist: 70, time: 95 },
  ]
  
  for (const pair of nearbyPairs) {
    if (pair.from && pair.to) {
      await prisma.destinationNearby.upsert({
        where: {
          destinationId_nearbyDestinationId: {
            destinationId: pair.from.id,
            nearbyDestinationId: pair.to.id
          }
        },
        update: {},
        create: {
          destinationId: pair.from.id,
          nearbyDestinationId: pair.to.id,
          distanceKm: pair.dist,
          travelTimeMinutes: pair.time,
          transportMode: 'road'
        }
      })
    }
  }
  
  console.log('✅ Created nearby destination relationships')
  
  // Create a sample user for itineraries
  const sampleUser = await prisma.user.upsert({
    where: { email: 'demo@exploreindia.com' },
    update: {},
    create: {
      email: 'demo@exploreindia.com',
      name: 'Demo User',
      role: 'USER',
      emailVerified: new Date(),
    },
  })
  
  // Create sample itineraries
  await prisma.itinerary.create({
    data: {
      name: '2-Day Telangana Heritage Trip',
      description: 'Explore ancient temples, historic forts, and vibrant culture',
      startDate: new Date('2024-01-20'),
      endDate: new Date('2024-01-21'),
      startLocation: 'Hyderabad, Telangana',
      startLat: 17.3850,
      startLng: 78.4867,
      isPublic: true,
      totalDistanceKm: 320,
      estimatedCost: '₹5,000-8,000 per person',
      userId: sampleUser.id,
      days: {
        create: [
          {
            dayNumber: 1,
            date: new Date('2024-01-20'),
            notes: 'Start early from Hyderabad',
            stops: {
              create: [
                { destinationId: ramappa?.id, sortOrder: 1, startTime: '08:00', endTime: '11:00', durationMinutes: 180, travelFromPreviousMin: 240, travelFromPreviousKm: 210, transportMode: 'car', notes: 'Drive from Hyderabad' },
                { destinationId: laknavaram?.id, sortOrder: 2, startTime: '12:00', endTime: '15:00', durationMinutes: 180, travelFromPreviousMin: 35, travelFromPreviousKm: 18.5, transportMode: 'car', notes: 'Boating and suspension bridge' },
                { destinationId: bogatha?.id, sortOrder: 3, startTime: '16:00', endTime: '18:00', durationMinutes: 120, travelFromPreviousMin: 50, travelFromPreviousKm: 30, transportMode: 'car', notes: 'Evening waterfall visit' },
              ]
            }
          },
          {
            dayNumber: 2,
            date: new Date('2024-01-21'),
            notes: 'Warangal heritage circuit',
            stops: {
              create: [
                { destinationId: warangalFort?.id, sortOrder: 1, startTime: '08:00', endTime: '11:00', durationMinutes: 180, travelFromPreviousMin: 95, travelFromPreviousKm: 70, transportMode: 'car', notes: 'Drive from Laknavaram' },
                { destinationId: thousandPillar?.id, sortOrder: 2, startTime: '11:30', endTime: '13:00', durationMinutes: 90, travelFromPreviousMin: 15, travelFromPreviousKm: 6, transportMode: 'car', notes: 'Short drive' },
                { customName: 'Return to Hyderabad', sortOrder: 3, startTime: '14:00', endTime: '17:30', durationMinutes: 210, travelFromPreviousMin: 120, travelFromPreviousKm: 150, transportMode: 'car', latitude: 17.3850, longitude: 78.4867, notes: 'Drive back' },
              ]
            }
          }
        ]
      }
    }
  })
  
  console.log('✅ Created sample itinerary')
  console.log('🎉 Telangana seeding complete!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })