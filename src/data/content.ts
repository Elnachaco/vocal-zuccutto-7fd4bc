export type Lang = 'es' | 'en' | 'fr'

export const languages: { code: Lang; label: string }[] = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
]

export const content = {
  es: {
    nav: {
      home: 'Inicio',
      repairs: 'Reparaciones',
      digi: 'Telefonía DIGI',
      products: 'Productos',
      about: 'Sobre nosotros',
      reviews: 'Opiniones',
      contact: 'Contacto',
      cta: 'Pide presupuesto',
    },
    header: {
      tagline: 'Tecnología, reparación y telefonía en El Campello',
    },
    hero: {
      title: 'Tu tecnología, en buenas manos.',
      subtitle:
        'Reparación de móviles, tablets y ordenadores, accesorios y asesoramiento tecnológico en El Campello. Soluciones honestas, rápidas y a buen precio.',
      ctaPrimary: 'Reparar mi dispositivo',
      ctaSecondary: 'Hablar por WhatsApp',
      trust: 'Tu tienda de confianza en El Campello',
      benefits: [
        { title: 'Diagnóstico honesto', desc: 'Te contamos lo que tiene tu dispositivo, sin adornos.' },
        { title: 'Reparaciones rápidas', desc: 'Resolvemos la mayoría de averías en tienda.' },
        { title: 'ES · EN · FR', desc: 'Atención en español, inglés y francés.' },
      ],
    },
    services: {
      title: 'Todo lo que necesitas para tu tecnología',
      kicker: 'Servicios',
      cta: 'Cuéntanos qué le pasa a tu dispositivo',
      items: [
        {
          title: 'Reparación de móviles',
          text: 'Pantallas, baterías, daños por agua, conectores, software y mucho más. Te explicamos si merece la pena reparar antes de que decidas.',
        },
        {
          title: 'Ordenadores y portátiles',
          text: 'Problemas de pantalla, rendimiento, batería, limpieza, configuración, averías y puesta a punto.',
        },
        {
          title: 'Tablets y otros dispositivos',
          text: 'Revisión y reparación de tablets, pequeños dispositivos electrónicos y accesorios.',
        },
        {
          title: 'Telefonía e internet DIGI',
          text: 'Te ayudamos a contratar y gestionar opciones de telefonía e internet como distribuidor oficial DIGI.',
        },
        {
          title: 'Accesorios y tecnología',
          text: 'Fundas, protectores, cargadores, cables, auriculares, dispositivos y soluciones prácticas para tu día a día.',
        },
        {
          title: 'Asesoramiento personal',
          text: 'No vendemos por vender: escuchamos tu caso y te recomendamos la solución más conveniente.',
        },
      ],
    },
    honesty: {
      kicker: 'Reparaciones con honestidad',
      title: 'Reparar no siempre significa gastar más',
      text: 'En SmartShop revisamos tu dispositivo, te explicamos claramente qué ocurre y te asesoramos con sinceridad. Si una reparación no merece la pena, también te lo diremos.',
      points: [
        'Diagnóstico claro y sin rodeos.',
        'Soluciones adaptadas a cada caso.',
        'Precios razonables y trato cercano.',
      ],
      highlight: 'Tu tranquilidad también forma parte de la reparación.',
      cta: 'Solicitar presupuesto',
    },
    digi: {
      kicker: 'Distribuidor oficial DIGI',
      title: 'Tu punto DIGI en El Campello',
      text: 'Te atendemos personalmente para ayudarte con telefonía, tarjetas SIM, fibra e internet. Sin complicaciones y con la cercanía de una tienda local.',
      notice:
        'SmartShop es distribuidor oficial DIGI. Algunas gestiones de contratos realizados por internet o teléfono pueden requerir atención directa del canal donde se contrataron.',
      ctaPrimary: 'Consultar tarifas DIGI',
      ctaSecondary: 'Visítanos en tienda',
      ratesNote: 'Tarifas y condiciones actualizadas disponibles en tienda.',
    },
    products: {
      kicker: 'Productos y accesorios',
      title: 'Tecnología para tu día a día',
      cta: 'Descubre lo que tenemos',
      categories: [
        'Smartphones y móviles',
        'Fundas y protectores',
        'Cargadores y cables',
        'Auriculares y audio',
        'Informática y periféricos',
        'Gadgets y productos retro',
      ],
      specialTitle: 'También encontrarás tecnología con personalidad',
      specialText: 'Descubre accesorios, gadgets y productos especiales seleccionados en tienda.',
    },
    why: {
      kicker: 'Por qué SmartShop',
      title: 'La confianza no se improvisa',
      text: 'Muchos clientes llegan con un problema; se van con una solución y la tranquilidad de haber recibido un consejo sincero.',
      items: [
        'Atención cercana y personalizada',
        'Reparaciones de móviles, tablets y ordenadores',
        'Precios accesibles y recomendaciones honestas',
        'Atención a clientes internacionales',
      ],
    },
    reviews: {
      kicker: 'Opiniones',
      title: 'Clientes que vuelven y recomiendan',
      cta: '¿Ya nos conoces? Déjanos tu opinión en Google',
      items: [
        {
          text: 'Excelente atención y soluciones accesibles. Revisaron mi ordenador, encontraron un fallo menor y me explicaron cómo evitar que volviera a ocurrir.',
          author: 'Cliente de SmartShop',
        },
        {
          text: 'Son profesionales, rápidos y sinceros. Te aconsejan si realmente compensa reparar el dispositivo.',
          author: 'Cliente de SmartShop',
        },
        {
          text: 'Me arreglaron el móvil rápidamente y a muy buen precio. Trato excelente.',
          author: 'Cliente de SmartShop',
        },
        {
          text: 'Atención fantástica y muy cercana. Además, hablan inglés.',
          author: 'Cliente internacional',
        },
        {
          text: 'Siempre atentos, con una sonrisa y buscando la mejor solución.',
          author: 'Cliente de El Campello',
        },
      ],
    },
    about: {
      kicker: 'Sobre SmartShop',
      title: 'Tecnología con trato humano',
      text: 'SmartShop no es una tienda cualquiera. Somos un comercio local de El Campello donde la tecnología se entiende desde las personas: escuchamos, explicamos y buscamos la solución que más te conviene.',
      text2:
        'Desde una reparación urgente hasta elegir un accesorio, contratar una línea o configurar un dispositivo nuevo, estamos aquí para ayudarte.',
      team: 'Un equipo cercano, profesional y acostumbrado a resolver problemas reales.',
    },
    contact: {
      kicker: 'Contacto y visita',
      title: 'Ven a vernos en El Campello',
      text: '¿Tienes un móvil roto, un ordenador que falla o necesitas ayuda con telefonía? Acércate a SmartShop y cuéntanos tu caso.',
      address: 'Plaza García Lorca, 2 — El Campello, Alicante',
      phone: '+34 900 000 000',
      whatsapp: '+34 600 000 000',
      hours: 'Lunes a sábado, 10:00–20:00',
      email: 'hola@smartshop-elcampello.es',
      ctaDirections: 'Cómo llegar',
      ctaCall: 'Llamar ahora',
      ctaWhatsapp: 'Escribir por WhatsApp',
      formTitle: 'Cuéntanos tu caso',
      form: {
        name: 'Nombre',
        phone: 'Teléfono',
        device: 'Dispositivo',
        problem: 'Qué le pasa',
        message: 'Mensaje',
        submit: 'Enviar consulta',
        success: 'Gracias, hemos recibido tu mensaje. Te contactaremos muy pronto.',
      },
    },
    footer: {
      tagline: 'Tecnología, reparación y telefonía en El Campello.',
      nav: 'Navegación',
      follow: 'Síguenos',
      legal: 'Legal',
      privacy: 'Política de privacidad',
      cookies: 'Política de cookies',
      terms: 'Aviso legal',
      rights: 'SmartShop El Campello — Todos los derechos reservados.',
    },
    whatsappFloat: 'Escríbenos',
  },
  en: {
    nav: {
      home: 'Home',
      repairs: 'Repairs',
      digi: 'DIGI Mobile Plans',
      products: 'Products',
      about: 'About us',
      reviews: 'Reviews',
      contact: 'Contact',
      cta: 'Get a quote',
    },
    header: {
      tagline: 'Technology, repairs and mobile plans in El Campello',
    },
    hero: {
      title: 'Your tech, in good hands.',
      subtitle:
        'Repairs for phones, tablets and computers, accessories and tech advice in El Campello. Honest, fast solutions at a fair price.',
      ctaPrimary: 'Repair my device',
      ctaSecondary: 'Chat on WhatsApp',
      trust: 'Your trusted shop in El Campello',
      benefits: [
        { title: 'Honest diagnosis', desc: "We tell you what's really wrong, no dressing it up." },
        { title: 'Fast repairs', desc: 'Most faults are fixed on the spot, in store.' },
        { title: 'ES · EN · FR', desc: 'Service in Spanish, English and French.' },
      ],
    },
    services: {
      title: 'Everything your tech needs',
      kicker: 'Services',
      cta: 'Tell us what happened to your device',
      items: [
        {
          title: 'Phone repair',
          text: "Screens, batteries, water damage, connectors, software and more. We'll tell you if it's really worth repairing before you decide.",
        },
        {
          title: 'Computers and laptops',
          text: 'Screen issues, slow performance, battery problems, cleaning, setup, faults and full tune-ups.',
        },
        {
          title: 'Tablets and other devices',
          text: 'Checkup and repair for tablets, small electronics and accessories.',
        },
        {
          title: 'DIGI mobile & internet',
          text: 'We help you sign up and manage mobile and internet plans as an official DIGI dealer.',
        },
        {
          title: 'Accessories and tech',
          text: 'Cases, screen protectors, chargers, cables, headphones, gadgets and practical everyday solutions.',
        },
        {
          title: 'Personal advice',
          text: "We don't sell for the sake of selling: we listen to your situation and recommend the best fit.",
        },
      ],
    },
    honesty: {
      kicker: 'Honest repairs',
      title: "Repairing doesn't always mean spending more",
      text: "At SmartShop we check your device, explain clearly what's going on, and give you honest advice. If a repair isn't worth it, we'll tell you that too.",
      points: ['Clear diagnosis, no runaround.', 'Solutions tailored to each case.', 'Fair prices and a personal touch.'],
      highlight: 'Your peace of mind is part of the repair too.',
      cta: 'Request a quote',
    },
    digi: {
      kicker: 'Official DIGI dealer',
      title: 'Your DIGI point in El Campello',
      text: 'We give you personal support with mobile plans, SIM cards, fibre and internet. No hassle, with the closeness of a local shop.',
      notice:
        'SmartShop is an official DIGI dealer. Some contracts arranged online or by phone may need to be handled directly through the channel where they were signed up.',
      ctaPrimary: 'Check DIGI rates',
      ctaSecondary: 'Visit us in store',
      ratesNote: 'Up-to-date rates and conditions available in store.',
    },
    products: {
      kicker: 'Products and accessories',
      title: 'Tech for your everyday life',
      cta: 'See what we have',
      categories: [
        'Smartphones and mobiles',
        'Cases and screen protectors',
        'Chargers and cables',
        'Headphones and audio',
        'Computing and peripherals',
        'Gadgets and retro finds',
      ],
      specialTitle: "You'll also find tech with personality",
      specialText: 'Discover accessories, gadgets and special items handpicked in store.',
    },
    why: {
      kicker: 'Why SmartShop',
      title: "Trust isn't improvised",
      text: 'Many customers arrive with a problem; they leave with a solution and the peace of mind of honest advice.',
      items: [
        'Personal, close attention',
        'Repairs for phones, tablets and computers',
        'Fair prices and honest recommendations',
        'Support for international customers',
      ],
    },
    reviews: {
      kicker: 'Reviews',
      title: 'Customers who come back and recommend us',
      cta: 'Already know us? Leave us a review on Google',
      items: [
        {
          text: 'Excellent service and affordable solutions. They checked my computer, found a minor fault and explained how to avoid it happening again.',
          author: 'SmartShop customer',
        },
        {
          text: "They're professional, fast and honest. They tell you if repairing the device is really worth it.",
          author: 'SmartShop customer',
        },
        {
          text: 'They fixed my phone quickly and at a great price. Excellent service.',
          author: 'SmartShop customer',
        },
        {
          text: 'Fantastic, very warm service. They also speak English.',
          author: 'International customer',
        },
        {
          text: 'Always attentive, with a smile, looking for the best solution.',
          author: 'Customer from El Campello',
        },
      ],
    },
    about: {
      kicker: 'About SmartShop',
      title: 'Technology with a human touch',
      text: "SmartShop isn't just any shop. We're a local business in El Campello where technology starts with people: we listen, we explain, and we look for the solution that suits you best.",
      text2:
        'From an urgent repair to choosing an accessory, signing up for a line, or setting up a new device, we are here to help.',
      team: 'A close, professional team, used to solving real problems.',
    },
    contact: {
      kicker: 'Contact and visit',
      title: 'Come see us in El Campello',
      text: 'Broken phone, a computer acting up, or need help with your mobile plan? Come by SmartShop and tell us about it.',
      address: 'Plaza García Lorca, 2 — El Campello, Alicante',
      phone: '+34 900 000 000',
      whatsapp: '+34 600 000 000',
      hours: 'Monday to Saturday, 10:00 AM–8:00 PM',
      email: 'hola@smartshop-elcampello.es',
      ctaDirections: 'Get directions',
      ctaCall: 'Call now',
      ctaWhatsapp: 'Message on WhatsApp',
      formTitle: 'Tell us about your case',
      form: {
        name: 'Name',
        phone: 'Phone',
        device: 'Device',
        problem: "What's wrong",
        message: 'Message',
        submit: 'Send inquiry',
        success: "Thanks, we've received your message. We'll be in touch soon.",
      },
    },
    footer: {
      tagline: 'Technology, repairs and mobile plans in El Campello.',
      nav: 'Navigation',
      follow: 'Follow us',
      legal: 'Legal',
      privacy: 'Privacy policy',
      cookies: 'Cookie policy',
      terms: 'Legal notice',
      rights: 'SmartShop El Campello — All rights reserved.',
    },
    whatsappFloat: 'Message us',
  },
  fr: {
    nav: {
      home: 'Accueil',
      repairs: 'Réparations',
      digi: 'Forfaits DIGI',
      products: 'Produits',
      about: 'À propos',
      reviews: 'Avis',
      contact: 'Contact',
      cta: 'Demander un devis',
    },
    header: {
      tagline: 'Technologie, réparation et téléphonie à El Campello',
    },
    hero: {
      title: 'Votre technologie, entre de bonnes mains.',
      subtitle:
        'Réparation de téléphones, tablettes et ordinateurs, accessoires et conseils technologiques à El Campello. Des solutions honnêtes, rapides et au bon prix.',
      ctaPrimary: 'Réparer mon appareil',
      ctaSecondary: 'Contacter sur WhatsApp',
      trust: 'Votre boutique de confiance à El Campello',
      benefits: [
        { title: 'Diagnostic honnête', desc: 'On vous explique la panne, sans détour.' },
        { title: 'Réparations rapides', desc: 'La plupart des pannes sont réparées sur place.' },
        { title: 'ES · EN · FR', desc: 'Service en espagnol, anglais et français.' },
      ],
    },
    services: {
      title: 'Tout ce dont votre technologie a besoin',
      kicker: 'Services',
      cta: 'Dites-nous ce qui ne va pas avec votre appareil',
      items: [
        {
          title: 'Réparation de téléphones',
          text: "Écrans, batteries, dégâts des eaux, connecteurs, logiciels et bien plus. Nous vous disons si la réparation en vaut la peine avant que vous ne décidiez.",
        },
        {
          title: 'Ordinateurs et portables',
          text: "Problèmes d'écran, de performance, de batterie, nettoyage, configuration, pannes et remise en état.",
        },
        {
          title: 'Tablettes et autres appareils',
          text: 'Diagnostic et réparation de tablettes, petits appareils électroniques et accessoires.',
        },
        {
          title: 'Téléphonie et internet DIGI',
          text: "Nous vous aidons à souscrire et gérer vos options de téléphonie et internet en tant que distributeur officiel DIGI.",
        },
        {
          title: 'Accessoires et technologie',
          text: 'Coques, protections, chargeurs, câbles, écouteurs, appareils et solutions pratiques pour le quotidien.',
        },
        {
          title: 'Conseil personnalisé',
          text: 'Nous ne vendons pas pour vendre : nous écoutons votre situation et vous recommandons la solution la plus adaptée.',
        },
      ],
    },
    honesty: {
      kicker: 'Réparations honnêtes',
      title: 'Réparer ne signifie pas toujours dépenser plus',
      text: "Chez SmartShop, nous examinons votre appareil, vous expliquons clairement ce qui se passe et vous conseillons avec sincérité. Si une réparation n'en vaut pas la peine, nous vous le dirons aussi.",
      points: [
        'Diagnostic clair, sans détour.',
        'Des solutions adaptées à chaque cas.',
        'Des prix raisonnables et un accueil chaleureux.',
      ],
      highlight: 'Votre tranquillité fait aussi partie de la réparation.',
      cta: 'Demander un devis',
    },
    digi: {
      kicker: 'Distributeur officiel DIGI',
      title: 'Votre point DIGI à El Campello',
      text: "Nous vous accompagnons personnellement pour la téléphonie, les cartes SIM, la fibre et internet. Sans complications, avec la proximité d'une boutique locale.",
      notice:
        'SmartShop est distributeur officiel DIGI. Certaines démarches pour des contrats souscrits en ligne ou par téléphone peuvent nécessiter un contact direct avec le canal où ils ont été souscrits.',
      ctaPrimary: 'Consulter les tarifs DIGI',
      ctaSecondary: 'Venez nous voir en boutique',
      ratesNote: 'Tarifs et conditions à jour disponibles en boutique.',
    },
    products: {
      kicker: 'Produits et accessoires',
      title: 'De la technologie pour votre quotidien',
      cta: 'Découvrez notre sélection',
      categories: [
        'Smartphones et téléphones',
        'Coques et protections',
        'Chargeurs et câbles',
        'Écouteurs et audio',
        'Informatique et périphériques',
        'Gadgets et produits rétro',
      ],
      specialTitle: 'Vous trouverez aussi de la technologie avec du caractère',
      specialText: 'Découvrez accessoires, gadgets et produits spéciaux sélectionnés en boutique.',
    },
    why: {
      kicker: 'Pourquoi SmartShop',
      title: 'La confiance ne s\'improvise pas',
      text: 'Beaucoup de clients arrivent avec un problème ; ils repartent avec une solution et la tranquillité d\'un conseil sincère.',
      items: [
        'Un accueil proche et personnalisé',
        'Réparation de téléphones, tablettes et ordinateurs',
        'Des prix accessibles et des conseils honnêtes',
        'Accueil des clients internationaux',
      ],
    },
    reviews: {
      kicker: 'Avis',
      title: 'Des clients qui reviennent et recommandent',
      cta: 'Vous nous connaissez déjà ? Laissez-nous un avis sur Google',
      items: [
        {
          text: 'Excellent accueil et solutions abordables. Ils ont vérifié mon ordinateur, trouvé une panne mineure et expliqué comment éviter qu\'elle ne se reproduise.',
          author: 'Client SmartShop',
        },
        {
          text: 'Ils sont professionnels, rapides et honnêtes. Ils vous disent si cela vaut vraiment la peine de réparer l\'appareil.',
          author: 'Client SmartShop',
        },
        {
          text: 'Ils ont réparé mon téléphone rapidement et à très bon prix. Excellent accueil.',
          author: 'Client SmartShop',
        },
        {
          text: 'Accueil fantastique et très chaleureux. En plus, ils parlent anglais.',
          author: 'Client international',
        },
        {
          text: 'Toujours attentifs, avec le sourire, à la recherche de la meilleure solution.',
          author: 'Client d\'El Campello',
        },
      ],
    },
    about: {
      kicker: 'À propos de SmartShop',
      title: 'La technologie avec une touche humaine',
      text: "SmartShop n'est pas une boutique comme les autres. Nous sommes un commerce local d'El Campello où la technologie se pense à partir des personnes : nous écoutons, nous expliquons et nous cherchons la solution qui vous convient le mieux.",
      text2:
        "D'une réparation urgente au choix d'un accessoire, en passant par la souscription d'une ligne ou la configuration d'un nouvel appareil, nous sommes là pour vous aider.",
      team: 'Une équipe proche, professionnelle et habituée à résoudre de vrais problèmes.',
    },
    contact: {
      kicker: 'Contact et visite',
      title: 'Venez nous voir à El Campello',
      text: 'Téléphone cassé, ordinateur défaillant ou besoin d\'aide pour votre forfait mobile ? Passez chez SmartShop et parlez-nous de votre cas.',
      address: 'Plaza García Lorca, 2 — El Campello, Alicante',
      phone: '+34 900 000 000',
      whatsapp: '+34 600 000 000',
      hours: 'Du lundi au samedi, 10h00–20h00',
      email: 'hola@smartshop-elcampello.es',
      ctaDirections: 'Itinéraire',
      ctaCall: 'Appeler maintenant',
      ctaWhatsapp: 'Écrire sur WhatsApp',
      formTitle: 'Parlez-nous de votre cas',
      form: {
        name: 'Nom',
        phone: 'Téléphone',
        device: 'Appareil',
        problem: 'Quel est le problème',
        message: 'Message',
        submit: 'Envoyer la demande',
        success: 'Merci, nous avons bien reçu votre message. Nous vous recontacterons très vite.',
      },
    },
    footer: {
      tagline: 'Technologie, réparation et téléphonie à El Campello.',
      nav: 'Navigation',
      follow: 'Suivez-nous',
      legal: 'Mentions légales',
      privacy: 'Politique de confidentialité',
      cookies: 'Politique de cookies',
      terms: 'Mentions légales',
      rights: 'SmartShop El Campello — Tous droits réservés.',
    },
    whatsappFloat: 'Écrivez-nous',
  },
} as const

export type Content = typeof content.es
