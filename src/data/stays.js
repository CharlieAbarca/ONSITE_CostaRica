// Páginas de propiedades para huéspedes (recreadas desde el sitio anterior en Canva).
// Mantienen las mismas URLs: /laflorcondojaco y /sunsetboulevartjacocondo.
const img = (dir, ...nums) => nums.map((n) => `/images/stays/${dir}/${dir}-${String(n).padStart(2, '0')}.webp`);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const stays = [
  {
    slug: 'laflorcondojaco',
    name: 'La Flor',
    hero: img('laflor', 1)[0],
    kickerEn: 'Welcome to', kickerEs: 'Bienvenido a',
    taglineEn: 'Relax beachfront condos', taglineEs: 'Condominios frente a la playa para descansar',
    seoTitleEn: 'La Flor Jacó · Beachfront Villas for Rent | ONSITE Costa Rica',
    seoTitleEs: 'La Flor Jacó · Villas frente a la playa en alquiler | ONSITE',
    descEn: 'Book La Flor in Jacó: 3-bedroom villas in the only beachfront gated community of single-family homes in Jacó, with oceanfront pool, jacuzzi, private beach access and 24-hour security.',
    descEs: 'Reserva La Flor en Jacó: villas de 3 habitaciones en el único condominio cerrado de casas frente a la playa en Jacó, con piscina frente al mar, jacuzzi, acceso privado a la playa y seguridad 24 horas.',
    welcomeImg: img('laflor', 2)[0],
    welcomeEn: [
      'La Flor is the only beachfront gated community of single-family homes in all of Jacó, on the north end of Jacó Bay.',
      'Choose between two fully equipped 3-bedroom villas, steps from the sand, with the pool, jacuzzi and private beach entrance of the complex.',
    ],
    welcomeEs: [
      'La Flor es el único condominio cerrado de casas unifamiliares frente a la playa en todo Jacó, en el extremo norte de la bahía.',
      'Elige entre dos villas de 3 habitaciones totalmente equipadas, a pasos de la arena, con la piscina, el jacuzzi y la entrada privada a la playa del complejo.',
    ],
    units: [
      {
        id: 'villa-9',
        labelEn: 'Villa #9', labelEs: 'Villa #9',
        titleEn: 'Huge Private Home – Exclusive Beach Access and Breathtaking Rooftop Sunset Views',
        titleEs: 'Casa privada amplia – Acceso exclusivo a la playa y atardeceres desde la azotea',
        facts: [['3 bedrooms', '3 habitaciones'], ['2.5 bathrooms', '2,5 baños'], ['2,400 sq ft', '223 m²'], ['3 levels', '3 niveles'], ['Private rooftop terrace', 'Azotea privada']],
        book: 'https://v2.reservationkey.com/jacocondos/LAFLOR9',
        en: [
          'Boasting an epic location close to the beach, #9 is the only villa within the La Flor complex with its own private 3rd-floor rooftop terrace featuring ocean and mountain views.',
          'This gorgeous villa is located in the only beachfront gated community of single-family homes in all of Jacó. Villa #9 features 3 bedrooms and 2.5 bathrooms in a 2,400 sq ft home on three levels.',
          'The fully equipped kitchen boasts stainless steel appliances, ample counter space and all the necessary cookware.',
          'The downstairs living area has high ceilings, a floating staircase, a full bathroom, a kitchen, a laundry room and an enclosed backyard lanai with a queen daybed, making it perfect for guests. Two bedrooms with private screened-in terraces and an additional bathroom complete the 2nd level. From the second level, a staircase leads to the private rooftop deck for a panoramic view.',
        ],
        es: [
          'Con una ubicación inmejorable cerca de la playa, la #9 es la única villa del complejo La Flor con su propia azotea privada en el tercer piso, con vista al mar y a las montañas.',
          'Esta preciosa villa está en el único condominio cerrado de casas unifamiliares frente a la playa en todo Jacó. La Villa #9 tiene 3 habitaciones y 2,5 baños en 223 m² distribuidos en tres niveles.',
          'La cocina totalmente equipada cuenta con electrodomésticos de acero inoxidable, amplio espacio de trabajo y todos los utensilios necesarios.',
          'La sala de la planta baja tiene techos altos, escalera flotante, baño completo, cocina, cuarto de lavado y una terraza cerrada en el patio con un sofá cama queen, perfecta para invitados. En el segundo nivel hay dos habitaciones con terrazas privadas con cedazo y otro baño. Desde ahí, una escalera lleva a la azotea privada con vista panorámica.',
        ],
        gallery: img('laflor', 3, 4, ...range(5, 13), ...range(17, 22)),
      },
      {
        id: 'villa-23',
        labelEn: 'Villa #23 · The Family Suite', labelEs: 'Villa #23 · La Suite Familiar',
        titleEn: 'Sunny Retreat: Spacious 3BR/2.5BA Condo Steps from Jacó Beach',
        titleEs: 'Refugio soleado: amplio condominio de 3 hab./2,5 baños a pasos de la playa de Jacó',
        facts: [['3 bedrooms, queen beds', '3 habitaciones, camas queen'], ['2.5 bathrooms', '2,5 baños'], ['2,200 sq ft', '204 m²'], ['2 levels', '2 niveles'], ['Ocean-view balconies', 'Balcones con vista al mar']],
        book: 'https://v2.reservationkey.com/jacocondos/LAFLOR23',
        en: [
          'Great condo for large families: all you need in Jacó Beach. Indulge in the ultimate beachfront escape at Villa 23, nestled within the exclusive La Flor gated community. This stunning 3-bedroom, 2.5-bathroom villa spans 2,200 sq ft across two levels, with ocean-view balconies in two of the bedrooms.',
          'The fully equipped kitchen is a chef’s delight, featuring stainless steel appliances, generous counter space and all the essential cookware for your culinary adventures.',
          'The lower level invites relaxation with its high ceilings, a convenient half bathroom, a well-appointed kitchen, a laundry room and a dedicated office space leading to a charming backyard with a delightful patio area. Upstairs you’ll find three large bedrooms and two bathrooms, with ample space and privacy for all.',
          'Embark on a memorable vacation where luxury meets convenience at Villa 23. Book now and immerse yourself in the beauty of Jacó Beach!',
        ],
        es: [
          'Ideal para familias grandes: todo lo que necesitas en Playa Jacó. Disfruta la escapada perfecta frente al mar en la Villa 23, dentro del exclusivo condominio cerrado La Flor. Esta villa de 3 habitaciones y 2,5 baños tiene 204 m² en dos niveles, con balcones con vista al mar en dos de las habitaciones.',
          'La cocina totalmente equipada es un placer para cocinar: electrodomésticos de acero inoxidable, amplio espacio de trabajo y todos los utensilios esenciales.',
          'La planta baja invita a relajarse, con techos altos, medio baño, cocina bien equipada, cuarto de lavado y una oficina que da a un patio encantador con terraza. Arriba hay tres habitaciones grandes y dos baños, con espacio y privacidad para todos.',
          'Vive unas vacaciones memorables donde el lujo y la comodidad se unen en la Villa 23. ¡Reserva ahora y disfruta la belleza de Playa Jacó!',
        ],
        gallery: img('laflor', 23, 24, 25, ...range(26, 29), ...range(31, 37)),
      },
    ],
    amenitiesTitleEn: 'The La Flor complex', amenitiesTitleEs: 'El complejo La Flor',
    amenities: [
      ['24-hour security', 'Seguridad 24 horas'], ['Villa and guest parking', 'Parqueo para villas y visitas'],
      ['Private entrance to the beach', 'Entrada privada a la playa'], ['Oceanfront pool', 'Piscina frente al mar'],
      ['Jacuzzi', 'Jacuzzi'], ['Large covered lanai', 'Amplio rancho techado'],
    ],
    areaEn: 'Situated on the north end of Jacó Bay, the community enjoys close proximity to many Jacó restaurants and shops, including the Croc’s Casino Resort, where you can enjoy its restaurants, coffee shop, day spa, convenience store and, of course, the Las Vegas-style casino.',
    areaEs: 'Ubicado en el extremo norte de la bahía de Jacó, el condominio está cerca de muchos restaurantes y tiendas, incluido el Croc’s Casino Resort, con sus restaurantes, cafetería, spa, minisúper y, por supuesto, el casino al estilo Las Vegas.',
    amenitiesGallery: img('laflor', 14, 15, 16, 30),
    book: 'https://v2.reservationkey.com/jacocondos/LAFLOR9',
  },
  {
    slug: 'sunsetboulevartjacocondo',
    name: 'Sunset Condo',
    hero: img('sunset', 0)[0],
    kickerEn: 'Welcome to', kickerEs: 'Bienvenido a',
    taglineEn: 'Beachfront · Jacó Sunset Boulevard', taglineEs: 'Frente a la playa · Jacó Sunset Boulevard',
    seoTitleEn: 'Sunset Boulevard Condo Jacó · Ocean-View Rental | ONSITE Costa Rica',
    seoTitleEs: 'Sunset Boulevard Condo Jacó · Alquiler con vista al mar | ONSITE',
    descEn: 'Book Jacó Sunset Boulevard Condos: 3-bedroom ocean-view units for 6 guests with WiFi, air conditioning, outdoor pool, private balcony and concierge service, from $189 a night.',
    descEs: 'Reserva Jacó Sunset Boulevard Condos: unidades de 3 habitaciones con vista al mar para 6 huéspedes, con WiFi, aire acondicionado, piscina, balcón privado y conserjería, desde $189 por noche.',
    welcomeImg: img('sunset', 1)[0],
    welcomeEn: [
      'Experience the ultimate beachfront getaway at Jacó Sunset Boulevard Condos, nestled in the heart of Jacó. This luxurious condominium offers everything you need for a perfect retreat, including free WiFi, air conditioning and an outdoor pool overlooking the ocean.',
      'Set in Jacó, within 1.3 mi of Hermosa Beach and 1.7 mi of Jacó Walk, Jacó Sunset Boulevard Beachfront Condo offers accommodations with free WiFi, air conditioning, an outdoor swimming pool and a terrace. It is located 5 mi from Rainforest Adventures Jacó and offers a concierge service.',
    ],
    welcomeEs: [
      'Vive la escapada perfecta frente al mar en Jacó Sunset Boulevard Condos, en el corazón de Jacó. Este condominio de lujo ofrece todo lo que necesitas para un descanso perfecto: WiFi gratis, aire acondicionado y una piscina con vista al océano.',
      'En Jacó, a 2,1 km de Playa Hermosa y a 2,7 km de Jacó Walk, Jacó Sunset Boulevard Beachfront Condo ofrece alojamiento con WiFi gratis, aire acondicionado, piscina al aire libre y terraza. Está a 8 km de Rainforest Adventures Jacó y cuenta con servicio de conserjería.',
    ],
    units: [
      {
        id: 'unit-301',
        labelEn: 'Unit 301 · from $189 a night', labelEs: 'Unidad 301 · desde $189 por noche',
        titleEn: 'Sunset Condo Unit 301', titleEs: 'Sunset Condo, unidad 301',
        facts: [['6 adults', '6 adultos'], ['3 bedrooms', '3 habitaciones'], ['2 bathrooms', '2 baños'], ['Sea-view balcony', 'Balcón con vista al mar']],
        book: 'https://v2.reservationkey.com/jacocondos/SUNSET',
        en: [
          'The spacious apartment features 3 bedrooms and 2 bathrooms, complete with modern amenities such as plush bed linens, fresh towels and a flat-screen TV with cable channels. Enjoy meals in the dining area or prepare your own culinary delights in the fully equipped kitchen.',
          'Relax and take in stunning sea views from the private balcony, where you can unwind after a day of exploring Jacó’s vibrant attractions. Our dedicated concierge service is just a phone call away to make your stay seamless and enjoyable, ready to assist with any arrangements you may need.',
        ],
        es: [
          'El amplio apartamento tiene 3 habitaciones y 2 baños, con comodidades modernas como ropa de cama suave, toallas limpias y televisor de pantalla plana con cable. Disfruta tus comidas en el comedor o prepara tus platillos en la cocina totalmente equipada.',
          'Relájate con la vista al mar desde el balcón privado después de un día recorriendo Jacó. Nuestro servicio de conserjería está a una llamada de distancia para que tu estadía sea cómoda y sin preocupaciones, listo para ayudarte con lo que necesites.',
        ],
        gallery: img('sunset', 2, ...range(19, 29)),
      },
      {
        id: 'unit-201',
        labelEn: 'Unit 201 · from $189 a night', labelEs: 'Unidad 201 · desde $189 por noche',
        titleEn: 'Sunset Condo Unit 201', titleEs: 'Sunset Condo, unidad 201',
        facts: [['6 adults', '6 adultos'], ['3 bedrooms', '3 habitaciones'], ['Private balcony', 'Balcón privado'], ['Steps from the beach', 'A pasos de la playa']],
        book: 'https://v2.reservationkey.com/jacocondos/SUNSET',
        en: [
          'Sunset Condo 201 is a luxurious retreat that offers an unparalleled living experience amid stunning natural beauty. This spacious condominium boasts modern amenities, elegant interiors and breathtaking views of the sunset that give it its name.',
          'Enjoy the convenience of nearby shopping centers, fine dining restaurants and recreational facilities, all while being just steps away from the beach. The condo features a state-of-the-art kitchen, a cozy living area and a private balcony perfect for unwinding after a long day. Sunset Condo 201 promises a blend of comfort, style and tranquility that is hard to match.',
        ],
        es: [
          'Sunset Condo 201 es un refugio de lujo rodeado de una belleza natural impresionante. Este amplio condominio ofrece comodidades modernas, interiores elegantes y vistas espectaculares del atardecer que le dan su nombre.',
          'Tendrás cerca centros comerciales, buenos restaurantes y actividades, a solo unos pasos de la playa. El condominio tiene una cocina moderna, una sala acogedora y un balcón privado perfecto para relajarte al final del día. Sunset Condo 201 combina comodidad, estilo y tranquilidad como pocos.',
        ],
        gallery: img('sunset', 3, ...range(7, 18)),
      },
    ],
    amenitiesTitleEn: 'Jacó Sunset Boulevard', amenitiesTitleEs: 'Jacó Sunset Boulevard',
    amenities: [
      ['Free WiFi', 'WiFi gratis'], ['Air conditioning', 'Aire acondicionado'], ['Outdoor pool overlooking the ocean', 'Piscina con vista al mar'],
      ['Fully equipped kitchen', 'Cocina totalmente equipada'], ['Concierge service', 'Servicio de conserjería'], ['Car rental service', 'Alquiler de autos'],
      ['Airport shuttle (paid)', 'Traslado al aeropuerto (con costo)'], ['Large bedrooms with private bathroom', 'Habitaciones amplias con baño privado'],
    ],
    areaEn: 'Whether you’re seeking adventure or relaxation, Jacó Sunset Boulevard is your gateway to an unforgettable vacation. A convenient car rental service lets you discover the beauty of Costa Rica at your own pace. The property is 2.1 km from Hermosa Beach and 2.7 km from Jacó Walk, with Rainforest Adventures Jacó only 8 km away. SJO Airport is just 90 minutes by car, and the nearest airport, Tambor, is 46 km away, with a paid airport shuttle available.',
    areaEs: 'Ya sea que busques aventura o descanso, Jacó Sunset Boulevard es la puerta a unas vacaciones inolvidables. El servicio de alquiler de autos te permite descubrir Costa Rica a tu ritmo. La propiedad está a 2,1 km de Playa Hermosa y a 2,7 km de Jacó Walk, y Rainforest Adventures Jacó queda a solo 8 km. El aeropuerto SJO está a 90 minutos en carro y el aeropuerto más cercano, Tambor, a 46 km, con traslado disponible (con costo).',
    amenitiesGallery: img('sunset', 5, 6, 4),
    book: 'https://v2.reservationkey.com/jacocondos/SUNSET',
  },
];
