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
  { value: 20, suffix: '', en: 'Years in Jacó', es: 'Años en Jacó' },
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

export const properties = [
  { name: 'Monte Carlo', img: 'monte-carlo', url: 'https://www.jacomontecarlo.com/',
    en: 'Center of Jacó · 19 fully equipped vacation rentals', es: 'Centro de Jacó · 19 alquileres vacacionales equipados' },
  { name: 'La Flor', img: 'la-flor', url: 'https://laflorjacobeach.com/',
    en: 'North Jacó · 2 fully equipped condos', es: 'Jacó Norte · 2 condominios equipados' },
  { name: 'Sunset Boulevard', img: 'sunset-boulevard', url: '',
    en: 'South Jacó · Ocean-view condo tower', es: 'Jacó Sur · Torre de condominios con vista al mar' },
];

export const plans = [
  { id: 'vacation-rental', icon: 'trend', featured: true,
    en: 'Vacation Rental Income', es: 'Ingresos por alquiler vacacional',
    forEn: 'For owners who want their property earning while they are away.',
    forEs: 'Para propietarios que quieren que su propiedad genere mientras no están.',
    items: [
      ['Listing on Airbnb, Vrbo, Booking.com & more', 'Publicación en Airbnb, Vrbo, Booking.com y más'],
      ['Dynamic pricing & calendar management', 'Precios dinámicos y manejo de calendario'],
      ['24/7 guest communication & check-in', 'Comunicación 24/7 con huéspedes y check-in'],
      ['Cleaning & linen between stays', 'Limpieza y blancos entre estadías'],
      ['Monthly owner statement', 'Estado de cuenta mensual'],
    ] },
  { id: 'long-term', icon: 'key',
    en: 'Long-Term Rental', es: 'Alquiler a largo plazo',
    forEn: 'Stable monthly income with a carefully selected tenant.',
    forEs: 'Ingreso mensual estable con un inquilino bien seleccionado.',
    items: [
      ['Tenant search & screening', 'Búsqueda y selección de inquilinos'],
      ['Lease contracts & renewals', 'Contratos de arrendamiento y renovaciones'],
      ['Rent collection & deposits', 'Cobro de alquiler y depósitos'],
      ['Periodic inspections', 'Inspecciones periódicas'],
      ['Maintenance coordination', 'Coordinación de mantenimiento'],
    ] },
  { id: 'second-home', icon: 'shield',
    en: 'Second Home Care', es: 'Cuidado de segunda vivienda',
    forEn: 'Your home in Costa Rica, ready and protected whenever you arrive.',
    forEs: 'Tu casa en Costa Rica, lista y protegida cada vez que llegas.',
    items: [
      ['Scheduled home inspections with photo reports', 'Inspecciones programadas con reporte fotográfico'],
      ['Bills, taxes & HOA fees paid on time', 'Servicios, impuestos y cuotas pagados a tiempo'],
      ['Preventive maintenance', 'Mantenimiento preventivo'],
      ['Arrival preparation & groceries', 'Preparación para tu llegada y compras'],
      ['Key holding & emergency response', 'Custodia de llaves y respuesta a emergencias'],
    ] },
  { id: 'hoa', icon: 'building',
    en: 'HOA Administration', es: 'Administración de condominios',
    forEn: 'Professional administration for condo communities and buildings.',
    forEs: 'Administración profesional para comunidades de condominios y edificios.',
    items: [
      ['Budgets, fee collection & accounting', 'Presupuestos, cobro de cuotas y contabilidad'],
      ['Staff, security & suppliers', 'Personal, seguridad y proveedores'],
      ['Pools, gardens & common areas', 'Piscinas, jardines y áreas comunes'],
      ['Owner meetings & communication', 'Asambleas y comunicación con propietarios'],
      ['Transparent financial reports', 'Reportes financieros transparentes'],
    ] },
];

export const steps = [
  { en: 'Tell us about your property', es: 'Cuéntanos de tu propiedad',
    dEn: 'Fill in the proposal form or message us on WhatsApp.', dEs: 'Completa el formulario o escríbenos por WhatsApp.' },
  { en: 'We visit & evaluate', es: 'Visitamos y evaluamos',
    dEn: 'We review the property, its potential and what you need.', dEs: 'Revisamos la propiedad, su potencial y lo que necesitas.' },
  { en: 'Receive your proposal', es: 'Recibe tu propuesta',
    dEn: 'A clear plan and fee structure tailored to your goals.', dEs: 'Un plan claro y una tarifa a la medida de tus objetivos.' },
  { en: 'Relax, we take care', es: 'Relájate, nosotros cuidamos',
    dEn: 'We run everything and keep you informed every month.', dEs: 'Nos encargamos de todo y te informamos cada mes.' },
];

export const reviews = [
  { author: 'David Rubnitz', roleEn: 'Owner · Monte Carlo', roleEs: 'Propietario · Monte Carlo',
    text: 'I have owned my condo since 2012. The team has done an excellent job of both keeping the complex beautifully maintained and well rented. My rental money makes my vacations “free” for me.' },
  { author: 'Miranda H.', roleEn: 'Guest', roleEs: 'Huésped',
    text: 'The location is within walking distance to anything you could need. The service is incredible: there was always someone to answer the phone and everything was responded to immediately.' },
  { author: 'Jeff Hamilton', roleEn: 'Returning guest', roleEs: 'Huésped frecuente',
    text: 'My second time at this location and I have booked again. I can’t say enough about all the staff. Whatever you need, they will help you arrange it.' },
];

export const faqs = [
  { qEn: 'How much does property management cost?', qEs: '¿Cuánto cuesta la administración?',
    aEn: 'Every property is different, so we prepare a tailored proposal after learning about your property, its location and your goals. Request a proposal and we will send you a clear fee structure with no hidden costs.',
    aEs: 'Cada propiedad es distinta, así que preparamos una propuesta a la medida después de conocer tu propiedad, su ubicación y tus objetivos. Solicita una propuesta y te enviaremos una tarifa clara, sin costos ocultos.' },
  { qEn: 'Can I use my property when I visit?', qEs: '¿Puedo usar mi propiedad cuando visito?',
    aEn: 'Of course. Block your dates and we prepare the property for your arrival, then put it back on the market when you leave.',
    aEs: 'Por supuesto. Bloqueas tus fechas, preparamos la propiedad para tu llegada y la volvemos a poner en alquiler cuando te vas.' },
  { qEn: 'I live abroad. How will I know what is happening?', qEs: 'Vivo en el extranjero. ¿Cómo sabré qué está pasando?',
    aEn: 'You receive a monthly statement with income and expenses, plus photos and updates whenever there is maintenance or an inspection. We speak English and Spanish.',
    aEs: 'Recibes un estado mensual con ingresos y gastos, además de fotos y novedades cada vez que hay mantenimiento o una inspección. Hablamos inglés y español.' },
  { qEn: 'Can I combine several plans?', qEs: '¿Puedo combinar varios planes?',
    aEn: 'Yes. Full Management combines rental, maintenance, bill payment and accounting in one plan. Select “Full management” in the proposal form.',
    aEs: 'Sí. La Administración completa combina alquiler, mantenimiento, pago de servicios y contabilidad en un solo plan. Elige “Administración completa” en el formulario.' },
];
