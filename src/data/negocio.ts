// ─────────────────────────────────────────────────────────────
//  Datos de Toppings Galore — edita SOLO este archivo.
//  Todo lo que está entre [CORCHETES] es para que lo reemplaces.
//  El precio se cobra por peso (ver `precio` abajo).
// ─────────────────────────────────────────────────────────────

export const negocio = {
  nombre: 'Toppings Galore',
  direccion: 'Plaza Internacional, 2do nivel, Santiago',
  horarios: [
    { dias: 'Martes a jueves', horas: '12:00 pm – 9:00 pm' },
    { dias: 'Viernes, sábado y domingo', horas: '12:00 pm – 10:00 pm' },
  ],
  instagram: '@toppingsgalore',
  instagramUrl: 'https://www.instagram.com/toppingsgalore/',
  // Búsqueda en Google Maps; cámbialo por el enlace exacto de tu local si quieres.
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Plaza+Internacional+Santiago',
  // Número con código de país, solo dígitos (ej. '18095551234').
  // Si lo dejas vacío, el botón de WhatsApp lleva a la sección "Visítanos".
  whatsapp: '',
};

// Precio por onza, SIN impuesto.
export const precio = {
  porOz: 35,
  moneda: '$',
  nota: 'más impuesto',
};

export const formatoPrecio = (n: number) =>
  `${precio.moneda}${n.toLocaleString('es', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

export const sabores = [
  { id: 'vainilla', label: 'Vainilla', color: '#FFF6E0' },
  { id: 'chocolate', label: 'Chocolate', color: '#A0522D' },
  { id: 'fresa', label: 'Fresa', color: '#FFB3D1' },
  { id: 'mixto', label: 'Mixto', color: '#F2C9A0' },
];

export const toppings = [
  { id: 'chocolate', label: 'Chocolate', short: 'Choco', color: '#702314', ink: '#FFFFFF' },
  { id: 'chispas', label: 'Chispas', short: 'Chispas', color: '#FC248E', ink: '#FFFFFF' },
  { id: 'fresa', label: 'Fresas', short: 'Fresa', color: '#E63946', ink: '#FFFFFF' },
  { id: 'galleta', label: 'Galleta', short: 'Galleta', color: '#D9A15B', ink: '#3A1209' },
  { id: 'caramelo', label: 'Caramelo', short: 'Caramelo', color: '#FFC93C', ink: '#3A1209' },
  { id: 'mango', label: 'Mango', short: 'Mango', color: '#FFA62B', ink: '#3A1209' },
  { id: 'gomitas', label: 'Gomitas', short: 'Gomitas', color: '#7BD389', ink: '#3A1209' },
  { id: 'nuez', label: 'Nuez', short: 'Nuez', color: '#B5835A', ink: '#3A1209' },
  { id: 'malvavisco', label: 'Malvavisco', short: 'Malva', color: '#FFFFFF', ink: '#3A1209' },
  { id: 'cereal', label: 'Cereal', short: 'Cereal', color: '#05CBD8', ink: '#3A1209' },
];

export const tamanos = [
  {
    id: 'mini',
    name: 'Mini',
    text: 'Para un antojo rápido. Sirve poquito, prueba de todo.',
    scale: 0.82,
  },
  {
    id: 'clasico',
    name: 'Clásico',
    text: 'El tamaño perfecto para combinar sabores y toppings a tu gusto.',
    scale: 1,
    featured: true,
  },
  {
    id: 'galore',
    name: 'Galore',
    text: 'El vaso grande, para los que quieren de todo. Hasta donde te alcance la cuchara.',
    scale: 1.12,
  },
];

// Otros productos. Reemplaza [PRECIO] con el precio real (o déjalo vacío para ocultarlo).
export const extras = [
  {
    id: 'barquilla',
    name: 'Barquillas',
    text: 'Helado soft en barquilla crujiente, servido bien alto. Clásico, sencillo y delicioso.',
    price: '[PRECIO]',
  },
  {
    id: 'malteada',
    name: 'Malteadas',
    text: 'Espesas, frías y cremosas, hechas con nuestro helado soft. Para tomar con popote.',
    price: '[PRECIO]',
  },
];

export const whatsappLink = (mensaje: string) =>
  negocio.whatsapp
    ? `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`
    : '#visitanos';
