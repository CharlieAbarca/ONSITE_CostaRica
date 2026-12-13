// Contenido del sitio en un solo lugar. Cada texto va en inglés (en) y español (es).

export const contact = {
  phoneDisplay: '+506 8820-3001',
  phoneHref: 'tel:+50688203001',
  whatsapp: '50688203001',
  email: 'info@onsite-costarica.com',
  facebook: 'https://www.facebook.com/ONSITECOSTARICAPROPERTYMANAGEMENT',
  youtube: 'https://www.youtube.com/@onsitecostarica2151',
  hours: { en: 'Monday to Sunday · 9:00 am – 5:00 pm', es: 'Lunes a domingo · 9:00 am – 5:00 pm' },
  location: { en: 'Jacó Beach, Puntarenas, Costa Rica', es: 'Playa Jacó, Puntarenas, Costa Rica' },
};

export const nav = [
  { href: '/', en: 'Home', es: 'Inicio' },
  { href: '/about', en: 'About', es: 'Nosotros' },
  { href: '/services', en: 'Services', es: 'Servicios' },
  { href: '/areas', en: 'Areas', es: 'Zonas' },
  { href: '/plans', en: 'Plans', es: 'Planes' },
  { href: '/blog', en: 'Blog & Resources', es: 'Blog y recursos' },
  { href: '/contact', en: 'Contact', es: 'Contacto' },
];

// Íconos de línea (24x24) reutilizables
export const icons = {
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/>',
  bell: '<path d="M4 18h16M6 18a6 6 0 0 1 12 0M12 8V6M10 6h4"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v.01M18 15v.01"/>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/><path d="M19 20c0 1.5-2 2-5 2"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',
  home: '<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  wave: '<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/><path d="M2 10c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2"/>',
  doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  leaf: '<path d="M5 19c0-8 6-14 15-14 0 9-6 15-14 15"/><path d="M5 19l7-7"/>',
};

export const services = [
  { icon: 'globe', en: 'Online listing & channel management', es: 'Publicación en línea y manejo de canales',
    dEn: 'Airbnb, Vrbo, Expedia, Booking.com and more. Photos, pricing and calendar sync handled for you.',
    dEs: 'Airbnb, Vrbo, Expedia, Booking.com y más. Fotos, precios y calendario sincronizado a cargo nuestro.' },
  { icon: 'headset', en: '24/7 guest service', es: 'Atención a huéspedes 24/7',
    dEn: 'Someone always answers, so you never get a late-night call from a guest.',
    dEs: 'Siempre hay alguien que contesta, así que nunca recibes la llamada de un huésped de madrugada.' },
  { icon: 'sparkle', en: 'Cleaning & turnovers', es: 'Limpieza y rotación',
    dEn: 'Spotless turnovers between every stay, so each guest arrives to a perfect unit.',
    dEs: 'Limpieza impecable entre cada estadía, para que cada huésped llegue a una unidad perfecta.' },
  { icon: 'wrench', en: 'Maintenance & repairs', es: 'Mantenimiento y reparaciones',
    dEn: 'From a dripping tap to a full repair, fixed fast so your property is always ready.',
    dEs: 'Desde una gotera hasta una reparación completa, resuelto rápido para que tu propiedad esté siempre lista.' },
  { icon: 'card', en: 'Monthly bill payment', es: 'Pago mensual de servicios',
    dEn: 'Electricity, water, internet, HOA fees and taxes paid on time, every month.',
    dEs: 'Electricidad, agua, internet, cuotas de condominio e impuestos pagados a tiempo, cada mes.' },
  { icon: 'chart', en: 'Accounting & owner reports', es: 'Contabilidad y reportes',
    dEn: 'Clear monthly statements of income and expenses. No spreadsheets, no surprises.',
    dEs: 'Estados mensuales claros de ingresos y gastos. Sin hojas de cálculo ni sorpresas.' },
  { icon: 'bell', en: 'Concierge for guests', es: 'Conserjería para huéspedes',
    dEn: 'Excursions, rides and local tips, so guests leave happy and come back.',
    dEs: 'Excursiones, transporte y recomendaciones locales, para que los huéspedes regresen.' },
  { icon: 'building', en: 'HOA administration', es: 'Administración de condominios (HOA)',
    dEn: 'Budgets, staff, common areas and owner communication for your condo community.',
    dEs: 'Presupuestos, personal, áreas comunes y comunicación con propietarios de tu comunidad.' },
  { icon: 'home', en: 'Real estate guidance', es: 'Asesoría en bienes raíces',
    dEn: 'Buying, selling or valuing a unit in Jacó? We guide you with local market knowledge.',
    dEs: '¿Comprar, vender o valorar una unidad en Jacó? Te guiamos con conocimiento del mercado local.' },
];

