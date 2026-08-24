import { Locomotive, PassengerCoach, GoodsWagon, TrainType } from '../types/railway';

export const INITIAL_LOCOMOTIVES: Locomotive[] = [
  {
    id: 'loco-wap7',
    name: 'Indian Railways WAP-7',
    classCode: 'WAP-7',
    category: 'Electric Locomotive',
    manufacturer: 'Chittaranjan Locomotive Works (CLW) / DLW / DMW',
    country: 'India',
    operator: 'Indian Railways',
    powerKW: 4740,
    horsepowerHP: 6350,
    maxSpeedKmh: 160,
    fuelType: '25 kV 50 Hz AC Overhead Electric',
    tractionType: 'AC-AC Transmission',
    wheelArrangement: 'Co-Co',
    gauge: '1,676 mm (5 ft 6 in) Broad Gauge',
    productionYear: '2000 - Present',
    servicePeriod: '2000 - Present (Active Backbone)',
    weightTons: 123,
    tractiveEffortKN: 322,
    shortDescription: 'The premier passenger workhorse of Indian Railways, capable of hauling 24-coach trains at speeds up to 160 km/h with regenerative braking.',
    fullOverview: 'The WAP-7 is a high-power, high-acceleration electric passenger locomotive developed by Chittaranjan Locomotive Works based on the ABB design. Known for its distinct dual cab design and aerodynamic fiberglass front (in modern HOG variants), the WAP-7 delivers 6,350 hp with 3-phase induction traction motors and GTO/IGBT microprocessor control. It is equipped with Head-On Generation (HOG) technology, eliminating noisy diesel power cars on passenger trains.',
    keyFeatures: [
      'IGBT-based 3-phase AC-AC propulsion with microprocessor control',
      'Head-On Generation (HOG) supplying 750V 3-phase AC to passenger coaches',
      'Regenerative braking returning up to 25% electrical power to the overhead catenary',
      'Crew-friendly air-conditioned ergonomic driving cabs (in latest variants)',
      'Capable of rapid acceleration with heavy 24-coach LHB trains'
    ],
    technicalSpecs: {
      'Traction Motors': '6x 6FRA 6068 3-phase squirrel cage induction motors',
      'Inverter Type': 'IGBT Converter / Water-cooled Traction Inverters',
      'Transformer Rating': '6,530 kVA with 4 traction windings & 1 auxiliary winding',
      'Braking System': 'Computer-controlled electropneumatic + Regenerative dynamic brakes',
      'Starting Tractive Effort': '322 kN (72,400 lbf)',
      'Continuous Tractive Effort': '228 kN (51,300 lbf)',
      'Wheel Diameter': '1,092 mm (new) / 1,016 mm (condemning)',
      'Axle Load': '20.5 tonnes per axle'
    },
    images: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    tags: ['Electric', 'Passenger', 'WAP-7', 'CLW', 'Broad Gauge', 'HOG', 'AC Traction'],
    featured: true,
    createdAt: '2024-01-10T08:00:00.000Z',
    updatedAt: '2024-01-10T08:00:00.000Z'
  },
  {
    id: 'loco-wag9',
    name: 'Indian Railways WAG-9 / WAG-9HH',
    classCode: 'WAG-9 / WAG-9HH',
    category: 'Electric Locomotive',
    manufacturer: 'Chittaranjan Locomotive Works (CLW) / BLW',
    country: 'India',
    operator: 'Indian Railways & Dedicated Freight Corridors (DFCCIL)',
    powerKW: 6710,
    horsepowerHP: 9000,
    maxSpeedKmh: 120,
    fuelType: '25 kV 50 Hz AC Overhead Electric',
    tractionType: 'AC-AC Transmission',
    wheelArrangement: 'Co-Co',
    gauge: '1,676 mm (5 ft 6 in) Broad Gauge',
    productionYear: '1996 - Present',
    servicePeriod: '1996 - Present',
    weightTons: 135,
    tractiveEffortKN: 500,
    shortDescription: 'Heavy-haul freight locomotive generating 9,000 HP (WAG-9HH) to power 58-wagon mineral and container trains across steep gradients.',
    fullOverview: 'The WAG-9 is the heavy freight powerhouse of Indian Railways. The upgraded WAG-9HH variant pushes power output up to 9,000 horsepower with 500 kN starting tractive effort, enabling the haulage of heavy freight rakes like BOXNHL and container trains without needing banking assistance on standard gradients.',
    keyFeatures: [
      'Highest tractive effort freight locomotive in regular broad gauge service',
      'Advanced slip-slide control maximizing adhesion under wet track conditions',
      'Heavy-duty GTO/IGBT converter traction drive',
      'Dual cab layout with end-to-end multi-unit (MU) capability'
    ],
    technicalSpecs: {
      'Traction Motors': '6x 6FRA 6068 3-phase AC induction motors',
      'Continuous Rating': '6,710 kW (9,000 hp) on WAG-9HH variant',
      'Gear Ratio': '107:21 (Heavy Freight High Torque)',
      'Starting Tractive Effort': '500 kN (112,400 lbf)',
      'Continuous Tractive Effort': '325 kN',
      'Braking': 'Pneumatic graduated release + Regenerative braking',
      'Axle Load': '22.5 tonnes (upgradable to 25t for DFC corridors)'
    },
    images: [
      'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80',
    tags: ['Electric', 'Freight', 'WAG-9', 'Heavy Haul', 'CLW', 'DFC'],
    featured: true,
    createdAt: '2024-01-11T09:00:00.000Z',
    updatedAt: '2024-01-11T09:00:00.000Z'
  },
  {
    id: 'loco-siemens-vectron',
    name: 'Siemens Vectron Multi-System',
    classCode: 'Siemens Vectron MS',
    category: 'Electric Locomotive',
    manufacturer: 'Siemens Mobility',
    country: 'Germany / Pan-Europe',
    operator: 'DB Cargo, SBB Cargo, PKP Cargo, ÖBB, Railpool',
    powerKW: 6400,
    horsepowerHP: 8580,
    maxSpeedKmh: 200,
    fuelType: 'Multi-Voltage (15 kV 16.7 Hz AC, 25 kV 50 Hz AC, 3 kV DC, 1.5 kV DC)',
    tractionType: 'Multi-system Electric',
    wheelArrangement: 'Bo-Bo',
    gauge: '1,435 mm (Standard Gauge)',
    productionYear: '2010 - Present',
    servicePeriod: '2010 - Present (Over 2,000 units built)',
    weightTons: 88,
    tractiveEffortKN: 300,
    shortDescription: 'Europe’s most versatile interoperable multi-system locomotive running seamlessly across national borders, corridors, and voltages.',
    fullOverview: 'The Siemens Vectron is a modular family of locomotives built to satisfy diverse European rail requirements. Featuring 4-voltage interoperability, ETCS Baseline 3 signalling, and crash-optimized cabs meeting TSI standards, the Vectron has become the standard locomotive for cross-European freight and passenger transit.',
    keyFeatures: [
      'Quad-voltage electrical equipment for seamless cross-border European operations',
      'Integrated European Train Control System (ETCS) and legacy national signalling packages',
      'Crash structure compliant with EN 15227 crashworthiness norms',
      'High modularity allowing rapid conversion between freight and 200 km/h passenger duty'
    ],
    technicalSpecs: {
      'Traction Inverter': 'Water-cooled IGBT converters with individual axle control',
      'Electrical Systems': '15 kV AC / 25 kV AC / 3 kV DC / 1.5 kV DC',
      'Maximum Speed': '200 km/h (passenger) / 160 km/h (standard)',
      'Wheel Diameter': '1,250 mm (new)',
      'Brake Equipment': 'Pneumatic disk brakes with regenerative and rheostatic blending'
    },
    images: [
      'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=1200&q=80',
    tags: ['Electric', 'Multi-System', 'Siemens', 'Europe', 'ETCS', 'High-Speed'],
    featured: true,
    createdAt: '2024-01-12T10:00:00.000Z',
    updatedAt: '2024-01-12T10:00:00.000Z'
  },
  {
    id: 'loco-ge-es44ac',
    name: 'GE Evolution Series ES44AC',
    classCode: 'GE ES44AC (GEVO)',
    category: 'Diesel Locomotive',
    manufacturer: 'GE Transportation / Wabtec',
    country: 'United States',
    operator: 'BNSF, Union Pacific, CSX, Norfolk Southern, CPKC, Rio Tinto',
    powerKW: 3280,
    horsepowerHP: 4400,
    maxSpeedKmh: 120,
    fuelType: 'Diesel (Ultra-Low Sulfur Diesel)',
    tractionType: 'AC-AC Transmission',
    wheelArrangement: 'Co-Co (C-C)',
    gauge: '1,435 mm (Standard Gauge)',
    productionYear: '2003 - 2014 (Over 3,700 units produced)',
    servicePeriod: '2003 - Present',
    weightTons: 196,
    tractiveEffortKN: 870,
    shortDescription: 'The dominant North American heavy-haul diesel-electric locomotive featuring the GEVO-12 four-stroke turbo engine with exceptional fuel efficiency.',
    fullOverview: 'The GE ES44AC is part of General Electric’s Evolution Series, designed to comply with EPA Tier 2 and Tier 3 emissions standards while improving fuel efficiency over earlier Dash 9 and AC4400 models. Driven by a 12-cylinder GEVO turbocharged diesel engine and AC traction motors with computer adhesion control, it handles massive intermodal and mineral unit trains.',
    keyFeatures: [
      'GEVO-12 four-stroke twin-turbocharged 12-cylinder engine',
      'Advanced Individual Axle AC traction control system',
      'Dynamic braking generating up to 98,000 lbs retarding force',
      'High adhesion steerable roller-bearing HiAd / steerable trucks'
    ],
    technicalSpecs: {
      'Prime Mover': 'GE GEVO-12 four-stroke, 12-cylinder turbocharged diesel',
      'Displacement': '188.5 Liters (11,500 cu in)',
      'Fuel Capacity': '5,000 US Gallons (18,927 Liters)',
      'Starting Tractive Effort': '196,000 lbf (870 kN)',
      'Continuous Tractive Effort': '166,000 lbf (738 kN)',
      'Lube Oil Capacity': '410 US Gallons',
      'Cooling Water': '450 US Gallons'
    },
    images: [
      'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?auto=format&fit=crop&w=1200&q=80',
    tags: ['Diesel', 'GE', 'Wabtec', 'North America', 'Heavy Haul', 'AC Traction'],
    featured: true,
    createdAt: '2024-01-13T11:00:00.000Z',
    updatedAt: '2024-01-13T11:00:00.000Z'
  },
  {
    id: 'loco-wdm3d',
    name: 'Indian Railways WDM-3D ALCO',
    classCode: 'WDM-3D',
    category: 'Diesel Locomotive',
    manufacturer: 'Banaras Locomotive Works (BLW / DLW)',
    country: 'India',
    operator: 'Indian Railways',
    powerKW: 2460,
    horsepowerHP: 3300,
    maxSpeedKmh: 140,
    fuelType: 'High-Speed Diesel',
    tractionType: 'AC-DC Transmission',
    wheelArrangement: 'Co-Co',
    gauge: '1,676 mm Broad Gauge',
    productionYear: '2003 - 2016',
    servicePeriod: '2003 - Present',
    weightTons: 117,
    tractiveEffortKN: 392,
    shortDescription: 'The final, most advanced evolution of the legendary ALCO 251 diesel engine family in India with microprocessor control and equalizing bogies.',
    fullOverview: 'The WDM-3D is the pinnacle of the American Locomotive Company (ALCO) 251 series manufactured under license and developed by DLW Varanasi. It features a 3,300 hp turbocharged 16-cylinder engine, microprocessor governor, dual cabs in some variants, high-adhesion bogies, and air-brake equipment with dynamic rheostatic braking.',
    keyFeatures: [
      '16-cylinder ALCO 251 Plus turbo diesel with ABB/Napier turbocharger',
      'Microprocessor excitation and fault diagnostic display',
      'High adhesion Co-Co fabricated bogie design',
      'Iconic deep chugging exhaust sound loved by rail enthusiasts worldwide'
    ],
    technicalSpecs: {
      'Engine': 'ALCO 251-C 16-cylinder 4-stroke turbocharged diesel',
      'RPM Range': '400 (Idle) to 1,050 (Full Notch 8)',
      'Alternator': 'BHEL TA 10102 EV Traction Alternator',
      'Traction Motors': '6x BHEL TM 4907 / 7362 DC traction motors',
      'Fuel Tank Capacity': '5,000 Liters'
    },
    images: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    tags: ['Diesel', 'ALCO', 'BLW', 'Broad Gauge', 'Classic', 'Microprocessor'],
    featured: false,
    createdAt: '2024-01-14T12:00:00.000Z',
    updatedAt: '2024-01-14T12:00:00.000Z'
  },
  {
    id: 'loco-big-boy',
    name: 'Union Pacific Big Boy 4014',
    classCode: 'UP 4000 Class (Big Boy)',
    category: 'Steam Locomotive',
    manufacturer: 'American Locomotive Company (ALCO Schenectady)',
    country: 'United States',
    operator: 'Union Pacific Railroad (Heritage Fleet)',
    powerKW: 4690,
    horsepowerHP: 6290,
    maxSpeedKmh: 130,
    fuelType: 'Heavy Fuel Oil (No. 5/6) / Originally Bituminous Coal',
    tractionType: 'Steam / Direct Drive',
    wheelArrangement: '4-8-8-4 (Simple Articulated Mallet)',
    gauge: '1,435 mm (Standard Gauge)',
    productionYear: '1941 - 1944 (25 units built)',
    servicePeriod: '1941 - 1961 (Restored to active excursion service 2019 - Present)',
    weightTons: 548,
    tractiveEffortKN: 602,
    shortDescription: 'The world’s largest and most powerful operating steam locomotive, engineered to conquer the steep 1.14% grade of the Wasatch Mountains in Utah.',
    fullOverview: 'The Union Pacific Big Boy is an articulated 4-8-8-4 steam locomotive widely regarded as one of the greatest engineering marvels in railroad history. Measuring over 132 feet in length and weighing over 1.2 million pounds with tender, No. 4014 was meticulously restored by the Union Pacific Steam Team in Cheyenne, Wyoming, and today operates nationwide as an ambassador of rail heritage.',
    keyFeatures: [
      'Simple articulated 4-8-8-4 configuration with two independent engine sets',
      'Four cylinders (23.75 in diameter x 32 in stroke) with Walschaerts valve gear',
      'Massive 150 sq ft grate area boiler operating at 300 psi steam pressure',
      'Centipede 14-wheel tender carrying 25,000 gal water and converted fuel oil'
    ],
    technicalSpecs: {
      'Boiler Pressure': '300 psi (2.07 MPa)',
      'Cylinders': 'Four 23.75 × 32 in (603 × 813 mm)',
      'Driving Wheel Diameter': '68 in (1,727 mm)',
      'Total Engine & Tender Weight': '1,208,750 lbs (548.3 tonnes)',
      'Grate Area': '150.3 sq ft (13.96 m²)',
      'Tractive Effort': '135,375 lbf (602.2 kN)'
    },
    images: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    tags: ['Steam', 'Articulated', 'Big Boy', 'Union Pacific', 'Historic', 'Heritage'],
    featured: true,
    createdAt: '2024-01-15T13:00:00.000Z',
    updatedAt: '2024-01-15T13:00:00.000Z'
  },
  {
    id: 'loco-shinkansen-n700s',
    name: 'JR Central Shinkansen N700S Series',
    classCode: 'Shinkansen N700S (Supreme)',
    category: 'High-Speed Power Car',
    manufacturer: 'Nippon Sharyo / Hitachi Rail',
    country: 'Japan',
    operator: 'JR Central / JR West',
    powerKW: 17080,
    horsepowerHP: 22900,
    maxSpeedKmh: 360,
    fuelType: '25 kV 60 Hz AC Overhead Electric',
    tractionType: 'AC-AC Transmission',
    wheelArrangement: 'Bo-Bo Distributed Traction (14M2T in 16-car rake)',
    gauge: '1,435 mm (Standard Gauge)',
    productionYear: '2020 - Present',
    servicePeriod: '2020 - Present (Tokaido & Sanyo Shinkansen)',
    weightTons: 700,
    tractiveEffortKN: 410,
    shortDescription: 'The "Supreme" next-generation bullet train featuring silicon carbide (SiC) semiconductors, active vibration suspension, and battery emergency propulsion.',
    fullOverview: 'The N700S ("Supreme") is the pinnacle of Japanese Shinkansen bullet train engineering. Featuring full-car active suspension, dual aero-supreme nose shape to eliminate micro-pressure tunnel sonic booms, and lightweight SiC power modules, it achieves unmatched energy efficiency and passenger serenity at operating speeds of 285–300 km/h (tested up to 360 km/h).',
    keyFeatures: [
      'Dual Supreme aerodynamic nose design eliminating tunnel boom vibrations',
      'Silicon Carbide (SiC) MOSFET traction inverters reducing power loss by 20%',
      'Emergency Lithium-ion battery self-propulsion system to escape tunnels/bridges during earthquakes',
      'Active electronic vibration control bogies on all cars'
    ],
    technicalSpecs: {
      'Traction System': 'Distributed traction 14 Motor cars + 2 Trailer cars',
      'Motor Rating': '305 kW WMT209 3-phase induction motors per axle',
      'Total Train Power': '17,080 kW (22,900 hp) for 16-car configuration',
      'Power Inverter': 'Full SiC (Silicon Carbide) naturally cooled modules',
      'Tilting Angle': '1.0 degree air-spring body tilt mechanism for curves'
    },
    images: [
      'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&w=1200&q=80',
    tags: ['High-Speed', 'Bullet Train', 'Shinkansen', 'Japan', 'SiC', 'Electric'],
    featured: true,
    createdAt: '2024-01-16T14:00:00.000Z',
    updatedAt: '2024-01-16T14:00:00.000Z'
  },
  {
    id: 'loco-wdg4g',
    name: 'Indian Railways WDG-4G (GE Evolution)',
    classCode: 'WDG-4G / GE ES43ACmi',
    category: 'Diesel Locomotive',
    manufacturer: 'Marhowrah Locomotive Factory (Wabtec / GE Transportation)',
    country: 'India',
    operator: 'Indian Railways',
    powerKW: 3355,
    horsepowerHP: 4500,
    maxSpeedKmh: 120,
    fuelType: 'Diesel (UIC 1 / EPA Tier 3 equivalent)',
    tractionType: 'AC-AC Transmission',
    wheelArrangement: 'Co-Co',
    gauge: '1,676 mm Broad Gauge',
    productionYear: '2017 - Present',
    servicePeriod: '2017 - Present',
    weightTons: 126,
    tractiveEffortKN: 544,
    shortDescription: 'Modern 4500 HP dual-cab diesel freight locomotive built in Bihar under Make in India, setting modern standards for fuel efficiency and emissions.',
    fullOverview: 'The WDG-4G is the product of the joint venture between Indian Railways and GE/Wabtec at Marhowrah, Bihar. Equipped with the GEVO-12 engine, aerodynamic dual air-conditioned cabs, computer-aided diagnostics, and automated engine stop-start (AESS), it has replaced older diesel workhorses.',
    keyFeatures: [
      'GEVO-12 4-stroke 12-cylinder turbocharged Tier-3 compliant diesel engine',
      'Dual ergonomic air-conditioned cabs with digital touch displays and toilet for crew',
      'Automated Engine Start Stop (AESS) cutting idle fuel consumption by 40%',
      'Advanced Individual Inverter Control per axle for superior adhesion on slick tracks'
    ],
    technicalSpecs: {
      'Starting Tractive Effort': '544 kN',
      'Continuous Tractive Effort': '405 kN',
      'Fuel Tank': '6,000 Liters',
      'Brake System': 'CCB-II Computer Controlled Air Brake',
      'Compressor': 'Integrated rotary screw compressor with air dryer'
    },
    images: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    tags: ['Diesel', 'Freight', 'GE', 'Wabtec', 'Broad Gauge', 'Dual Cab'],
    featured: false,
    createdAt: '2024-01-17T15:00:00.000Z',
    updatedAt: '2024-01-17T15:00:00.000Z'
  }
];

export const INITIAL_COACHES: PassengerCoach[] = [
  {
    id: 'coach-lhb-3ac',
    name: 'LHB AC 3-Tier Sleeper Coach (LWACCN)',
    coachCode: 'LWACCN / 3AC',
    category: 'AC 3 Tier',
    coachFamily: 'LHB (Linke Hofmann Busch)',
    manufacturer: 'Rail Coach Factory (RCF) / ICF / Modern Coach Factory (MCF)',
    country: 'India',
    operator: 'Indian Railways (Rajdhani, Duronto, Mail/Express)',
    seatingCapacity: 72,
    berthCapacity: 72,
    lengthMeters: 23.54,
    widthMeters: 3.24,
    heightMeters: 4.04,
    maxSpeedKmh: 160,
    tareWeightTons: 45.6,
    usage: 'Long-distance overnight express and premium superfast trains',
    airConditioned: true,
    couplerType: 'AAR Tightlock Centre Buffer Coupler (CBC)',
    bogieType: 'FIAT-SIG Y-Frame Bogie with Disc Brakes and Primary/Secondary Springs',
    interiorFeatures: [
      '72 comfortable cushioned berths arranged in 9 bays of 6 berths + 2 side berths',
      'Individual reading lights, mobile charging sockets, and foldable snack tables',
      'Roof Mounted AC Package Units (RMPU) with microclimate temperature sensors',
      'Modular bio-vacuum / bio-toilets with automated odor extraction',
      'Acoustic insulation panels reducing internal noise to under 60 dBA'
    ],
    keyFeatures: [
      'Stainless steel anti-telescopic body preventing coach climb/crush in collisions',
      'Axle-mounted pneumatic disc brakes preventing wheel skids (WSP system)',
      'HOG (Head-On Generation) compatible electrical power distribution',
      'Automatic fire and smoke detection alarm with brake application in emergency'
    ],
    technicalSpecs: {
      'Shell Construction': 'Austenitic Stainless Steel (AISI 304 / 409M)',
      'Brake System': 'Pneumatic Axle Disc Brakes with Anti-Skid Wheel Slide Protection (WSP)',
      'AC Capacity': '2x 7 Tonnes RMPU units per coach (Total 14 TR)',
      'Wheelbase': '2,560 mm (FIAT bogie)',
      'Axle Capacity': '16.25 tonnes per axle'
    },
    description: 'The LHB AC 3-Tier (LWACCN) is the backbone of Indian Railways long-distance air-conditioned passenger transit. Designed with German Linke Hofmann Busch technology, it provides superior safety, high-speed stability up to 160 km/h, and comfortable berths.',
    images: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    tags: ['LHB', '3AC', 'Sleeper', 'Air Conditioned', 'FIAT Bogie', 'CBC Coupler'],
    featured: true,
    createdAt: '2024-01-10T08:00:00.000Z',
    updatedAt: '2024-01-10T08:00:00.000Z'
  },
  {
    id: 'coach-lhb-exec-cc',
    name: 'LHB Executive Chair Car (LWFCZAC)',
    coachCode: 'LWFCZAC / EC',
    category: 'Executive Chair Car',
    coachFamily: 'LHB (Linke Hofmann Busch)',
    manufacturer: 'Rail Coach Factory Kapurthala / MCF Raebareli',
    country: 'India',
    operator: 'Indian Railways (Shatabdi Express & Tejas Express)',
    seatingCapacity: 56,
    lengthMeters: 23.54,
    widthMeters: 3.24,
    heightMeters: 4.04,
    maxSpeedKmh: 160,
    tareWeightTons: 43.8,
    usage: 'Daytime premium intercity services like Shatabdi and Tejas Express',
    airConditioned: true,
    couplerType: 'AAR Tightlock CBC Coupler',
    bogieType: 'FIAT-SIG High-Speed Bogie with Hydraulic Dampers',
    interiorFeatures: [
      '2x2 luxury reclining plush seats with calf rests and 180-degree rotatable option (in Tejas/Vande Bharat)',
      'Individual seat-back touch infotainment screens or personalized USB fast-chargers',
      'Panoramic double-glazed tinted windows with integrated pull-down blinds',
      'Concealed diffused LED mood lighting and individual spot reading lamps',
      'Attendant call buttons and automated sliding compartment vestibule doors'
    ],
    keyFeatures: [
      'Generous 42-inch seat pitch for maximum executive legroom',
      'FIAT air-spring secondary suspension delivering ultra-smooth ride index < 2.5',
      'Integrated pantry counter with coffee warmers, bottle coolers, and deep freezers',
      'CCTV surveillance and GPS-based passenger information display system (PIDS)'
    ],
    technicalSpecs: {
      'Seating Configuration': '2 + 2 Executive layout',
      'Ride Index': '< 2.5 at 160 km/h (exceptional stability)',
      'Window Glass': 'Hermetically sealed toughened safety double-glazing with UV filter',
      'Lighting': 'Energy-efficient PWM dimmable LED luminaire system',
      'Floor Material': 'Sound-dampening composite floor with anti-microbial PVC linoleum'
    },
    description: 'The Executive Chair Car coach offers the highest echelon of comfort for daylight intercity train travel. Spacious 2+2 ergonomic seating, expansive picture windows, and smooth FIAT bogies make it the preferred choice for business commuters.',
    images: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    tags: ['LHB', 'Executive', 'Chair Car', 'Shatabdi', 'Tejas', 'Premium'],
    featured: true,
    createdAt: '2024-01-11T09:00:00.000Z',
    updatedAt: '2024-01-11T09:00:00.000Z'
  },
  {
    id: 'coach-lhb-2ac',
    name: 'LHB AC 2-Tier Sleeper Coach (LWACCW)',
    coachCode: 'LWACCW / 2AC',
    category: 'AC 2 Tier',
    coachFamily: 'LHB (Linke Hofmann Busch)',
    manufacturer: 'Integral Coach Factory (ICF) / RCF',
    country: 'India',
    operator: 'Indian Railways',
    seatingCapacity: 52,
    berthCapacity: 52,
    lengthMeters: 23.54,
    widthMeters: 3.24,
    heightMeters: 4.04,
    maxSpeedKmh: 160,
    tareWeightTons: 44.5,
    usage: 'Long-haul overnight premier trains',
    airConditioned: true,
    couplerType: 'Tightlock CBC',
    bogieType: 'FIAT Air-Spring Bogie',
    interiorFeatures: [
      '52 wide berths arranged in 2-tier format (Upper and Lower only, eliminating middle berths)',
      'Individual privacy curtains for each bay and side berth',
      'Spacious storage under lower berths with anti-slip luggage retainers',
      'Four modern modular toilets with liquid soap dispensers and vanity mirrors'
    ],
    keyFeatures: [
      'Enhanced head clearance due to omission of middle berths',
      'Heavy-duty thermal insulation retaining cooling during harsh summers',
      'Electro-pneumatically controlled disc brakes for rapid stops from 160 km/h'
    ],
    technicalSpecs: {
      'Berth Arrangement': '4 per main bay + 2 on aisle side',
      'Tare Weight': '44.5 Tonnes',
      'Air Conditioning': 'Microprocessor controlled 2x 7 Ton RMPU',
      'Emergency Windows': '4 knock-out emergency escape windows per coach'
    },
    description: 'The AC 2-Tier coach combines luxury and spaciousness with its 2-tier vertical berth arrangement, privacy curtains, and generous headroom, ensuring restful overnight cross-country journeys.',
    images: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    tags: ['LHB', '2AC', 'Luxury Sleeper', 'Rajdhani', 'Duronto'],
    featured: false,
    createdAt: '2024-01-12T10:00:00.000Z',
    updatedAt: '2024-01-12T10:00:00.000Z'
  },
  {
    id: 'coach-vande-bharat',
    name: 'Vande Bharat Trainset Motor & Trailer Coach',
    coachCode: 'VB-CC / VB-EC',
    category: 'High-Speed Trainset Coach',
    coachFamily: 'Train 18 / Vande Bharat',
    manufacturer: 'Integral Coach Factory (ICF Chennai)',
    country: 'India',
    operator: 'Indian Railways (Vande Bharat Express network)',
    seatingCapacity: 78,
    lengthMeters: 24.0,
    widthMeters: 3.24,
    heightMeters: 4.15,
    maxSpeedKmh: 180,
    tareWeightTons: 39.2,
    usage: 'Next-generation semi-high-speed daytime and sleeper routes',
    airConditioned: true,
    couplerType: 'Semi-Permanent Scharfenberg Tightlock Coupler',
    bogieType: 'Fully suspended traction motor bogie with pneumatic secondary suspension',
    interiorFeatures: [
      '360-degree rotating seats in Executive Class matching train travel direction',
      'European style gangway seals ensuring sealed, dust-free walk-through rakes',
      'Touch-free sensor automated vacuum toilets with zero-discharge containment',
      'Smart climate control adjusting cooling dynamically based on passenger occupancy',
      'Diffused antibacterial LED illumination with twilight transition modes'
    ],
    keyFeatures: [
      'Distributed traction power system with motors mounted under alternate coaches',
      'Automatic plug-type sliding doors with retractable footstep for station platforms',
      'KAVACH Indian Automatic Train Protection (ATP) integrated systems',
      'Regenerative braking feeding back over 30% electrical energy'
    ],
    technicalSpecs: {
      'Drive System': 'Underfloor 250 kW IGBT 3-phase AC traction motor bogies',
      'Acceleration': '0 to 100 km/h in 52 seconds (faster than bullet trains)',
      'Safety Standard': 'Crashworthiness standard EN 15227 / Fire safety EN 45545 HL3',
      'Braking': 'Electro-pneumatic disc brakes + dynamic regenerative braking'
    },
    description: 'Designed and manufactured natively in India under the "Train 18" project, the Vande Bharat coach is an aerodynamic, self-propelled, world-class passenger coach redefining rail travel with high acceleration, airtight walk-throughs, and automated plug doors.',
    images: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    tags: ['Vande Bharat', 'Train 18', 'Semi-High Speed', 'EMU', 'ICF', 'Modern'],
    featured: true,
    createdAt: '2024-01-13T11:00:00.000Z',
    updatedAt: '2024-01-13T11:00:00.000Z'
  },
  {
    id: 'coach-lhb-pantry',
    name: 'LHB Hot Buffet Pantry Car (LWCBAC)',
    coachCode: 'LWCBAC / Pantry',
    category: 'Pantry Car',
    coachFamily: 'LHB (Linke Hofmann Busch)',
    manufacturer: 'Rail Coach Factory Kapurthala',
    country: 'India',
    operator: 'Indian Railways',
    seatingCapacity: 0,
    lengthMeters: 23.54,
    widthMeters: 3.24,
    heightMeters: 4.04,
    maxSpeedKmh: 160,
    tareWeightTons: 46.2,
    usage: 'Food storage, heating, preparation, and catering management on long distance trains',
    airConditioned: true,
    couplerType: 'Tightlock CBC',
    bogieType: 'FIAT-SIG Bogie',
    interiorFeatures: [
      'Commercial grade stainless steel hot cases, water boilers, and soup warmers',
      'Heavy-duty deep-freezers and bottle chillers running on continuous 3-phase power',
      'Automated dishwashing and sterilization zones for stainless cutlery and trays',
      'Managerial office cabin and catering supervisor control desk'
    ],
    keyFeatures: [
      'Electric flameless cooking/reheating to prevent fire hazards',
      'Heavy-duty smoke exhaust chimneys and fire extinguisher bank',
      'Direct service corridors for quick loading during 2-minute station stops'
    ],
    technicalSpecs: {
      'Kitchen Equipment': 'All-electric 415V 3-phase induction hot plates & Bain-Marie warmers',
      'Refrigeration Capacity': '500 Liters deep freeze (-18°C) + 800 Liters chiller (+4°C)',
      'Water Tank Capacity': '1,800 Liters overhead stainless steel reservoirs'
    },
    description: 'The LHB Pantry Car provides state-of-the-art flameless electrical catering facilities to serve thousands of hot, hygienic meals and refreshments across 30+ hour train journeys.',
    images: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    tags: ['LHB', 'Pantry', 'Catering', 'Kitchen', 'Commercial'],
    featured: false,
    createdAt: '2024-01-14T12:00:00.000Z',
    updatedAt: '2024-01-14T12:00:00.000Z'
  },
  {
    id: 'coach-icf-sleeper',
    name: 'ICF Non-AC Sleeper Class Coach (WGSCN)',
    coachCode: 'WGSCN / SL',
    category: 'Sleeper Coach',
    coachFamily: 'ICF (Integral Coach Factory)',
    manufacturer: 'Integral Coach Factory Chennai / BEML',
    country: 'India',
    operator: 'Indian Railways',
    seatingCapacity: 72,
    berthCapacity: 72,
    lengthMeters: 21.33,
    widthMeters: 3.24,
    heightMeters: 4.02,
    maxSpeedKmh: 110,
    tareWeightTons: 37.8,
    usage: 'Mass affordable long-distance intercity transit',
    airConditioned: false,
    couplerType: 'Screw Coupler with Side Buffers / Retrofitted CBC',
    bogieType: 'ICF All-Coil Bogie with Dashpot Shock Absorbers',
    interiorFeatures: [
      '72 berths arranged in standard 3-tier transverse configuration',
      'Overhead 110V DC fans and wide openable grilled safety windows',
      'Foldable middle berths allowing comfortable daytime seating for 6 passengers per bay',
      'Classic blue/maroon rexine leatherette upholstered cushions'
    ],
    keyFeatures: [
      'Affordable passenger capacity connecting tier-2, tier-3 cities and villages',
      'Rugged corten steel construction proven over 5 decades of Indian rail service',
      'Simple, low-maintenance mechanical systems'
    ],
    technicalSpecs: {
      'Shell Material': 'Corten Steel Corrosion-Resistant Shell',
      'Braking': 'Twin Pipe Graduated Release Air Brakes with Tread Brake Units',
      'Suspension': 'Helical steel springs in primary and secondary stages'
    },
    description: 'The iconic blue ICF Sleeper Coach has transported generations of passengers across India. Known for its open windows, refreshing breezes, and community travel spirit, it is a historical milestone in passenger transport.',
    images: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    tags: ['ICF', 'Sleeper', 'Classic', 'Non-AC', 'Broad Gauge'],
    featured: false,
    createdAt: '2024-01-15T13:00:00.000Z',
    updatedAt: '2024-01-15T13:00:00.000Z'
  }
];

export const INITIAL_WAGONS: GoodsWagon[] = [
  {
    id: 'wagon-boxnhl',
    name: 'Bogie Open High-Axle Box Wagon (BOXNHL)',
    wagonCode: 'BOXNHL',
    category: 'Box Wagon',
    carryingCapacityTons: 71.0,
    tareWeightTons: 20.6,
    grossWeightTons: 91.6,
    lengthMeters: 10.96,
    maxSpeedKmh: 100,
    mainUsage: 'Transportation of coal, iron ore, limestone, steel billets, and bulk minerals',
    suitableCargo: ['Thermal Coal', 'Iron Ore Fines / Pellets', 'Limestone', 'Bauxite', 'Gypsum', 'Aggregate Rocks'],
    dischargeType: 'Rotary Car Tippler & Manual Side Door Unloading',
    bogieType: 'CASNUB 22HS / 22NLC High-Speed Cast Steel Bogie',
    couplerType: 'High-Tensile Centre Buffer Coupler (CBC) with draft gear',
    brakeSystem: 'Twin Pipe Graduated Release Air Brake System (BMBS Bogie Mounted)',
    technicalSpecs: {
      'Axle Load': '22.9 Tonnes (permissible up to 25 Tonnes on dedicated freight corridors)',
      'Pay to Tare Ratio': '3.45 (Highest in broad gauge open wagons)',
      'Body Material': 'Micro-alloyed High Tensile Austenitic Stainless Steel (IRS M-44)',
      'Volumetric Capacity': '61.05 Cubic Meters'
    },
    features: [
      'Corrosion-resistant stainless steel body extending service lifespan to 30+ years',
      'Optimized lightweight design delivering 11 extra tonnes payload compared to older BOXN',
      'Equipped with Bogie Mounted Brake System (BMBS) for uniform brake force'
    ],
    description: 'The BOXNHL is the premier open freight wagon of Indian Railways. Built with high-strength stainless steel to handle the demanding coal and mineral corridors, it carries up to 71 tonnes of bulk cargo per wagon.',
    images: [
      'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80',
    tags: ['Freight', 'Open Wagon', 'Coal', 'Mining', 'Stainless Steel', 'High Axle Load'],
    featured: true,
    createdAt: '2024-01-10T08:00:00.000Z',
    updatedAt: '2024-01-10T08:00:00.000Z'
  },
  {
    id: 'wagon-btpn',
    name: 'Bogie Petrol Tank Wagon (BTPN)',
    wagonCode: 'BTPN',
    category: 'Tank Wagon',
    carryingCapacityTons: 54.28,
    tareWeightTons: 27.0,
    grossWeightTons: 81.28,
    lengthMeters: 12.42,
    maxSpeedKmh: 90,
    mainUsage: 'Transportation of petroleum products, diesel, kerosene, and aviation turbine fuel (ATF)',
    suitableCargo: ['Petrol (MS)', 'High Speed Diesel (HSD)', 'Aviation Turbine Fuel (ATF)', 'Superior Kerosene (SKO)', 'Furnace Oil'],
    dischargeType: 'Bottom discharge valve with top loading manhole and pressure vent',
    bogieType: 'CASNUB 22W / 22HS Cast Steel Bogie',
    couplerType: 'High-Tensile CBC Coupler',
    brakeSystem: 'Air Brake System with Load Sensing Device (LSD)',
    technicalSpecs: {
      'Tank Volume': '70.4 Cubic Meters',
      'Barrel Material': 'Boiler Quality High-Tensile Carbon Steel Plates (IS 2062)',
      'Safety Devices': 'Internal spring-loaded pressure relief valve + Vacuum relief valve',
      'Axle Load': '20.32 Tonnes per axle'
    },
    features: [
      'Hermetically sealed safety valves preventing explosive vapor release during transit',
      'Anti-slosh internal baffle plates maintaining liquid stability at high speeds',
      'Bottom rapid-discharge master valve manifold for fast terminal unloading'
    ],
    description: 'The BTPN is a specialized cylindrical petroleum tank wagon engineered to transport volatile fuels safely from refineries to regional oil terminals across thousands of kilometers.',
    images: [
      'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80',
    tags: ['Tanker', 'Petroleum', 'Liquid Bulk', 'Hazardous Cargo', 'Refinery'],
    featured: true,
    createdAt: '2024-01-11T09:00:00.000Z',
    updatedAt: '2024-01-11T09:00:00.000Z'
  },
  {
    id: 'wagon-blca',
    name: 'Bogie Low Container Flat Wagon (BLCA / BLCB)',
    wagonCode: 'BLCA / BLCB',
    category: 'Flat / Container Wagon',
    carryingCapacityTons: 61.0,
    tareWeightTons: 19.1,
    grossWeightTons: 80.1,
    lengthMeters: 13.62,
    maxSpeedKmh: 100,
    mainUsage: 'Intermodal container transit carrying ISO standard 20-ft and 40-ft shipping containers',
    suitableCargo: ['20-ft ISO Maritime Containers (2 units)', '40-ft ISO High-Cube Container (1 unit)', 'Refrigerated Reefer Containers'],
    dischargeType: 'Overhead Gantry Crane / Reach Stacker lifting',
    bogieType: 'Low-height 840 mm wheel diameter LCCF 20(C) bogie',
    couplerType: 'Slackless Drawbar (between A & B units) + CBC at train ends',
    brakeSystem: 'Twin Pipe Graduated Air Brake with Automatic Load Sensing (LSD)',
    technicalSpecs: {
      'Deck Height from Rail': '1,009 mm (Allows double-stack container transit under OHE)',
      'Twist Locks': 'Retractable automatic spring-loaded twist locks for ISO corner castings',
      'Train Formation': 'Standard 5-car permanently coupled rakes (A-B-B-B-A)',
      'Wheel Diameter': '840 mm (new) / 780 mm (worn)'
    },
    features: [
      'Ultra-low floor deck enabling double-stack container transport on Dedicated Freight Corridors',
      'Automatic twist locks securing containers without manual lashing',
      'Formed into 45-wagon block trains carrying 90 to 180 TEUs per trip'
    ],
    description: 'The BLC wagon is the cornerstone of containerized rail intermodal shipping, connecting major seaports to inland container depots (ICDs) and logistics hubs.',
    images: [
      'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80',
    tags: ['Container', 'Intermodal', 'Flat Wagon', 'Double Stack', 'CONCOR', 'DFC'],
    featured: true,
    createdAt: '2024-01-12T10:00:00.000Z',
    updatedAt: '2024-01-12T10:00:00.000Z'
  },
  {
    id: 'wagon-bobrn',
    name: 'Bogie Open Rapid Bottom Discharge Hopper (BOBRN)',
    wagonCode: 'BOBRN / BOBRNEL',
    category: 'Open / Hopper Wagon',
    carryingCapacityTons: 64.5,
    tareWeightTons: 25.6,
    grossWeightTons: 90.1,
    lengthMeters: 11.6,
    maxSpeedKmh: 100,
    mainUsage: 'Merry-Go-Round (MGR) coal supply directly from coal mines to thermal power plants',
    suitableCargo: ['Crushed Thermal Coal', 'Lignite', 'Iron Ore Pellets'],
    dischargeType: 'Pneumatically / Mechanically automated bottom hopper doors (Discharges in 15 seconds without stopping train)',
    bogieType: 'CASNUB 22HS Bogie',
    couplerType: 'High-Capacity CBC',
    brakeSystem: 'Twin Pipe Air Brake with pneumatic door actuator circuits',
    technicalSpecs: {
      'Discharge Mechanism': '6 bottom hopper doors operated by trackside trigger / pneumatic cylinders',
      'Discharge Speed': 'Complete rake of 58 wagons empties in under 20 minutes while moving at 5 km/h',
      'Body Design': 'V-shaped self-clearing hopper slopes (45-degree angle)'
    },
    features: [
      'Rapid non-stop bottom unloading for seamless thermal power station coal feeding',
      'V-shaped hopper interior preventing coal hang-ups and bridging',
      'Heavy-duty abrasion-resistant steel hopper lining'
    ],
    description: 'The BOBRN hopper wagon is engineered for "Merry-Go-Round" closed-loop rail operations feeding coal directly into power plant under-track hoppers at high speeds without uncoupling.',
    images: [
      'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80'
    ],
    coverImage: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80',
    tags: ['Hopper', 'Coal', 'Power Plant', 'Rapid Discharge', 'MGR', 'Freight'],
    featured: false,
    createdAt: '2024-01-13T11:00:00.000Z',
    updatedAt: '2024-01-13T11:00:00.000Z'
  }
];

export const INITIAL_TRAIN_TYPES: TrainType[] = [
  {
    id: 'train-vande-bharat',
    name: 'Vande Bharat Express',
    code: 'VB-EXP',
    category: 'Semi-High Speed Trainset',
    shortDescription: 'India’s state-of-the-art semi-high-speed self-propelled EMU train connecting key metropolitan hubs in comfort and record time.',
    fullDescription: 'The Vande Bharat Express (formerly Train 18) is a landmark achievement in modern passenger rail. Operating at speeds up to 160 km/h in commercial service, it features distributed traction without a separate locomotive, aerodynamic nose cones, 360-degree rotating seats in Executive Class, onboard Wi-Fi infotainment, vacuum bio-toilets, and full regenerative braking.',
    speedRangeKmh: '130 - 160 km/h (Capable up to 180 km/h)',
    typicalComposition: '8 to 16 Cars (All AC Chair Car or 16-car Sleeper variant with underfloor traction motors)',
    priorityLevel: 'Ultra High',
    keyFeatures: [
      'Self-propelled EMU trainset (No locomotive required)',
      '0 to 100 km/h acceleration in just 52 seconds',
      'Airtight sealed coach gangways for silent, clean corridors',
      'Automatic sliding doors with retractable footboard',
      'Integrated KAVACH collision avoidance system'
    ],
    famousServices: [
      'New Delhi - Varanasi Vande Bharat Express',
      'Mumbai Central - Gandhinagar Capital Vande Bharat',
      'New Delhi - Shri Mata Vaishno Devi Katra Vande Bharat',
      'Chennai Central - Coimbatore Vande Bharat Express',
      'Howrah - Puri Vande Bharat Express'
    ],
    iconName: 'Zap',
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=1200&q=80'
    ],
    createdAt: '2024-01-10T08:00:00.000Z',
    updatedAt: '2024-01-10T08:00:00.000Z'
  },
  {
    id: 'train-rajdhani',
    name: 'Rajdhani Express',
    code: 'RAJ-EXP',
    category: 'Premium Overnight Express',
    shortDescription: 'The prestigious overnight luxury express connecting national capital New Delhi to state capitals with top track priority and full catering.',
    fullDescription: 'Introduced in 1969, the Rajdhani Express is the gold standard of overnight premium rail travel. Hauled by powerful WAP-7 or twin WAP-5 locomotives, Rajdhanis run fully air-conditioned (1AC, 2AC, 3AC) rakes with complimentary meals served throughout the journey and minimum intermediate stops.',
    speedRangeKmh: '120 - 140 km/h (Up to 160 km/h on upgraded tracks)',
    typicalComposition: '20 to 24 LHB Coaches (1x First AC, 5x 2-Tier AC, 12x 3-Tier AC, 1x Pantry Car, 2x EOG/Power Cars)',
    priorityLevel: 'Ultra High',
    keyFeatures: [
      'All air-conditioned LHB rake with top signaling and track priority',
      'Multi-course gourmet meals and morning tea included in ticket',
      'End-to-end journey times unmatched by standard mail/express trains',
      'High-speed WAP-7 electric locomotive hauling with Head-On Generation (HOG)'
    ],
    famousServices: [
      'Mumbai Rajdhani Express (12951 / 12952)',
      'Howrah Rajdhani Express (12301 / 12302)',
      'Bengaluru Rajdhani Express (22691 / 22692)',
      'August Kranti Rajdhani Express',
      'Dibrugarh Rajdhani Express'
    ],
    iconName: 'Crown',
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
    ],
    createdAt: '2024-01-11T09:00:00.000Z',
    updatedAt: '2024-01-11T09:00:00.000Z'
  },
  {
    id: 'train-shatabdi',
    name: 'Shatabdi Express',
    code: 'SHT-EXP',
    category: 'Premium Intercity Day Express',
    shortDescription: 'Superfast daytime intercity trains connecting major commercial centers with same-day return schedule and full meal service.',
    fullDescription: 'Named in commemoration of Jawaharlal Nehru’s birth centenary in 1988, Shatabdi Express trains are daytime short-to-medium distance intercity speedsters. Consisting entirely of AC Chair Car and Executive Chair Car coaches, they complete round trips on the same day with speed and punctuality.',
    speedRangeKmh: '110 - 150 km/h',
    typicalComposition: '14 to 18 LHB AC Chair Car and Executive Chair Car coaches with Generator Cars',
    priorityLevel: 'High',
    keyFeatures: [
      'Same day return schedule designed for business travelers',
      'Complimentary welcome drinks, snacks, tea, and meals',
      'Spacious legroom and large panoramic picture windows',
      'Rapid turnaround times at destination terminals'
    ],
    famousServices: [
      'New Delhi - Bhopal Habibganj Shatabdi Express (First Shatabdi)',
      'New Delhi - Amritsar Shatabdi Express',
      'Chennai Central - Mysuru Shatabdi Express',
      'Howrah - Ranchi Shatabdi Express'
    ],
    iconName: 'Sun',
    coverImage: 'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=1200&q=80'
    ],
    createdAt: '2024-01-12T10:00:00.000Z',
    updatedAt: '2024-01-12T10:00:00.000Z'
  },
  {
    id: 'train-duronto',
    name: 'Duronto Express',
    code: 'DUR-EXP',
    category: 'Non-Stop Point-to-Point Express',
    shortDescription: 'Long-distance express trains operating point-to-point between major metros with few or no commercial passenger halts.',
    fullDescription: 'Duronto ("Quick" in Bengali) trains were launched in 2009 to connect distant cities non-stop. Featuring distinctive colorful green-yellow livery or modern LHB vinyl, Durontos offer high operating speeds, affordable sleeper and AC coach mixes, and dedicated catering.',
    speedRangeKmh: '110 - 130 km/h',
    typicalComposition: '20 to 22 Coaches (Mix of 1AC, 2AC, 3AC, Sleeper Class, and Pantry Car)',
    priorityLevel: 'High',
    keyFeatures: [
      'Few or no commercial intermediate stops for maximum point-to-point transit speed',
      'Affordable fares with options across Sleeper and AC classes',
      'Distinctive vibrant wrap livery reflecting speed and energy',
      'High track priority behind Rajdhani and Vande Bharat'
    ],
    famousServices: [
      'Sealdah - New Delhi Duronto Express (12259 / 12260)',
      'Mumbai CSMT - Howrah Duronto Express',
      'Yesvantpur - Delhi Sarai Rohilla Duronto',
      'Secunderabad - Hazrat Nizamuddin Duronto'
    ],
    iconName: 'Wind',
    coverImage: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
    ],
    createdAt: '2024-01-13T11:00:00.000Z',
    updatedAt: '2024-01-13T11:00:00.000Z'
  },
  {
    id: 'train-suburban-emu',
    name: 'Suburban EMU / Local Trains',
    code: 'EMU-LOC',
    category: 'Suburban Mass Transit EMU',
    shortDescription: 'The lifeline of mega-cities (Mumbai, Kolkata, Chennai, Delhi) carrying tens of millions of daily urban commuters with high frequency.',
    fullDescription: 'Electric Multiple Unit (EMU) local trains form the busiest commuter rail networks on Earth. The Mumbai Suburban Railway alone transports over 7.5 million passengers daily across 3,000+ train services. Modern EMU rakes feature 3-phase AC traction, regenerative braking, stainless steel bodies, and increasingly air-conditioned coaches with automated doors.',
    speedRangeKmh: '80 - 105 km/h',
    typicalComposition: '12 to 15 Car EMU formations (Distributed traction with 4 to 5 Motor Coaches)',
    priorityLevel: 'Medium',
    keyFeatures: [
      'High-frequency urban service with trains every 3 to 4 minutes during rush hours',
      'Rapid acceleration and braking for close station spacing',
      'Wide open vestibules and multiple wide doors for rapid passenger boarding/alighting',
      'New AC EMU variants with automatic plug doors and vestibule interconnectivity'
    ],
    famousServices: [
      'Mumbai Western Line & Central Line Local',
      'Kolkata Suburban Railway (Sealdah & Howrah Divisions)',
      'Chennai Suburban Beach - Tambaram EMU',
      'Delhi Suburban Ring Railway'
    ],
    iconName: 'Users',
    coverImage: 'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&w=1200&q=80'
    ],
    createdAt: '2024-01-14T12:00:00.000Z',
    updatedAt: '2024-01-14T12:00:00.000Z'
  },
  {
    id: 'train-heavy-freight',
    name: 'Heavy Haul Freight & Long-Haul Python / Super Vasuki',
    code: 'FRT-VASUKI',
    category: 'Heavy Haul Freight',
    shortDescription: 'Massive multi-locomotive 3.5 km long freight formations hauling up to 27,000 tonnes of coal and goods across Dedicated Freight Corridors.',
    fullDescription: 'Indian Railways and Dedicated Freight Corridor Corporation (DFCCIL) operate record-breaking long-haul freight formations like "Super Vasuki" and "Python". Amalgamating 5 to 6 full freight rakes (nearly 300 BOXNHL wagons) with 6 to 7 electric locomotives connected via Distributed Power Wireless Control System (DPWCS), they deliver vital fuel to energy grids with unparalleled efficiency.',
    speedRangeKmh: '75 - 100 km/h on Dedicated Freight Corridors',
    typicalComposition: '295 BOXNHL/BOXN Wagons + 6x WAG-9 / WAG-12 Electric Locomotives (Length: 3.5 km, Weight: 27,000 tonnes)',
    priorityLevel: 'Standard',
    keyFeatures: [
      'World-record freight train length exceeding 3.5 kilometers',
      'Distributed Power Wireless Control (DPWCS) synchronizing multiple locomotives across the train',
      'Operates on high-axle load (25-tonne to 32.5-tonne) Dedicated Freight Corridors (DFC)',
      'Double-stack container capability with high-rise overhead catenary (7.5m height)'
    ],
    famousServices: [
      'Super Vasuki Coal Express (Korba to Rajnandgaon)',
      'Python Long Haul Freight Corridors (Western & Eastern DFC)',
      'Ro-Ro (Roll-on/Roll-off) Truck Freight Trains (Konkan Railway)'
    ],
    iconName: 'Box',
    coverImage: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80'
    ],
    createdAt: '2024-01-15T13:00:00.000Z',
    updatedAt: '2024-01-15T13:00:00.000Z'
  }
];
