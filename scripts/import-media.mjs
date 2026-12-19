// Exécuter uniquement sur le serveur avec SUPABASE_SERVICE_ROLE_KEY en variable privée.
// node scripts/import-media.mjs --check   (vérification locale sans connexion)
// node scripts/import-media.mjs           (import sans écrasement puis contrôle public)
import { createClient } from '@supabase/supabase-js'
import { readdir, readFile } from 'node:fs/promises'

const project = 'https://fbslsxzirjpyzgqbdkfe.supabase.co'
const assets = []
for (const folder of ['soins', 'greffe']) {
  const dir = new URL('../public/' + folder + '/', import.meta.url)
  for (const file of await readdir(dir, { withFileTypes: true })) {
    if (!file.isFile() || !/^[a-z0-9-]+\.webp$/.test(file.name)) continue
    const bytes = await readFile(new URL(file.name, dir))
    if (bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.toString('ascii', 8, 12) !== 'WEBP') {
      throw new Error('WebP invalide ' + file.name)
    }
    assets.push({ path: 'v3/' + folder + '/' + file.name, bytes })
  }
}
console.log(assets.length, 'WebP', assets.reduce((n, file) => n + file.bytes.length, 0), 'octets')
if (process.argv.includes('--check')) process.exit(0)
const key = process.env.SUPABASE_SERVICE_ROLE_KEY
if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY absente de l’environnement serveur')
const storage = createClient(project, key, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
}).storage.from('Images')

for (const { path, bytes } of assets) {
  const { error } = await storage.upload(path, bytes, {
    contentType: 'image/webp', upsert: false, cacheControl: '2592000',
  })
  if (error && !/already exists|duplicate/i.test(error.message)) throw new Error('Échec de l’import de ' + path)
  const { data: { publicUrl } } = storage.getPublicUrl(path)
  const response = await fetch(publicUrl)
  if (!response.ok || !response.headers.get('content-type')?.startsWith('image/webp') ||
      !Buffer.from(await response.arrayBuffer()).equals(bytes)) {
    throw new Error('Vérification publique impossible pour ' + path)
  }
  console.log('Vérifié', path)
}
console.log('NEXT_PUBLIC_MEDIA_ROOT=' + project + '/storage/v1/object/public/Images/v3')