export const stats = [
  { value: 2010, suffix: '', raw: true, en: 'Founded in Jacó', es: 'Fundada en Jacó' },
  { value: 3000, suffix: '+', en: 'Clients served', es: 'Clientes atendidos' },
  { value: 5000, suffix: '+', en: 'Rentals generated', es: 'Alquileres generados' },
  { value: 99, suffix: '%', en: 'Owner response rate', es: 'Respuesta a propietarios' },
];

// Opciones del formulario "Request a Proposal"
export const needs = [
  { value: 'vacation-rental', en: 'Vacation rental income', es: 'Ingresos por alquiler vacacional' },
  { value: 'long-term', en: 'Long-term rental', es: 'Alquiler a largo plazo' },
  { value: 'second-home', en: 'Second home care', es: 'Cuidado de segunda vivienda' },
  { value: 'hoa', en: 'HOA administration', es: 'Administración de condominio (HOA)' },
  { value: 'full', en: 'Full management', es: 'Administración completa' },
];

export const propertyTypes = [
  { value: 'condo', en: 'Condo / apartment', es: 'Condominio / apartamento' },
  { value: 'house', en: 'House / villa', es: 'Casa / villa' },
  { value: 'hotel', en: 'Hotel / boutique hotel', es: 'Hotel / hotel boutique' },
  { value: 'hoa', en: 'Condo community (HOA)', es: 'Comunidad de condominios (HOA)' },
  { value: 'other', en: 'Other', es: 'Otro' },
];

export const bedrooms = [
  { value: 'studio', en: 'Studio', es: 'Estudio' },
  { value: '1', en: '1', es: '1' },
  { value: '2', en: '2', es: '2' },
  { value: '3', en: '3', es: '3' },
  { value: '4', en: '4', es: '4' },
  { value: '5+', en: '5+', es: '5+' },
  { value: 'na', en: 'Not applicable (HOA / building)', es: 'No aplica (HOA / edificio)' },
];

export const areas = [
  { slug: 'jaco-center', en: 'Jacó Center', es: 'Centro de Jacó',
    dEn: 'Walk to the beach, restaurants and shops. The strongest year-round demand for short stays.',
    dEs: 'A pasos de la playa, restaurantes y comercios. La demanda más fuerte todo el año para estadías cortas.',
    tagEn: 'High occupancy', tagEs: 'Alta ocupación' },
  { slug: 'north-jaco', en: 'North Jacó', es: 'Jacó Norte',
    dEn: 'Quieter streets and calm beachfront, loved by families and long-stay guests.',
    dEs: 'Calles más tranquilas y playa serena, preferida por familias y estadías largas.',
    tagEn: 'Families & long stays', tagEs: 'Familias y estadías largas' },
  { slug: 'south-jaco', en: 'South Jacó', es: 'Jacó Sur',
    dEn: 'Ocean-view towers and new developments with great rental potential.',
    dEs: 'Torres con vista al mar y nuevos desarrollos con gran potencial de alquiler.',
    tagEn: 'Ocean views', tagEs: 'Vista al mar' },
  { slug: 'playa-hermosa', en: 'Playa Hermosa', es: 'Playa Hermosa',
    dEn: 'World-class surf a few minutes south, with a growing market of surf travellers.',
    dEs: 'Surf de clase mundial a pocos minutos al sur, con un mercado creciente de viajeros surfistas.',
    tagEn: 'Surf destination', tagEs: 'Destino de surf' },
  { slug: 'herradura', en: 'Herradura & Los Sueños', es: 'Herradura y Los Sueños',
    dEn: 'Marina, golf and premium homes for owners who expect five-star care.',
    dEs: 'Marina, golf y residencias premium para propietarios que esperan un cuidado cinco estrellas.',
    tagEn: 'Premium', tagEs: 'Premium' },
  { slug: 'central-pacific', en: 'Central Pacific coast', es: 'Pacífico Central',
    dEn: 'Esterillos, Bejuco and nearby beaches. Ask us about your location.',
    dEs: 'Esterillos, Bejuco y playas cercanas. Consúltanos por tu ubicación.',
    tagEn: 'Ask us', tagEs: 'Consúltanos' },
];

export const locations = [
  ...areas.slice(0, 5).map(({ slug, en, es }) => ({ value: slug, en, es })),
  { value: 'other', en: 'Other location', es: 'Otra ubicación' },
];

