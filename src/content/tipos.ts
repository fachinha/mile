/**
 * Tipos del contenido. No hace falta tocar este archivo para cambiar textos,
 * fotos o videos: eso se edita en `general.ts`, `calendario.ts` y `dias/*.ts`.
 */

/** Ruta a un archivo dentro de /public (ej: "/media/fotos/portada.jpg") o URL externa. */
export type Ruta = string

export interface Foto {
  src: Ruta
  /** Texto alternativo (accesibilidad). */
  alt?: string
  /** Texto corto que aparece escrito a mano debajo de la Polaroid. */
  pie?: string
  /** Historia más larga que aparece al tocar la foto. */
  anecdota?: string
  /** Fecha o lugar, aparece chiquito arriba de la anécdota. */
  fecha?: string
}

export interface Video {
  /** Archivo MP4 en /public/media/videos (recomendado). */
  src?: Ruta
  /** Alternativa: link de YouTube (no listado) o Google Drive. Si está `src`, se usa `src`. */
  embed?: string
  /** Imagen que se ve antes de darle play. */
  poster?: Ruta
  titulo?: string
  duracion?: string
}

export interface Carta {
  saludo: string
  parrafos: string[]
  despedida: string
  firma: string
  posdata?: string
}

export interface Cancion {
  titulo: string
  artista: string
  /** Link a Spotify / YouTube / Apple Music. */
  url?: string
}

/** Tipo de animación que se reproduce al abrir cada día. */
export type Apertura = 'sobre' | 'avion' | 'polaroid' | 'huella' | 'frasco' | 'brujula' | 'estrella'

export interface DiaMeta {
  numero: number
  /** Fecha en formato AAAA-MM-DD (hora de Argentina). Se desbloquea a las 00:00 de ese día. */
  fecha: string
  titulo: string
  /** Frase corta que aparece en la tarjeta una vez desbloqueada. */
  bajada: string
  /** Pequeño adelanto misterioso que se ve con el día todavía bloqueado (no revela nada). */
  adelanto: string
  apertura: Apertura
}

export interface HitoLineaDeTiempo {
  fecha: string
  titulo: string
  texto: string
}

export interface PreguntaJuego {
  pregunta: string
  foto?: Foto
  opciones: string[]
  /** Índice (empezando en 0) de la opción correcta. */
  correcta: number
  /** Lo que aparece después de responder: el recuerdo detrás de la pregunta. */
  recuerdo: string
}

export interface Pista {
  titulo: string
  texto: string
  /** Detalle opcional chiquito al pie (ej: "Tip: mirá hacia arriba"). */
  ayuda?: string
}

export interface Sueno {
  id: string
  texto: string
  detalle?: string
}

export interface GrupoSuenos {
  titulo: string
  icono: 'lugares' | 'experiencias' | 'pendientes'
  items: Sueno[]
}

export interface FotoRecap {
  src: Ruta
  /** AAAA-MM-DD */
  fecha: string
  /** Frase corta opcional que aparece sobre la foto. */
  texto?: string
  /** Fecha especial, aparece como etiqueta dorada (ej: "Tu cumple"). */
  evento?: string
  /** Lugar, si no es Bariloche (ej: "Cataratas del Iguazú"). */
  lugar?: string
}

export interface VideoRecap {
  /** MP4 en /public/media/videos */
  src: Ruta
  /** Imagen de portada (primer cuadro del video). */
  poster?: Ruta
  /** AAAA-MM-DD */
  fecha: string
  evento?: string
  lugar?: string
}
