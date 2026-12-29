# Blackjack-Game

Application web pour iPhone et Android : apprendre la stratégie de base du blackjack avec un coach qui corrige chaque choix. Elle s'installe sur l'écran d'accueil et marche hors ligne. Jetons fictifs uniquement ; la progression reste dans le téléphone.

- `source/modele.html` : l'application (c'est ce fichier qu'on modifie)
- `source/calcul.js` : le calcul exact des probabilités, sabot de 6 jeux (`cd source && node calcul.js` écrit `data.json`)
- `source/construire.js` : assemble `index.html` et `sw.js` (`node source/construire.js`)

La stratégie de base réduit les pertes, elle ne bat pas le casino. Joueurs Info Service (France) : 09 74 75 13 13.

Polices Figtree et Yeseva One sous licence OFL (`fonts/LICENSE`).