// Reseñas de Google por propiedad: rating (ej. 4.8), count y reviews [{ name, stars, text }]
// copiadas tal cual de Google. Si reviews está vacío solo se muestra el enlace a Google.
export const properties = [
  { name: 'Monte Carlo', img: 'monte-carlo', url: 'https://www.jacomontecarlo.com/',
    google: 'https://www.google.com/travel/search?q=monte%20carlo%20luxury&g2lbs=ALtlIY0vnxFLrfFqZdnHDjCGzATwOT7E1MGK0qQnKMSxRJCvc_U-MhWnLIjBduQ-8AtHCd1gJLDgOz4A011DbpP14Z86VGVvIWMEHtHX6TfyYVBh30tusuvuy_i1LG7DNt18PGvomfQ79DXOppSo9jx8y8Te0v88v6AIYvR9l1_DLP9MOLHC17prmWHdjm7MLxoCfqVQdKGBFdRdHi7hAizOkfWfA9XTOBHXMMTpUMBYHsp-C6NgYl0%3D&hl=es-419&gl=cr&cs=1&ssta=1&ts=CAEaKwopEicyJTB4OGZhMWM3M2ZlNTRiNDQ0NzoweDM4YWVkOWJkY2VkNmJiYzg&qs=CAEyE0Nnb0l5UGZhOXR5M3R0YzRFQUU4Ag&ap=ugEHcmV2aWV3cw&ictx=111',
    en: 'Center of Jacó · 19 fully equipped vacation rentals', es: 'Centro de Jacó · 19 alquileres vacacionales equipados' },
  { name: 'La Flor', img: 'la-flor', url: 'https://onsite-costarica.com/laflorcondojaco',
    google: 'https://maps.app.goo.gl/JpsRCKzVDfBzAr8t6',
    en: 'North Jacó · 2 fully equipped condos', es: 'Jacó Norte · 2 condominios equipados' },
  { name: 'Sunset Boulevard', img: 'sunset-boulevard', url: 'https://onsite-costarica.com/sunsetboulevartjacocondo',
    google: 'https://maps.app.goo.gl/QwoLr4HD1CNb7uaLA',
    en: 'South Jacó · Ocean-view condo tower', es: 'Jacó Sur · Torre de condominios con vista al mar' },
];

export const plans = [
  { id: 'full-rental', need: 'vacation-rental', icon: 'trend', featured: true,
    en: 'Full rental management', es: 'Administración integral de alquiler',
    forEn: 'For owners who want the property rented and cared for.',
    forEs: 'Para propietarios que quieren su propiedad alquilada y bien cuidada.',
    items: [
      ['Listing on Airbnb, VRBO, Booking.com and Expedia', 'Publicación en Airbnb, VRBO, Booking.com y Expedia'],
      ['Dynamic pricing and calendar management', 'Precios dinámicos y manejo del calendario'],
      ['Guest communication and check-in support', 'Comunicación con huéspedes y apoyo en el check-in'],
      ['Housekeeping and linen between stays', 'Limpieza y blancos entre estadías'],
      ['Maintenance coordination', 'Coordinación de mantenimiento'],
      ['Monthly owner statement', 'Estado de cuenta mensual'],
    ] },
  { id: 'home-watch', need: 'second-home', icon: 'shield',
    en: 'Home watch and maintenance', es: 'Vigilancia y mantenimiento',
    forEn: 'For second homes and properties you use yourself.',
    forEs: 'Para segundas viviendas y propiedades de uso propio.',
    items: [
      ['Scheduled inspections with photo reports', 'Inspecciones programadas con reporte fotográfico'],
      ['Preventive maintenance calendar', 'Calendario de mantenimiento preventivo'],
      ['Pool and garden service', 'Servicio de piscina y jardín'],
      ['Repairs and supplier coordination', 'Reparaciones y coordinación de proveedores'],
      ['Storm and green season preparation', 'Preparación para tormentas y temporada lluviosa'],
      ['Bill payment', 'Pago de servicios'],
    ] },
  { id: 'accounting', need: 'full', icon: 'chart',
    en: 'Accounting and administration', es: 'Contabilidad y administración',
    forEn: 'For owners who want clean books.',
    forEs: 'Para propietarios que quieren cuentas claras.',
    items: [
      ['Monthly income and expense statements', 'Estados mensuales de ingresos y gastos'],
      ['Local bill payment with receipts', 'Pago de servicios locales con comprobantes'],
      ['Rental income reconciliation', 'Conciliación de ingresos por alquiler'],
      ['Expense tracking by category', 'Control de gastos por categoría'],
      ['Annual summary for your accountant', 'Resumen anual para tu contador'],
      ['Coordination with your advisor', 'Coordinación con tu asesor'],
    ] },
  { id: 'hoa', need: 'hoa', icon: 'building',
    en: 'HOA administration', es: 'Administración de condominios (HOA)',
    forEn: 'For condominium boards in Jacó.',
    forEs: 'Para juntas directivas de condominios en Jacó.',
    items: [
      ['Operating budget and fee tracking', 'Presupuesto operativo y control de cuotas'],
      ['Common-area maintenance', 'Mantenimiento de áreas comunes'],
      ['Staff and supplier supervision', 'Supervisión de personal y proveedores'],
      ['Monthly reporting to the board', 'Informe mensual a la junta directiva'],
      ['Assembly agendas and minutes', 'Agendas y actas de asambleas'],
      ['Reserve planning', 'Planificación del fondo de reserva'],
    ] },
];

