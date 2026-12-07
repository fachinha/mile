# Nuestro pequeño universo

Calendario de aniversario de 7 días (7 al 13 de diciembre) para Mile.
React + TypeScript + Vite + Tailwind CSS + Framer Motion. Web estática, lista para Cloudflare Pages.

## Cómo correrlo

```bash
npm install
npm run dev        # abre http://localhost:5173 (y en tu red local, para probar en el celular)
```

### Probar cualquier día antes de tiempo (solo en desarrollo)

Agregá `?fecha=` a la URL:

- `http://localhost:5173/?fecha=2026-12-07`  → como si fuera el día 1
- `http://localhost:5173/?fecha=2026-12-13`  → todos desbloqueados
- `http://localhost:5173/?fecha=2026-12-08T19:59` → un minuto antes de que llegue

Esto **no funciona en la versión publicada**: ahí manda la fecha real.
Para "olvidar" qué días ya abriste mientras probás, borrá los datos del sitio en el navegador
(o abrí una ventana de incógnito).

## Dónde se edita el contenido

Todo está en `src/content/`. No hace falta tocar nada más.

| Archivo | Qué tiene |
|---|---|
| `general.ts` | Nombres, portada, dedicatoria, hora de regreso, música, mensaje secreto, frases de Pupilo, frase final |
| `calendario.ts` | Fecha, título y adelanto de cada uno de los 7 días |
| `dias/dia1.ts` … `dias/dia7.ts` | Cartas, fotos, videos, juego, pistas, razones, sueños, vale |

Todo lo que empieza con **✎** es un texto de ejemplo para reemplazar.
Las fotos/videos/audio van en `public/media/` — ver `public/media/LEEME.md` con la lista de nombres.

Para achicar fotos pesadas: copialas a `media-originales/fotos/` y corré `npm run optimizar`.

## Publicar en Cloudflare Pages

1. Subí esta carpeta a un repo de GitHub (privado).
2. En Cloudflare → Workers & Pages → Create → Pages → conectar el repo.
3. Configuración: **Framework preset** `Vite` · **Build command** `npm run build` · **Output** `dist`.
4. Listo. Cada `git push` vuelve a publicar.

(También podés subir la carpeta `dist/` a mano con "Upload assets".)

## Detalles de funcionamiento

- **Desbloqueo por fecha de Argentina (UTC-3):** cada día se abre a las 00:00 hora argentina, sin
  importar la zona horaria del celular.
- **No se puede adelantar cambiando la hora del celular:** al entrar, la página pide la hora al
  servidor de Cloudflare y corrige el reloj del dispositivo. Si no hay internet, usa la hora del celular.
- **El contenido de cada día se descarga por separado** y solo cuando ese día está desbloqueado.
  Escribir `#dia-6` en la URL no abre un día bloqueado.
  (Ojo: es una web estática, así que alguien con conocimientos técnicos podría leer los archivos;
  para ella, desde el celular, no hay forma práctica de espiar.)
- **La música nunca arranca sola**: solo con el botón de arriba a la derecha. Se pausa al dar play a un video.
- Se recuerda (en su celular) qué días abrió, los papelitos leídos, las pistas abiertas y los sueños cumplidos.

## Sorpresas escondidas

- Tocar la foto de portada la da vuelta (tiene un mensaje atrás → `portada.dorsoFoto`).
- Tocar el título 7 veces seguidas muestra un mensaje secreto (`secretoTitulo`).
- Desde el día 4, Pupilo espía desde el costado del calendario y habla si lo tocan.
- Los días bloqueados responden con frases distintas si los tocan.

## Estructura

```
src/
  content/          ← TODO el contenido editable
  components/
    home/           portada, cuenta regresiva, botón de música
    calendar/       calendario, puertas, animaciones de apertura, Pupilo
    days/           una experiencia por día (Dia1…Dia7)
    final/          pantalla final
    ui/             carta con sobre, polaroid, galería, video, modal, partículas…
  lib/              fecha argentina + hora del servidor, música, guardado local
  hooks/
public/media/       fotos, videos y audio
```
