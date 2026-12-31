# BotPR

Un petit bot Python qui cherche un bug simple dans [chainladder-python](https://github.com/casact/chainladder-python) (actuariat ; avant le 2026-12-31 : yfinance), le fait corriger par Pi avec Qwen sur ce PC, vérifie le résultat, puis publie une PR **seulement si tu tapes `oui`**.

## Lancer

Il faut Windows, Python, Git, `gh` (connecté à ton compte), Docker Desktop et Ollama. Dans `config.json`, mets ton fork et le nom de tes modèles Ollama ; les modèles sont aussi à déclarer dans `docker/models.json`.

1. Ouvre Docker Desktop et Ollama, branche le PC et ferme les applis lourdes (Qwen prend environ 17 Go).
2. La première fois, construis les conteneurs, dans cet ordre : `docker build -t bot-pr docker` puis `docker build -t bot-pr-chainladder docker/chainladder`
3. Dans ce dossier :

```powershell
python bot.py --dry-run
```

`--dry-run` fait tout sauf publier. Sans cette option, le bot peut publier après ton « oui ». `--issue 1784` saute le choix.

## Ce qu'il fait

1. Il lit les règles du projet et s'arrête si le code fait par IA est interdit. Avec `--dry-run`, il prévient mais continue, car rien n'est publié.
   **Pour chainladder, une vraie PR est bloquée** : la charte permet l'IA si on la déclare, mais demande aussi de dire que la PR n'est pas générée par IA.
2. Il propose 5 bugs sans personne assignée ni PR liée (ouverte, acceptée ou refusée). Lis les commentaires de l'issue avant de choisir : le comportement est parfois voulu.
3. Pi écrit un test et une correction dans un conteneur : pas d'Internet, pas d'identifiant, seulement une copie du projet.
4. Il vérifie que le nouveau test échoue avant et passe après, et qu'aucun autre test ne casse. Deux essais au maximum.
   Si la puce graphique plante, il continue avec `modele_secours` (le même Qwen sur le processeur, plus lent). Après 60 minutes, il arrête Pi mais vérifie quand même ce qui est fait.
5. Il montre le diff, les tests et l'explication de Pi.
6. **Tu écris toi-même** le titre et le message de la PR en anglais, puis tu tapes `oui`.

## Fichiers

- `config.json` : dépôt, fichiers de règles à lire, modèle, minutes par issue, PR par jour.
- `historique.json` : les issues déjà traitées.
- `travaux/issue-N/` : diff, résultats des tests et journal de Pi.

`historique.json` et `travaux/` sont créés par le bot et restent sur le PC (`.gitignore`).

## Limites

- Les tests qui demandent Internet échouent avant comme après : ils ne sont donc pas vérifiés. Les notebooks et les exemples de la documentation de chainladder ne sont pas lancés.
- Le fork de chainladder-python n'existe pas encore sur ton compte : il faudra le créer avant une vraie PR.
- « Les plus simples » est un classement par mots-clés : lis l'issue et son dernier commentaire avant de choisir.
- Qwen a 16 384 tokens de contexte (réglage de l'appli Ollama) : au-delà, la mémoire du PC est pleine. Dans `docker/models.json`, le contexte est écrit 4 096 plus haut que le vrai, car Pi retire toujours 4 096 tokens de sécurité : sans ça, il coupe Qwen au milieu d'un fichier.
- `LLAMA_ARG_CACHE_RAM=0` (variable Windows) empêche Ollama de garder jusqu'à 8 Go d'anciens textes en mémoire.
- Pi peut se tromper. Ne publie que ce que tu comprends.

Tests du bot : `python -m unittest`