export const steps = [
  { en: 'Tell us about your property', es: 'Cuéntanos de tu propiedad',
    dEn: 'Fill in the proposal form or message us on WhatsApp.', dEs: 'Completa el formulario o escríbenos por WhatsApp.' },
  { en: 'We do a walkthrough', es: 'Visitamos la propiedad',
    dEn: 'We visit and review how the property is being used today.', dEs: 'La visitamos y revisamos cómo se usa hoy.' },
  { en: 'Receive your proposal', es: 'Recibe tu propuesta',
    dEn: 'Written and itemised, normally within one business day.', dEs: 'Por escrito y detallada, normalmente en un día hábil.' },
  { en: 'Relax, we take care', es: 'Relájate, nosotros cuidamos',
    dEn: 'We run everything and keep you informed every month.', dEs: 'Nos encargamos de todo y te informamos cada mes.' },
];

export const reviews = [
  { author: 'David Rubnitz', roleEn: 'Owner · Monte Carlo', roleEs: 'Propietario · Monte Carlo',
    text: 'I have owned my condo (#19) since 2012. I have to say that Cristian and his team have done an excellent job of both keeping the complex beautifully maintained but also well rented. I have never regretted my decision to buy my unit. Harold and Arliss do a wonderful job keeping the grounds looking wonderful. My rental money comes in handy when I come down there making my vacation “free” for me. I call is playing with Monte Carlo money :) Cristian has become a friend as well as the property manager over the years and is a pleasure to work with at all times. We have the best pool in the area and I often bring a group of friends down with me. Cristian sets us up with excursions, rides to and from everything and makes sure everyone is happy!' },
  { author: 'Miranda H.', roleEn: 'Guest', roleEs: 'Huésped', title: 'Great place to stay in Jaco',
    text: 'So, we had an issue with our Airbnb not being what we expected and had to find another place to stay. We don\'t like hotels because there isn\'t enough room and we didn\'t want to chance another Airbnb, so luckily we found this place. It was perfect. First, the location is within walking distance to anything you could need (restaurants, shopping, groceries, the beach). Second, the service is incredible. There was always someone there to answer the phone when we had issues or questions and everything was responded to immediately.' },
  { author: 'Jeff Hamilton', roleEn: 'Returning guest', roleEs: 'Huésped frecuente', title: 'Great place and trip',
    text: 'This is my second time coming to this location and have booked again. I honestly can\'t say enough about All the staff. They are all very helpful, pleasant and happy. What ever you need they will help you arrange. The location is perfect and close to everything. the condo was very spacious and had everything needed for a great stay. The pool and bbq areas are also very nice and i enjoyed both with all the friendly people also staying in the complex.' },
];

export const faqs = [
  { qEn: 'Why are there no prices on this page?', qEs: '¿Por qué no hay precios en esta página?',
    aEn: 'We visit the property before quoting. Size, condition, building regulations, location and how you intend to use it change the work involved, and therefore the fee. A number that fits a two-bedroom condo in Jacó centre does not fit a villa in Herradura with a pool and a garden.',
    aEs: 'Visitamos la propiedad antes de cotizar. El tamaño, el estado, el reglamento del edificio, la ubicación y el uso que piensas darle cambian el trabajo y, por lo tanto, la tarifa. Un número que sirve para un condominio de dos habitaciones en el centro de Jacó no sirve para una villa en Herradura con piscina y jardín.' },
  { qEn: 'Can I combine plans?', qEs: '¿Puedo combinar planes?',
    aEn: 'Yes. Most owners start with one plan and add another as the property’s needs become clear. Moving between plans is a conversation, not a new contract negotiation.',
    aEs: 'Sí. La mayoría de propietarios empieza con un plan y agrega otro cuando las necesidades de la propiedad se aclaran. Cambiar de plan es una conversación, no una nueva negociación de contrato.' },
  { qEn: 'Is there a minimum contract?', qEs: '¿Hay un contrato mínimo?',
    aEn: 'There is no long lock-in. The agreement term is set out in your written proposal, along with how to end it.',
    aEs: 'No hay permanencia larga. El plazo del acuerdo queda por escrito en tu propuesta, junto con la forma de terminarlo.' },
  { qEn: 'What is not included in any plan?', qEs: '¿Qué no incluye ningún plan?',
    aEn: 'Major works, furniture purchases and legal or tax filings are quoted separately and approved by you first.',
    aEs: 'Las obras mayores, la compra de muebles y los trámites legales o tributarios se cotizan aparte y tú los apruebas primero.' },
];
