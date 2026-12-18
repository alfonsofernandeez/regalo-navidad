// Todo el texto del quiz vive aquí para poder retocarlo fácilmente.

export type SantaPose = 'talk' | 'ring' | 'phone' | 'shout'

export interface SantaLine {
  pose: SantaPose
  text: string
  big?: boolean
}

export interface GiftOption {
  id: string
  label: string
  emoji: string
  theme: string
  correct?: boolean
  /** Lo que dice Papá Noel si se falla */
  nope?: string
  side: 'left' | 'right'
}

export const GIFTS: GiftOption[] = [
  {
    id: 'rap',
    label: 'Entradas festival de rap',
    emoji: '🎤',
    theme: 'card-rap',
    side: 'left',
    nope: 'Frío, frío… nada de rimas este año 🎧',
  },
  {
    id: 'lego',
    label: 'Set de Lego',
    emoji: '🧱',
    theme: 'card-lego',
    side: 'right',
    nope: 'Pieza equivocada 🧩 ¡Prueba otra vez!',
  },
  { id: 'viaje', label: 'Un viaje', emoji: '✈️', theme: 'card-trip', side: 'left', correct: true },
  {
    id: 'curro',
    label: 'Un trabajo estable',
    emoji: '💼',
    theme: 'card-job',
    side: 'right',
    nope: 'Eso lo vas a conseguir tú sola, reina 💅',
  },
]

export interface Destination {
  id: string
  label: string
  theme: string
  side: 'left' | 'right'
  correct?: boolean
  lines: SantaLine[]
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'usa',
    label: 'EE. UU.',
    theme: 'card-usa',
    side: 'left',
    lines: [
      {
        pose: 'talk',
        text: '¿¡Estás loca!? ¿¡Sabes que ahora revisan los móviles en el aeropuerto, no!? Ni de coña nos dejan pasar… 📱🛂',
      },
    ],
  },
  {
    id: 'china',
    label: 'China',
    theme: 'card-china',
    side: 'right',
    lines: [{ pose: 'talk', text: 'Al final sí que va a ser verdad que eres roja ☭' }],
  },
  {
    id: 'israel',
    label: 'Israel',
    theme: 'card-israel',
    side: 'left',
    lines: [
      { pose: 'talk', text: '¿Para congeniar con el nuevo Gobierno de España? Vaya, vaya… 🤨' },
    ],
  },
  {
    id: 'portugal',
    label: 'Portugal',
    theme: 'card-portugal',
    side: 'right',
    correct: true,
    lines: [
      { pose: 'talk', text: '¡El tieso de tu novio te lleva a Portugal, efectivamente! 🇵🇹' },
      { pose: 'ring', text: '📞 ¡Ring, ring! ¡Ring, ring!' },
      { pose: 'phone', text: '¿Cómo? ¿A dónde dices? ¿Pero eso dónde carajo está?' },
      { pose: 'phone', text: '¿En medio del Atlántico? ¿Pero ahí qué se ha perdido?' },
      {
        pose: 'talk',
        text: 'Perdona, guapa… Parece que el tío se anima y resulta que al final os vais…',
      },
      { pose: 'shout', text: '¡A LAS ISLAS AZORES!', big: true },
    ],
  },
]

export const FINAL_WHEN = {
  title: '¿Cuándo?',
  highlight: 'En mayo, a ser posible.',
  text: 'Tu novio ha decidido consultar contigo la fecha antes de coger nada…',
}

export const FINAL_INFO = [
  { icon: '🗓️', title: '5 – 7 días', text: 'El viaje será de entre 5 y 7 días, dependiendo de las conexiones aéreas.' },
  { icon: '🌿', title: 'Isla de Flores', text: 'Visitaremos la isla de Flores, la más bonita del archipiélago a nivel naturaleza.' },
  { icon: '💸', title: 'Todo pagado', text: 'Se cubren todos los gastos: vuelos, hotel/apartamento y coche en la isla.' },
  { icon: '🥾', title: 'Permiso total', text: 'Se da total permiso para machacar a base de rutas al pringado de tu novio.' },
]
