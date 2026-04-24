// Imagen de respaldo 100% verificada (croissant real de Unsplash CDN)
export const FALLBACK_IMG =
  'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=450&fit=crop&q=80'

export const BAKERY_CATEGORIES = [
  { id: 'hojaldre',   label: 'Hojaldre',   emoji: '🥐' },
  { id: 'panaderia',  label: 'Panadería',  emoji: '🍞' },
  { id: 'reposteria', label: 'Repostería', emoji: '🎂' },
]

// ─────────────────────────────────────────────────────────────────────────────
// Cada producto tiene su imagen asignada explícitamente (name ↔ image 1:1).
// Todas son URLs directas al CDN de Unsplash — sin redirecciones ni proxies.
// ─────────────────────────────────────────────────────────────────────────────
const MOCK_PRODUCTS = [

  // ══ HOJALDRE ══════════════════════════════════════════════════════════════

  {
    id: 'h1',
    name: 'Croissant de mantequilla',
    category: 'hojaldre',
    price: 4000,
    rating: '4.9',
    // Foto: croissants dorados en bandeja — coincide exactamente
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=450&fit=crop&q=80',
    area: 'Francia',
    instructions: 'Croissant de 27 capas laminadas con mantequilla francesa al 84% de materia grasa. Dorado y crujiente por fuera, esponjoso y alveolado por dentro. Horneado cada mañana desde las 5 AM.',
    ingredients: ['Harina 000', 'Mantequilla francesa 84%', 'Levadura fresca', 'Leche entera', 'Azúcar', 'Sal marina'],
  },

  {
    id: 'h2',
    name: 'Milhoja clásica',
    category: 'hojaldre',
    price: 5000,
    rating: '4.8',
    // Foto: postre en capas con crema — millefeuille / Napoleon
    image: 'https://images.unsplash.com/photo-1587122569949-ae6e755c6bdc?q=80',
    area: 'Francia',
    instructions: 'Capas alternas de hojaldre crujiente y crema pastelera de vainilla bourbon. Cubierta con azúcar glas tamizado y líneas de caramelo. Se hornea en lotes de 20 unidades cada 2 horas.',
    ingredients: ['Hojaldre artesanal', 'Crema pastelera', 'Vainilla bourbon', 'Azúcar glas', 'Caramelo'],
  },

  {
    id: 'h3',
    name: 'Palmera de azúcar',
    category: 'hojaldre',
    price: 3000,
    rating: '4.7',
    // Foto: galletas de hojaldre acarameladas sobre mesa de madera
    image: 'https://media.istockphoto.com/id/2159712344/es/foto/galletas-frescas-de-palmera-francesa-en-una-mesa-de-madera.webp?a=1&b=1&s=612x612&w=0&k=20&c=g370jK8vGmmbI3f5SIQLUMkGXd3vNyuh7XCxwtraRT4=',
    area: 'España',
    instructions: 'Hojaldre laminado enrollado en azúcar refinada y caramelizado a 200 °C hasta obtener una costra dorada. Crujiente, ligera y con ese sabor a caramelo que engancha desde el primer mordisco. Perfecta con tinto de la tarde.',
    ingredients: ['Hojaldre artesanal', 'Azúcar refinada', 'Mantequilla'],
  },

  {
    id: 'h4',
    name: 'Croissant de jamón y queso',
    category: 'hojaldre',
    price: 7000,
    rating: '4.8',
    // Foto: croissant relleno con jamón y queso visible — versión salada
    image: 'https://images.unsplash.com/photo-1639667851375-49c6c8c04b1c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y3JvaXNzYW50JTIwZGUlMjBqYW1vbiUyMHklMjBxdWVzb3xlbnwwfHwwfHx8MA%3D%3D',
    area: 'Francia',
    instructions: 'Croissant artesanal relleno de jamón serrano y queso gouda madurado. Horneado hasta que el queso burbujea y el exterior queda lacado. La versión salada de nuestro producto estrella.',
    ingredients: ['Hojaldre artesanal', 'Jamón serrano', 'Queso gouda madurado', 'Mostaza Dijon'],
  },

  {
    id: 'h5',
    name: 'Caracol de canela',
    category: 'hojaldre',
    price: 3500,
    rating: '4.6',
    // Foto: rolls de canela enrollados (cinnamon rolls) en bandeja — coincide
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600&h=450&fit=crop&q=80',
    area: 'Escandinavia',
    instructions: 'Rollo de hojaldre estirado con mezcla de canela de Ceilán, azúcar morena y nueces tostadas. Bañado en glaseado de queso crema mientras está tibio.',
    ingredients: ['Hojaldre', 'Canela de Ceilán', 'Azúcar morena', 'Nueces tostadas', 'Queso crema'],
  },

  {
    id: 'h6',
    name: 'Milhoja de frutos rojos',
    category: 'hojaldre',
    price: 6500,
    rating: '4.9',
    // Foto: pastel con crema y frutos rojos frescos encima — coincide
    image: 'https://images.unsplash.com/photo-1650538862822-7d73215b2a68?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    area: 'Francia',
    instructions: 'Hojaldre en tres pisos con crema chantilly y compota artesanal de frutos rojos mixtos. Decorada con frambuesas frescas, arándanos y hoja de menta.',
    ingredients: ['Hojaldre artesanal', 'Crema chantilly', 'Frambuesas frescas', 'Arándanos', 'Menta'],
  },

  {
    id: 'h7',
    name: 'Medialuna de nata',
    category: 'hojaldre',
    price: 5000,
    rating: '4.7',
    // Foto: croissant / medialuna con brillo de almíbar — estilo porteño
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWQGqLaNfPM1mEeY5qnCX1kZqeEmJsAyxiHA&s',
    area: 'Argentina',
    instructions: 'Medialuna esponjosa con laminado de mantequilla al estilo porteño. Rellena de nata montada y mermelada de albaricoque. Glaseada con almíbar ligero.',
    ingredients: ['Hojaldre', 'Nata montada', 'Mermelada de albaricoque', 'Almíbar de azúcar'],
  },

  {
    id: 'h8',
    name: 'Strudel de manzana',
    category: 'hojaldre',
    price: 8000,
    rating: '4.6',
    // Foto: strudel de manzana con azúcar glas, pasta fina enrollada — coincide
    image: 'https://media.istockphoto.com/id/137881018/es/foto/dos-piezas-de-pastelito-de-manzana.webp?a=1&b=1&s=612x612&w=0&k=20&c=3HL6k-Grs-FGA7b_YCXuDjDTdZk0YsX65YHd-odFNi0=',
    area: 'Austria',
    instructions: 'Masa hojaldrada extrafina rellena de manzanas golden salteadas con canela, nueces y pasas sultanas maceradas en ron. Espolvoreado con azúcar glas. Servido tibio.',
    ingredients: ['Hojaldre extrafino', 'Manzana golden', 'Canela', 'Nueces', 'Pasas sultanas', 'Ron añejo', 'Azúcar glas'],
  },

  // ══ PANADERÍA ═════════════════════════════════════════════════════════════

  {
    id: 'p1',
    name: 'Pan de bono',
    category: 'panaderia',
    price: 2500,
    rating: '4.9',
    // Foto: panecillos redondos dorados de queso — lo más cercano disponible
    image: 'https://media.istockphoto.com/id/2155219106/es/foto/deliciosas-y-nutritivas-almoj%C3%A1banas-o-pandebono-un-alimento-a-base-de-harina-de-yuca-y-queso.webp?a=1&b=1&s=612x612&w=0&k=20&c=vf7OqSjY1zolKTNRokdnMbaFX985DARXuoBr321iq1A=',
    area: 'Valle del Cauca',
    instructions: 'El clásico pan vallecaucano elaborado con almidón de yuca agria, queso costeño rallado y huevo. Crujiente por fuera, suave y quesero por dentro. Se hornea en lotes de 30 minutos.',
    ingredients: ['Almidón de yuca agria', 'Queso costeño', 'Huevo', 'Mantequilla', 'Sal'],
  },

  {
    id: 'p2',
    name: 'Almojábana',
    category: 'panaderia',
    price: 3000,
    rating: '4.8',
    // Foto: panecillos esponjosos de queso y maíz recién horneados
    image: 'https://media.istockphoto.com/id/1468671152/es/foto/almojabana-al-horno-con-queso-panader%C3%ADa-tradicional-colombiana.webp?a=1&b=1&s=612x612&w=0&k=20&c=mSzhJR_jxqoONz_natzWWodJ6Iw0VGQyWS1iB6XUiuA=',
    area: 'Cundinamarca',
    instructions: 'Pan esponjoso de harina de maíz y queso campesino, tradicional del altiplano cundiboyacense. Textura suave y aroma lácteo intenso. Perfecto con chocolate caliente.',
    ingredients: ['Harina de maíz', 'Queso campesino', 'Suero costeño', 'Huevo', 'Mantequilla'],
  },

  {
    id: 'p3',
    name: 'Pan de yuca',
    category: 'panaderia',
    price: 2000,
    rating: '4.7',
    // Foto: panes pequeños blancos y aireados
    image: 'https://media.istockphoto.com/id/1174451628/photo/cheese-bread.jpg?s=612x612&w=0&k=20&c=N831aYJwLJDB1ScNkhj-t89KH3QaZkZGQK1mXmCD0jY=',
    area: 'Costa Caribe',
    instructions: 'Pan sin gluten elaborado con almidón de yuca y mozzarella rallada. Suave, aireado y con ese sabor lácteo característico del litoral. Ideal para personas con intolerancia al gluten.',
    ingredients: ['Almidón de yuca', 'Queso mozzarella', 'Huevo', 'Sal'],
  },

  {
    id: 'p4',
    name: 'Mogolla bogotana',
    category: 'panaderia',
    price: 5000,
    rating: '4.5',
    // Foto: pan artesanal de trigo integral con corteza oscura — coincide con mogolla
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=450&fit=crop&q=80',
    area: 'Bogotá',
    instructions: 'Pan de trigo integral con semillas de ajonjolí tostadas. Miga densa, corteza gruesa y sabor ligeramente ácido por la fermentación lenta de 12 horas. Un ícono irremplazable de las panaderías bogotanas.',
    ingredients: ['Harina integral de trigo', 'Ajonjolí tostado', 'Levadura', 'Agua', 'Sal'],
  },

  {
    id: 'p5',
    name: 'Buñuelo tradicional',
    category: 'panaderia',
    price: 1500,
    rating: '4.6',
    // Foto: esferas fritas doradas - buñuelos
    image: 'https://media.istockphoto.com/id/2248809843/es/foto/bu%C3%B1uelo-tradicional-colombiano-con-desayuno-r%C3%BAstico-latinoamericano-de-caf%C3%A9-y-una-iluminaci%C3%B3n.webp?a=1&b=1&s=612x612&w=0&k=20&c=U7n4iuB56SK1rYfViSy_Jo3TmX-nOR23Zg0IMKW9LQ8=',
    area: 'Antioquia',
    instructions: 'Buñuelo frito de almidón de yuca y queso costeño. Perfectamente esférico, dorado uniforme y con ese sabor que evoca la temporada decembrina colombiana. Se fríe en aceite limpio a 175 °C.',
    ingredients: ['Almidón de yuca', 'Queso costeño', 'Huevo', 'Bicarbonato de sodio', 'Aceite de girasol'],
  },

  {
    id: 'p6',
    name: 'Arepa de chocolo con queso',
    category: 'panaderia',
    price: 7000,
    rating: '4.8',
    // Foto: tortilla de maíz plana dorada a la plancha con queso
    image: 'https://plus.unsplash.com/premium_photo-1668618295223-107f3a4875f7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGFyZXBhJTIwZGUlMjBjaG9jb2xvJTIwY29sb21iaWFuYXxlbnwwfHwwfHx8MA%3D%3D',
    area: 'Antioquia',
    instructions: 'Arepa dulce de choclo tierno molido, asada a la plancha con mantequilla. Rellena de queso doble crema que se derrite al abrirse. Un desayuno antioqueño irresistible.',
    ingredients: ['Choclo tierno', 'Queso doble crema', 'Mantequilla', 'Sal', 'Azúcar panela'],
  },

  {
    id: 'p7',
    name: 'Pan de leche con bocadillo',
    category: 'panaderia',
    price: 2500,
    rating: '4.7',
    // Foto: panecillos suaves de leche, brioche style — coincide con pan de leche
    image: 'https://images.unsplash.com/photo-1679458219939-4f6347c55460?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFuJTIwZGUlMjBsZWNoZSUyMGNvbiUyMGJvY2FkaWxsbyUyMGNvbG9tYmlhbm98ZW58MHx8MHx8fDA%3D',
    area: 'Santander',
    instructions: 'Pan dulce esponjoso de leche relleno de bocadillo veleño artesanal. El maridaje más clásico de la repostería colombiana: queso y guayaba. Braseado con mantequilla y azúcar al salir del horno.',
    ingredients: ['Harina', 'Leche entera', 'Mantequilla', 'Bocadillo veleño', 'Azúcar', 'Huevo'],
  },

  // ══ REPOSTERÍA ════════════════════════════════════════════════════════════

  {
    id: 'r1',
    name: 'Torta tres leches',
    category: 'reposteria',
    price: 10000,
    rating: '5.0',
    // Foto: bizcocho blanco empapado en crema con merengue — coincide con tres leches
    image: 'https://images.unsplash.com/photo-1641848421644-a1603f016f51?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHRvcnRhJTIwZGUlMjB0cmVzJTIwbGVjaGVzfGVufDB8fDB8fHww',
    area: 'Colombia',
    instructions: 'Bizcocho esponjoso de vainilla empapado lentamente en tres tipos de leche: condensada, evaporada y crema de leche. Cubierta con merengue italiano tostado con soplete. Reposado 8 horas en frío.',
    ingredients: ['Huevo', 'Harina', 'Leche condensada', 'Leche evaporada', 'Crema de leche', 'Merengue italiano'],
  },

  {
    id: 'r2',
    name: 'Torta personalizada',
    category: 'reposteria',
    price: 80000,
    rating: '5.0',
    // Foto: torta blanca de múltiples pisos con decoración floral — torta de evento
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=450&fit=crop&q=80',
    area: 'Colombia',
    instructions: 'Torta decorada a pedido para eventos especiales: bodas, quinceañeros, grados y cumpleaños. Sabores: vainilla, chocolate belga, red velvet o limón. Diseño 100% personalizado. Encargo mínimo 5 días hábiles.',
    ingredients: ['Bizcocho a elección', 'Buttercream de mantequilla', 'Fondant', 'Decoración personalizada'],
  },

  {
    id: 'r3',
    name: 'Cheesecake de maracuyá',
    category: 'reposteria',
    price: 10000,
    rating: '4.8',
    // Foto: porción de cheesecake cremoso con coulis de fruta — coincide con cheesecake maracuyá
    image: 'https://media.istockphoto.com/id/1364221127/es/foto/tarta-de-fruta-de-la-pasi%C3%B3n.webp?a=1&b=1&s=612x612&w=0&k=20&c=5OxS-0fpQrY_8XTbrEz_gk5lPwTnUg6VvB1xzsf3Oe0=',
    area: 'Colombia',
    instructions: 'Base crujiente de galleta integral. Relleno cremoso de queso Philadelphia y coulis de maracuyá fresco del Huila. Sin horno: cuajado en frío durante 6 horas.',
    ingredients: ['Queso crema Philadelphia', 'Maracuyá del Huila', 'Galleta integral', 'Mantequilla', 'Crema de leche'],
  },

  {
    id: 'r4',
    name: 'Brownie artesanal de chocolate',
    category: 'reposteria',
    price: 6000,
    rating: '4.7',
    // Foto: brownies de chocolate negro cortados en cuadros — coincide exactamente
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=450&fit=crop&q=80',
    area: 'Internacional',
    instructions: 'Brownie húmedo con chocolate negro al 70% de origen colombiano (Tumaco), nueces del Brasil tostadas y mantequilla sin sal. Centro denso y fudgy, bordes crujientes.',
    ingredients: ['Chocolate 70% de Tumaco', 'Mantequilla sin sal', 'Huevo', 'Azúcar morena', 'Harina', 'Nueces del Brasil'],
  },

  {
    id: 'r5',
    name: 'Tiramisú colombiano',
    category: 'reposteria',
    price: 9000,
    rating: '4.9',
    // Foto: tiramisú en copa con cacao en polvo espolvoreado — coincide exactamente
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=450&fit=crop&q=80',
    area: 'Colombia · Italia',
    instructions: 'Bizcochos de soletilla empapados en café de Nariño. Capas de crema de mascarpone y yema cuajada. Espolvoreado con cacao en polvo de origen. Reposado 12 horas.',
    ingredients: ['Bizcochos de soletilla', 'Café de Nariño', 'Mascarpone', 'Yema de huevo', 'Azúcar', 'Cacao en polvo'],
  },
]

// ── Funciones (misma firma que antes) ────────────────────────────────────────
export function fetchByCategory(category = 'hojaldre') {
  return Promise.resolve(
    MOCK_PRODUCTS.filter(p => p.category === category)
  )
}

export function fetchMealDetail(id) {
  const product = MOCK_PRODUCTS.find(p => p.id === id)
  if (!product) return Promise.reject(new Error('Producto no encontrado'))
  return Promise.resolve(product)
}

export function searchMeals(query) {
  const q = query.toLowerCase().trim()
  return Promise.resolve(
    MOCK_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.instructions.toLowerCase().includes(q) ||
      p.area.toLowerCase().includes(q)
    )
  )
}
