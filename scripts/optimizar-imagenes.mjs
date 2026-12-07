/**
 * Optimiza las fotos antes de subirlas.
 *
 *   1. Poné tus fotos originales (pesadas) en  media-originales/fotos/
 *      con el MISMO nombre que figura en el contenido (ej: dia1-01.jpg).
 *   2. Ejecutá:  npm run optimizar
 *   3. Se guardan livianas en  public/media/fotos/  (máx. 1600 px, JPG calidad 80).
 *
 * La carpeta media-originales/ no se sube a Git (está en .gitignore).
 */
import { readdir, mkdir, stat } from 'node:fs/promises'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const ORIGEN = 'media-originales/fotos'
const DESTINO = 'public/media/fotos'
const MAX = 1600

await mkdir(ORIGEN, { recursive: true })
await mkdir(DESTINO, { recursive: true })
const archivos = (await readdir(ORIGEN)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f))

if (archivos.length === 0) {
  console.log(`No hay fotos en ${ORIGEN}/. Copiá ahí tus originales y volvé a correr el comando.`)
  process.exit(0)
}

for (const f of archivos) {
  const { name } = parse(f)
  const salida = join(DESTINO, `${name}.jpg`)
  const antes = (await stat(join(ORIGEN, f))).size
  await sharp(join(ORIGEN, f))
    .rotate()
    .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(salida)
  const despues = (await stat(salida)).size
  console.log(`✓ ${f}  ${(antes / 1024).toFixed(0)} KB → ${(despues / 1024).toFixed(0)} KB`)
}
console.log('\nListo. Las fotos optimizadas están en public/media/fotos/')
