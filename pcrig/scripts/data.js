/* ==========================================================================
   PCrig — Real Business Data, Reviews & Product Catalog (Original Assets)
   ========================================================================== */

window.PCRIG_DATA = {
  business: {
    name: 'PCrig',
    tagline: 'PC Gaming, Workstation & Assistenza a Desio',
    address: 'Via F. Villani 4, 20832 Desio (MB)',
    phoneDisplay: '353 461 2106',
    phoneHref: 'tel:+393534612106',
    whatsappNumber: '393534612106',
    email: 'info@pcrig.it',
    piva: '05631330965',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=PCrig+Via+Villani+4+Desio+MB',
    socials: {
      facebook: 'https://www.facebook.com/pcrig.it/',
      instagram: 'https://www.instagram.com/pcrig_it/',
      tiktok: 'https://www.tiktok.com/@pcrig.it'
    },
    reviewsSummary: {
      score: '5.0',
      label: 'ECCELLENTE',
      count: 74
    },
    hours: [
      { day: 'Lunedì', idx: 1, hours: '09:30 – 12:30 / 15:00 – 19:00' },
      { day: 'Martedì', idx: 2, hours: '09:30 – 12:30 / 15:00 – 19:00' },
      { day: 'Mercoledì', idx: 3, hours: '09:30 – 12:30 / 15:00 – 19:00' },
      { day: 'Giovedì', idx: 4, hours: '09:30 – 12:30 / 15:00 – 19:00' },
      { day: 'Venerdì', idx: 5, hours: '09:30 – 12:30 / 15:00 – 19:00' },
      { day: 'Sabato', idx: 6, hours: 'Su appuntamento / Verifica su Maps' },
      { day: 'Domenica', idx: 0, hours: 'Chiuso' }
    ]
  },

  heroSlides: [
    {
      id: 'gaming',
      label: 'PC Gaming',
      title: 'PC Gaming RTX Serie 50',
      subtitle: 'Assemblati e stress-testati a Desio',
      image: 'assets/original/hero-gaming.jpg',
      link: 'shop.html?cat=gaming'
    },
    {
      id: 'liquid',
      label: 'PC Liquid',
      title: 'Raffreddamento a Liquido AIO',
      subtitle: 'Temperature basse e silenziosità estrema',
      image: 'assets/original/hero-liquid.jpg',
      link: 'shop.html?cat=liquid'
    },
    {
      id: 'workstation',
      label: 'Workstation',
      title: 'Workstation 3D, Video & AI',
      subtitle: 'Threadripper Pro e Intel Core Ultra 9',
      image: 'assets/original/hero-workstation.jpg',
      link: 'shop.html?cat=workstation'
    }
  ],

  reviews: [
    {
      author: 'Massimiliano Caporale',
      date: '1 mese fa',
      rating: 5,
      avatar: 'assets/avatars/massimiliano.jpg',
      text: 'Personale cordiale e disponibile fin dal primo contatto, riparazione tempestiva e fatta con grande accuratezza. Ho apprezzato molto la trasparenza: mi hanno spiegato chiaramente il problema e i costi prima di intervenire, senza sorprese.'
    },
    {
      author: 'Alberto Gentile',
      date: '1 mese fa',
      rating: 5,
      avatar: 'assets/avatars/alberto.jpg',
      text: "Si vede che Dario svolge il suo lavoro per passione. È stato il mio primo PC di gaming e Dario mi ha assemblato il PC mirato ai giochi che uso. Spiega tutto, cosa inserisce e perché... pienamente soddisfatto. Davvero TOP!"
    },
    {
      author: 'Luca Vergani',
      date: '1 mese fa',
      rating: 5,
      avatar: 'assets/avatars/luca-v.jpg',
      text: 'Personale disponibile, esperto e competente. Prezzi onesti e componenti ottimi. Cercavo un PC per League of Legends e finalmente, col nuovo PC, basta lag! Consigliatissimo!'
    },
    {
      author: 'Lello B',
      date: '1 mese fa',
      rating: 5,
      avatar: 'assets/avatars/lello.jpg',
      text: "Sono andato per una pulizia del mio PC fisso e l'installazione di un nuovo SSD. Prezzi onestissimi, servizio eccellente. Il gestore è super disponibile e professionale."
    },
    {
      author: 'Luca',
      date: '2 mesi fa',
      rating: 5,
      avatar: 'assets/avatars/luca.jpg',
      text: 'Servizio eccellente! Dopo aver individuato sul loro sito il PC gaming ideale per mio figlio, ho riscontrato una gentilezza e una professionalità uniche. Cifre davvero oneste e corrette.'
    },
    {
      author: 'IlGamer Virile',
      date: '1 mese fa',
      rating: 5,
      avatar: 'assets/avatars/gamer.jpg',
      text: "Sono dei grandi, hanno risolto subito il problema con il mio PC, super gentili e disponibili. Lo consiglio a tutti!"
    }
  ],

  categories: [
    { id: 'all', label: 'Tutti (21)' },
    { id: 'gaming', label: 'PC Gaming' },
    { id: 'liquid', label: 'PC Liquid' },
    { id: 'msi', label: 'Powered by MSI' },
    { id: 'workstation', label: 'Workstation' },
    { id: 'notebook', label: 'Notebook' },
    { id: 'office', label: 'PC Office' },
    { id: 'multimedia', label: 'Multimedia' }
  ],

  products: [
    {
      id: 'pc-gaming-prince',
      name: 'PC Gaming Prince',
      category: 'gaming',
      categoryLabel: 'PC Gaming',
      price: 1690,
      oldPrice: 1760,
      badge: 'Best Value',
      featured: true,
      image: 'assets/original/deepcool-cg530.jpg',
      shortSpecs: ['Ryzen 5 9600X', 'RTX 5060 8GB', '16GB DDR5', '1TB NVMe'],
      specs: {
        Processore: 'AMD Ryzen 5 9600X AM5 (fino a 5.4GHz)',
        Dissipatore: 'MSI MAG CoreLiquid 240mm AIO',
        'Scheda Madre': 'MSI B650',
        RAM: '16GB DDR5-6000 Corsair Vengeance',
        'Scheda Video': 'MSI GeForce RTX 5060 8GB',
        Archiviazione: 'Lexar 1TB M.2 NVMe',
        Alimentatore: '650W Certificato',
        Case: 'DeepCool CG530 4F',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'pc-gaming-queen',
      name: 'PC Gaming Queen',
      category: 'gaming',
      categoryLabel: 'PC Gaming',
      price: 1720,
      oldPrice: 1830,
      badge: '-6%',
      featured: false,
      image: 'assets/original/sharkoon-ak6.jpg',
      shortSpecs: ['Core Ultra 5 225', 'RTX 5060 Ti 8GB', '16GB DDR5', '1TB NM790'],
      specs: {
        Processore: 'Intel Core Ultra 5 225',
        Dissipatore: 'MSI MAG CoreLiquid 360mm AIO',
        'Scheda Madre': 'ASUS PRIME Z890-P',
        RAM: '16GB DDR5-6000 Corsair Vengeance',
        'Scheda Video': 'Asus GeForce RTX 5060 Ti 8GB',
        Archiviazione: 'Lexar NM790 1TB M.2 NVMe',
        Alimentatore: 'MSI MAG A650 650W',
        Case: 'Sharkoon AK6 RGB Black',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'pc-gaming-king',
      name: 'PC Gaming King',
      category: 'gaming',
      categoryLabel: 'PC Gaming',
      price: 1920,
      oldPrice: 2080,
      badge: '-8%',
      featured: false,
      image: 'assets/original/sharkoon-tg4m.jpg',
      shortSpecs: ['Core Ultra 7 265', 'RTX 5060 Ti 8GB', '16GB DDR5', '2TB NM790'],
      specs: {
        Processore: 'Intel Core Ultra 7 265',
        Dissipatore: 'MSI MAG CoreLiquid 240mm AIO',
        'Scheda Madre': 'ASUS PRIME Z890-P',
        RAM: '16GB DDR5-6000 Corsair Vengeance',
        'Scheda Video': 'Asus GeForce RTX 5060 Ti 8GB',
        Archiviazione: 'Lexar NM790 2TB M.2 NVMe',
        Alimentatore: 'MSI MAG A650 650W',
        Case: 'Sharkoon TG4M RGB',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'pc-gaming-prince-plus',
      name: 'PC Gaming Prince Plus',
      category: 'gaming',
      categoryLabel: 'PC Gaming',
      price: 2190,
      oldPrice: 2320,
      badge: 'Più Venduto',
      featured: true,
      image: 'assets/original/deepcool-cg530.jpg',
      shortSpecs: ['Ryzen 5 9600X', 'RTX 5060 Ti 8GB', '32GB DDR5', '360mm AIO'],
      specs: {
        Processore: 'AMD Ryzen 5 9600X AM5 (5.4GHz)',
        Dissipatore: 'DeepCool 360mm AIO',
        'Scheda Madre': 'MSI B650',
        RAM: '32GB DDR5-6000 Viper',
        'Scheda Video': 'MSI GeForce RTX 5060 Ti 8GB',
        Archiviazione: '1TB Lexar NM790 M.2 NVMe',
        Alimentatore: '650W Certificato',
        Case: 'DeepCool CG530 4F',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'pc-liquid-boston',
      name: 'PC Liquid Boston',
      category: 'liquid',
      categoryLabel: 'PC Liquid',
      price: 2250,
      oldPrice: 2338,
      badge: 'X3D Gaming',
      featured: true,
      image: 'assets/original/deepcool-cg530.jpg',
      shortSpecs: ['Ryzen 7 7800X3D', 'RTX 5070 12GB', '850W Gold', '360mm ARGB'],
      specs: {
        Processore: 'AMD Ryzen 7 7800X3D AM5',
        Dissipatore: '360mm ARGB Liquid Cooler',
        'Scheda Madre': 'MSI MAG B650',
        RAM: '16GB DDR5-6000',
        'Scheda Video': 'GeForce RTX 5070 12GB PRIME',
        Archiviazione: 'Lexar NM790 1TB NVMe',
        Alimentatore: '850W 80+ Gold',
        Case: 'DeepCool CG530 4F',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'pc-liquid-new-york',
      name: 'PC Liquid New York',
      category: 'liquid',
      categoryLabel: 'PC Liquid',
      price: 3897,
      oldPrice: 4030,
      badge: '4K Ultra',
      featured: false,
      image: 'assets/original/sharkoon-rev300.jpg',
      shortSpecs: ['Core Ultra 9 285', 'RTX 5080 16GB', '32GB DDR5', '2TB NVMe'],
      specs: {
        Processore: 'Intel Core Ultra 9 285',
        Dissipatore: 'MSI MAG CoreLiquid E360',
        'Scheda Madre': 'ASUS TUF Gaming Z890-PLUS WiFi',
        RAM: '32GB DDR5-6000 G.Skill Trident Z5',
        'Scheda Video': 'Asus GeForce RTX 5080 16GB TUF Gaming',
        Archiviazione: 'Lexar NM790 2TB NVMe',
        Alimentatore: '1000W 80+ Gold',
        Case: 'Sharkoon REV300 Tower Black',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'pc-liquid-las-vegas',
      name: 'PC Liquid Las Vegas',
      category: 'liquid',
      categoryLabel: 'PC Liquid',
      price: 3980,
      oldPrice: 4140,
      badge: 'Top Flagship',
      featured: false,
      image: 'assets/original/phanteks-evolv-x2.jpg',
      shortSpecs: ['Ryzen 7 9800X3D', 'RTX 5080 16GB', '32GB DDR5-6400', '4TB NVMe'],
      specs: {
        Processore: 'AMD Ryzen 7 9800X3D AM5',
        Dissipatore: 'Phanteks Glacier One 360M25 Gen2',
        'Scheda Madre': 'ASUS TUF X870-PLUS Gaming WiFi',
        RAM: '32GB DDR5-6400 G.Skill Trident Z5 RGB',
        'Scheda Video': 'Asus GeForce RTX 5080 16GB',
        Archiviazione: 'Lexar NM790 4TB NVMe',
        Alimentatore: 'Thermaltake Toughpower GF3 1200W',
        Case: 'Phanteks Evolv X2',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'msi-jinbe',
      name: 'PC Gaming Jinbe — MSI',
      category: 'msi',
      categoryLabel: 'Powered by MSI',
      price: 2490,
      oldPrice: 2610,
      badge: 'Powered by MSI',
      featured: false,
      image: 'assets/original/msi/msi-jinbe.jpg',
      shortSpecs: ['Ryzen 9 7900X', 'RTX 5070 12GB', '32GB DDR5', 'MSI B850 WiFi'],
      specs: {
        Processore: 'AMD Ryzen 9 7900X 12 core',
        Dissipatore: 'MSI MAG CoreLiquid A13 360',
        'Scheda Madre': 'MSI B850 GAMING PLUS WIFI',
        RAM: '32GB DDR5 6000MHz Lexar',
        'Scheda Video': 'MSI GeForce RTX 5070 12GB VENTUS 3X OC',
        Archiviazione: 'MSI SSD 1TB M.2 Gen4 Spatium',
        Alimentatore: '850W 80+ Gold Sharkoon',
        Case: 'MSI MAG Pano 110R PZ ARGB',
        'Sistema Operativo': 'Windows 11 Pro 64 bit'
      }
    },
    {
      id: 'msi-luffy',
      name: 'PC Gaming Luffy — MSI',
      category: 'msi',
      categoryLabel: 'Powered by MSI',
      price: 2299,
      oldPrice: 2480,
      badge: 'Powered by MSI',
      featured: true,
      image: 'assets/original/msi-luffy.jpg',
      shortSpecs: ['Core i7-14700K', 'RTX 5070 Trio OC', '32GB DDR5', 'MSI B760 WiFi'],
      specs: {
        Processore: 'Intel Core i7-14700K (20-core)',
        Dissipatore: 'MSI MAG CoreLiquid A13 360',
        'Scheda Madre': 'MSI MAG B760 Tomahawk WiFi',
        RAM: '32GB DDR5-6000 Lexar',
        'Scheda Video': 'MSI GeForce RTX 5070 12GB Gaming Trio OC',
        Archiviazione: '1TB Lexar M.2 NVMe',
        Alimentatore: 'MSI MAG 650W 80+ Gold',
        Case: 'MSI MAG Forge 320R Airflow',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'msi-zoro',
      name: 'PC Gaming Zoro — MSI',
      category: 'msi',
      categoryLabel: 'Powered by MSI',
      price: 1799,
      oldPrice: 1930,
      badge: 'Powered by MSI',
      featured: false,
      image: 'assets/original/msi/msi-zoro.jpg',
      shortSpecs: ['Ryzen 5 7600X', 'RTX 5060 Ti', '32GB DDR5', 'MSI B850 WiFi'],
      specs: {
        Processore: 'AMD Ryzen 5 7600X',
        Dissipatore: 'MSI MAG CoreLiquid A13 360',
        'Scheda Madre': 'MSI B850 GAMING PLUS WIFI',
        RAM: '32GB DDR5 6000MHz Lexar',
        'Scheda Video': 'MSI GeForce RTX 5060 Ti VENTUS 2X',
        Archiviazione: 'MSI SSD 1TB M.2 Gen4 Spatium M482',
        Alimentatore: 'MSI MAG 650W 80+ Gold',
        Case: 'MSI MAG FORGE 320R AIRFLOW',
        'Sistema Operativo': 'Windows 11 Pro 64 bit'
      }
    },
    {
      id: 'msi-usopp',
      name: 'PC Gaming Usopp — MSI',
      category: 'msi',
      categoryLabel: 'Powered by MSI',
      price: 1799,
      oldPrice: 1980,
      badge: 'Powered by MSI',
      featured: false,
      image: 'assets/original/msi/msi-usopp.jpg',
      shortSpecs: ['Core i5-14400F', 'RTX 5060 Ti 8GB', '32GB DDR5', 'MSI B760M WiFi'],
      specs: {
        Processore: 'Intel Core i5-14400F',
        Dissipatore: 'MSI MAG CoreLiquid 240R V2',
        'Scheda Madre': 'MSI MB B760M GAMING WIFI',
        RAM: '32GB DDR5 Lexar',
        'Scheda Video': 'MSI GeForce RTX 5060 Ti Ventus 2X Plus 8GB',
        Archiviazione: 'SSD 1TB M.2 NVMe Lexar',
        Alimentatore: '650W 80+ Gold Sharkoon',
        Case: 'MSI MAG Forge 100R ARGB',
        'Sistema Operativo': 'Windows 11 Pro 64 bit'
      }
    },
    {
      id: 'msi-sanji',
      name: 'PC Gaming Sanji — MSI',
      category: 'msi',
      categoryLabel: 'Powered by MSI',
      price: 2299,
      oldPrice: 2430,
      badge: 'Powered by MSI',
      featured: false,
      image: 'assets/original/msi/msi-sanji.jpg',
      shortSpecs: ['Core i9-14900K', 'RTX 5070 12GB', '32GB DDR5', '750W PCIe5'],
      specs: {
        Processore: 'Intel Core i9-14900K 24 core',
        Dissipatore: 'MSI MAG CoreLiquid A13 360',
        'Scheda Madre': 'MSI B760M GAMING PLUS WIFI',
        RAM: '32GB DDR5 6000MHz Lexar',
        'Scheda Video': 'MSI GeForce RTX 5070 12GB VENTUS 3X',
        Archiviazione: 'MSI SSD 1TB M.2 Gen4 Spatium M482',
        Alimentatore: 'MSI MAG A750GL PCIE5',
        Case: 'MSI MPG VELOX 100R',
        'Sistema Operativo': 'Windows 11 Pro 64 bit'
      }
    },
    {
      id: 'msi-nami',
      name: 'PC Gaming Nami — MSI',
      category: 'msi',
      categoryLabel: 'Powered by MSI',
      price: 3250,
      oldPrice: 3420,
      badge: 'Powered by MSI',
      featured: false,
      image: 'assets/original/msi-nami.png',
      shortSpecs: ['Ryzen 7 9800X3D', 'RTX 5070 Ti 16GB', '32GB DDR5', 'MSI X870E'],
      specs: {
        Processore: 'AMD Ryzen 7 9800X3D',
        Dissipatore: 'MSI Liquid A13 360',
        'Scheda Madre': 'MSI X870E Gaming Plus WiFi',
        RAM: '32GB DDR5',
        'Scheda Video': 'MSI Nvidia GeForce RTX 5070 Ti 16GB GDDR7',
        Archiviazione: 'MSI M450 1TB M.2 NVMe Gen4',
        Alimentatore: 'MSI 850W Gold+ Modular ATX 3.1',
        Case: 'MSI Pano 110R PZ Black',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'workstation-pro',
      name: 'Workstation Pro',
      category: 'workstation',
      categoryLabel: 'Workstation',
      price: 3589,
      oldPrice: 3790,
      badge: '3D & Video',
      featured: false,
      image: 'assets/original/workstation-pro.jpg',
      shortSpecs: ['Core Ultra 9 285K', 'RTX 5080 16GB', '64GB DDR5', '2TB SSD'],
      specs: {
        Processore: 'Intel Core Ultra 9 285K (24-core)',
        Dissipatore: 'Antec Liquid AIO 360',
        'Scheda Madre': 'Intel Z890',
        RAM: '64GB (2x32GB) DDR5',
        'Scheda Video': 'Nvidia GeForce RTX 5080 16GB',
        Archiviazione: '2TB Lexar SSD NVMe',
        Alimentatore: '1000W 80+ Gold Modulare',
        Case: 'ATX Silent Case',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'workstation-ultra',
      name: 'Workstation Ultra',
      category: 'workstation',
      categoryLabel: 'Workstation',
      price: 4949,
      oldPrice: null,
      badge: 'Threadripper Pro',
      featured: false,
      image: 'assets/original/sharkoon-rev300.jpg',
      shortSpecs: ['Threadripper 5955WX', 'RTX A4000 16GB', '128GB RAM', '1TB + 2TB'],
      specs: {
        Processore: 'AMD Ryzen Threadripper Pro 5955WX (16C/32T)',
        Dissipatore: 'Liquid AIO Professionale',
        'Scheda Madre': 'AMD TRX40',
        RAM: '128GB (4x32GB) DDR4-3200',
        'Scheda Video': 'Nvidia RTX A4000 16GB Workstation',
        Archiviazione: '1TB Samsung 980 Pro M.2 + 2TB WD HDD',
        Alimentatore: '1000W 80+ Gold Modulare',
        Case: 'ATX Silent Case',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'asus-rog-zephyrus-g16',
      name: 'ASUS ROG Zephyrus G16',
      category: 'notebook',
      categoryLabel: 'Notebook Gaming',
      price: 2099,
      oldPrice: 2399,
      badge: '-13%',
      featured: false,
      image: 'assets/original/rog-zephyrus-g16.jpg',
      shortSpecs: ['Core i7-13620H', 'RTX 4070', '16" WQXGA', 'Win 11 Home'],
      specs: {
        Processore: 'Intel Core i7-13620H',
        Display: '16" WQXGA (2560x1600)',
        'Scheda Video': 'NVIDIA GeForce RTX 4070',
        'Sistema Operativo': 'Windows 11 Home'
      }
    },
    {
      id: 'asus-rog-scar-18',
      name: 'ASUS ROG Strix SCAR 18',
      category: 'notebook',
      categoryLabel: 'Notebook Gaming',
      price: 2699,
      oldPrice: 2799,
      badge: 'RTX 4080',
      featured: false,
      image: 'assets/original/rog-scar-18.jpg',
      shortSpecs: ['Core i9-14900HX', 'RTX 4080 12GB', '16GB DDR5', '1TB SSD'],
      specs: {
        Processore: 'Intel Core i9-14900HX',
        Display: '2560x1600 High-Refresh',
        'Scheda Video': 'NVIDIA GeForce RTX 4080 12GB GDDR6',
        RAM: '16GB DDR5-5600',
        Archiviazione: '1TB SSD NVMe',
        'Sistema Operativo': 'Windows 11 Home'
      }
    },
    {
      id: 'pc-office-2',
      name: 'PC Office 2',
      category: 'office',
      categoryLabel: 'PC Office',
      price: 499,
      oldPrice: null,
      badge: 'Smart Office',
      featured: false,
      image: 'assets/original/office-case.jpg',
      shortSpecs: ['Ryzen 3 4100', '16GB DDR4', '500GB NVMe', 'Win 11 Pro'],
      specs: {
        Processore: 'AMD Ryzen 3 4100 AM4',
        'Scheda Madre': 'B450M',
        RAM: '16GB (2x8GB) DDR4-3200',
        Archiviazione: '500GB M.2 NVMe',
        Alimentatore: '500W',
        Case: 'Itek Winko',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'pc-office-1',
      name: 'PC Office 1',
      category: 'office',
      categoryLabel: 'PC Office',
      price: 590,
      oldPrice: null,
      badge: 'Ufficio Pro',
      featured: false,
      image: 'assets/original/office-case.jpg',
      shortSpecs: ['Core i3-14100', '16GB DDR4', '1TB NVMe', 'Win 11 Pro'],
      specs: {
        Processore: 'Intel Core i3-14100 (4.70GHz)',
        'Scheda Madre': 'H610M',
        RAM: '16GB (2x8GB) DDR4',
        Archiviazione: '1TB M.2 NVMe',
        Alimentatore: '500W',
        Case: 'Itek Winko',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'pc-multimedia-silver',
      name: 'PC Multimedia Silver',
      category: 'multimedia',
      categoryLabel: 'PC Multimedia',
      price: 689,
      oldPrice: null,
      badge: 'Home & Media',
      featured: false,
      image: 'assets/original/antec-nx100.jpg',
      shortSpecs: ['Core i5-11400', '16GB DDR4', '250GB SSD + 1TB', '500W Bronze'],
      specs: {
        Processore: 'Intel Core i5-11400',
        'Scheda Madre': 'H510M',
        RAM: '16GB DDR4-3000',
        Grafica: 'Intel UHD 730',
        Archiviazione: '250GB M.2 SSD + 1TB SATA HDD',
        Alimentatore: '500W 80+ Bronze',
        Case: 'Antec NX100',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    },
    {
      id: 'pc-multimedia-platinum',
      name: 'PC Multimedia Platinum',
      category: 'multimedia',
      categoryLabel: 'PC Multimedia',
      price: 849,
      oldPrice: null,
      badge: 'i7 + DDR5',
      featured: false,
      image: 'assets/original/sharkoon-rgb-slider.jpg',
      shortSpecs: ['Core i7-14700F', '16GB DDR5', '1TB NVMe', '650W Gold'],
      specs: {
        Processore: 'Intel Core i7-14700F (5.40GHz)',
        'Scheda Madre': 'ASUS PRIME H610I-PLUS-CSM',
        RAM: '16GB DDR5-4800',
        Archiviazione: 'Kingston NV2 1TB M.2 SSD',
        Alimentatore: 'Seasonic G12 650W 80+ Gold',
        Case: 'Sharkoon RGB Slider',
        'Sistema Operativo': 'Windows 11 Pro'
      }
    }
  ]
};
