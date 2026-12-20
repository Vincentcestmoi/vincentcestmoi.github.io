// Typographie française : espace fine insécable avant ; : ! ? » et après «,
// pour qu'un « : » ne se retrouve jamais seul en début de ligne.
const NNBSP = '\u202f';

/** Corrige les espaces d'une chaîne de texte. */
export function typo(s) {
  return s
    .replace(/[ \u00a0]([;:!?»])/g, `${NNBSP}$1`)
    .replace(/«[ \u00a0]/g, `«${NNBSP}`);
}

const SKIP = new Set(['code', 'pre', 'script', 'style', 'kbd']);

/** Plugin hast pour Sätteri (processeur Markdown d'Astro) : applique typo() au texte rendu. */
export const typoPlugin = {
  name: 'typo-fr',
  text(node, ctx) {
    for (let p = ctx.parent(node); p; p = ctx.parent(p)) {
      if (p.type === 'element' && SKIP.has(p.tagName)) return;
    }
    const value = typo(node.value);
    if (value !== node.value) ctx.setField(node, 'value', value);
  },
  // HTML brut écrit dans le Markdown (chapitres) : seulement le texte entre les balises.
  raw(node, ctx) {
    if (/<(pre|code|script|style)\b/i.test(node.value)) return;
    const value = node.value.replace(/>([^<]+)</g, (_, t) => `>${typo(t)}<`);
    if (value !== node.value) ctx.setField(node, 'value', value);
  },
};
