// Raccourcit les gros résultats d'outils avant l'envoi à Qwen, sinon un seul fichier de données remplit sa mémoire
// (16 384 tokens) et la conversation reste bloquée. L'historique affiché n'est pas modifié. Copie de .pi/agent/extensions/limite.ts, plus stricte.
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent"

const MAX_TOKENS = 3000

// Qwen compte environ un token par chiffre ou signe, et un pour 4 lettres.
const cout = (c: string) => (/[\p{L}\s]/u.test(c) ? 0.25 : 1)

export function raccourcir(texte: string, max = MAX_TOKENS): string {
  let total = 0, fin = 0
  for (const c of texte) {
    total += cout(c)
    if (total > max) break
    fin += c.length
  }
  if (fin >= texte.length) return texte
  const ligne = texte.lastIndexOf("\n", fin)
  if (ligne > fin / 2) fin = ligne // couper entre deux lignes quand c'est possible
  const debut = texte.slice(0, fin)
  return `${debut}\n\n[Résultat coupé : ${debut.split("\n").length} lignes montrées, le reste est trop gros pour ta mémoire. ` +
    `Fichier de données : n'essaie pas de le relire, charge-le depuis le code. Fichier de code : lis la suite avec offset et limit.]`
}

export default function (pi: ExtensionAPI) {
  pi.on("context", async (event) => ({
    messages: event.messages.map((m) =>
      m.role !== "toolResult" ? m : {
        ...m,
        content: m.content.map((b) => (b.type === "text" ? { ...b, text: raccourcir(b.text) } : b)),
      }),
  }))
}
