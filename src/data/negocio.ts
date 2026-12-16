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
  // Pega el enlace completo de tu perfil; si lo dejas vacío, el botón no aparece.
  facebookUrl: 'https://www.facebook.com/toppingsgalorerd/',
  tiktokUrl: '',
  // Búsqueda en Google Maps; cámbialo por el enlace exacto de tu local si quieres.
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Plaza+Internacional+Santiago',
  // Número con código de país, solo dígitos (ej. '18095551234').
  // Si lo dejas vacío, el botón de WhatsApp lleva a la sección "Visítanos".
  whatsapp: '',
};

// Precio por onza, SIN impuesto.
export const precio = {
  porOz: 35,
  moneda: 'RD$',
  nota: 'más impuesto',
};

export const formatoPrecio = (n: number) =>
  `${precio.moneda}${n.toLocaleString('es', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

// Sabores de helado (mismos de las placas del local).
// `color` = el helado en "Arma tu vaso"; `fondo` y `acento` = colores de su placa.
export const sabores = [
  { id: 'vainilla', label: 'Vainilla', base: 'leche', color: '#FFF6E0', fondo: '#FFF1C7', acento: '#C9A227' },
  { id: 'chocolate', label: 'Chocolate', base: 'leche', color: '#A0522D', fondo: '#8B5A3C', acento: '#FF3D9E' },
  { id: 'caramelo', label: 'Caramelo', base: 'leche', color: '#E8A45C', fondo: '#F0A04B', acento: '#8B4513' },
  { id: 'pistacho', label: 'Pistacho', base: 'leche', color: '#B6E08F', fondo: '#B6E08F', acento: '#4E8B3A' },
  { id: 'nutella', label: 'Nutella', base: 'leche', color: '#7A4A2E', fondo: '#5C3A21', acento: '#C98A4B' },
  { id: 'coco', label: 'Coco', base: 'agua', color: '#F7F3EA', fondo: '#DDF3FB', acento: '#8B5A3C' },
  { id: 'fresa', label: 'Fresa', base: 'agua', color: '#FFB3D1', fondo: '#FF9CC2', acento: '#E8283C' },
  { id: 'mango', label: 'Mango', base: 'agua', color: '#FFC266', fondo: '#FFC266', acento: '#FF6B1A' },
  { id: 'chinola', label: 'Chinola', base: 'agua', color: '#FFE14D', fondo: '#FFE14D', acento: '#7B3FA0' },
  { id: 'pina', label: 'Piña', base: 'agua', color: '#FFF08A', fondo: '#FFF08A', acento: '#3FA34D' },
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
  { id: 'cereza', label: 'Cerezas', short: 'Cereza', color: '#C8102E', ink: '#FFFFFF' },
  { id: 'brownie', label: 'Brownie', short: 'Brownie', color: '#4A2412', ink: '#FFFFFF' },
  { id: 'barquillo', label: 'Barquillo', short: 'Barquillo', color: '#E8B26A', ink: '#3A1209' },
  { id: 'confites', label: 'Confites', short: 'Confites', color: '#FF7A1A', ink: '#3A1209' },
  { id: 'coco', label: 'Coco', short: 'Coco', color: '#F3EDE2', ink: '#3A1209' },
  { id: 'kiwi', label: 'Kiwi', short: 'Kiwi', color: '#8CCB5E', ink: '#3A1209' },
];

// Mermeladas (sirope que se derrama sobre el helado). Se elige una o ninguna.
export const mermeladas = [
  { id: 'chocolate', label: 'Chocolate', color: '#4A2412' },
  { id: 'caramelo', label: 'Caramelo', color: '#D9822B' },
  { id: 'fresa', label: 'Fresa', color: '#E8283C' },
  { id: 'pistacho', label: 'Pistacho', color: '#8CCB5E' },
  { id: 'chocolate-blanco', label: 'Chocolate blanco', color: '#FFF3DC' },
];

// Tamaños de vaso (menú final). Se paga por peso a precio.porOz.
export const tamanos = [
  {
    id: '8oz',
    name: '8 oz',
    text: 'Para un antojo rápido, con los sabores y toppings que quieras.',
    scale: 0.9,
  },
  {
    id: '12oz',
    name: '12 oz',
    text: 'Más espacio para combinar sabores y cubrirlo de toppings.',
    scale: 1.08,
    featured: true,
  },
];

// Barquillas (precio fijo, sin impuesto).
export const barquillas = [
  { id: 'jelly-cone', name: 'Jelly Cone', text: '1 sabor de helado + mermelada', price: 125 },
  { id: 'color-basket', name: 'Color Basket', text: '1 sabor + mermelada + 1 topping', price: 175 },
  { id: 'sweet-cup', name: 'Sweet Cup', text: '1 sabor + mermelada + 2 toppings', price: 165 },
  { id: 'bonito-soft', name: 'Bonito Soft', text: '2 sabores + mermelada + 2 toppings', price: 200 },
];

export const bebidas = [
  { id: 'malteada', name: 'Malteada', text: '12 oz', price: 250 },
  { id: 'refresco-400', name: 'Refresco', text: '400 ml', price: 50 },
  { id: 'refresco-20', name: 'Refresco', text: '20 oz', price: 60 },
  { id: 'agua', name: 'Agua', text: 'Botella', price: 25 },
];

// Promo de la película — página /promo/doomsday (versión final: banner estilo cómic)
export const promoDoomsday = {
  etiqueta: 'Promo de estreno',
  bajada: 'Después de la película, el helado va por nosotros.',
  gancho: 'Helado suave y cremoso, con los toppings que quieras.',
  ofertas: [
    {
      descuento: '10%',
      titulo: 'Trae tu taquilla',
      texto: 'de Doomsday después de ver la película.',
    },
    {
      descuento: '15%',
      titulo: 'Ven con tu coro',
      texto: 'de 3 o más después de la película, cada uno con su taquilla.',
    },
  ],
  vigencia: ['Válido solo durante el mes de diciembre.', 'Aplican ciertas restricciones.'],
  desde: 'A partir del 16 de diciembre',
  lugar: 'Plaza Internacional · 2do nivel · Módulo 208',
};

export const whatsappLink = (mensaje: string) =>
  negocio.whatsapp
    ? `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`
    : '#visitanos';
