// Configuración central del sitio. Cambia aquí los datos de contacto reales.
export const SITE = {
  name: 'Dr. InmunoLab',
  tagline: 'Nuestra experiencia a tu servicio',
  description:
    'Laboratorio clínico con tecnología de punta. Resultados confiables, rápidos y en línea.',
  // Teléfono en formato internacional sin signos para los enlaces wa.me
  whatsapp: '51999000111',
  phoneDisplay: '+51 999 000 111',
  email: 'contacto@drinmunolab.com',
  address: 'Av. La Salud 123, Lima, Perú',
  hours: 'Lun a Sáb: 6:30 a.m. – 8:00 p.m.',
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com',
  },
}

// Construye un enlace de WhatsApp con mensaje pre-llenado.
export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}

// Helper para rutas de assets respetando el base de Vite (GitHub Pages).
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\//, '')}`
}
