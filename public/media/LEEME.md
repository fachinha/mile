# Archivos multimedia

Poné acá tus fotos, videos y audio **con exactamente estos nombres** (o cambiá las rutas en `src/content/`).
Mientras falte un archivo, la página muestra un recuadro "pendiente" con el nombre que espera.

## fotos/
| Archivo | Dónde aparece |
|---|---|
| portada.jpg | Portada (vertical, 4:5 ideal) |
| dia1-01.jpg … dia1-04.jpg | Día 1 · primeros momentos |
| dia2-poster.jpg | Día 2 · portada del video |
| dia3-01.jpg … dia3-06.jpg | Día 3 · galería de recuerdos |
| dia3-juego-03.jpg | Día 3 · foto de la pregunta 3 del juego |
| dia3-poster.jpg | Día 3 · portada del video recopilatorio |
| dia7-poster.jpg | Día 7 · portada del video |
| dia7-especial.jpg | Día 7 · la foto especial |

## videos/
| Archivo | Dónde aparece |
|---|---|
| dia2-video.mp4 | Día 2 · tu video de bienvenida |
| dia3-recopilatorio.mp4 | Día 3 · recopilatorio de viajes |
| dia7-video.mp4 | Día 7 · video final |

MP4 (H.264), vertical 1080×1920 o 720×1280, idealmente **menos de 25 MB** cada uno
(Cloudflare Pages no acepta archivos de más de 25 MB). Si un video pesa más,
comprimilo con HandBrake (preset "Fast 720p30") o subilo a YouTube como
**no listado** y usá `embed: 'https://youtu.be/...'` en lugar de `src`.

## audio/
| Archivo | Dónde aparece |
|---|---|
| nuestra-cancion.mp3 | Música de fondo (botón arriba a la derecha) |
