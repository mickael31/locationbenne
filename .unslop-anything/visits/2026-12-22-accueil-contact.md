# Location Benne Occitanie — passe de finition accueil / contact

Méthode : revue et traitement léger inspirés du guide public [Unslop Anything](https://github.com/erkamyaman/unslop-anything/blob/main/skills/unslop-anything/SKILL.md), appliqués manuellement. Aucun script tiers, hook ou installation de skill ; aucune nouvelle dépendance du site.

## Diagnostic et direction

Le site possède déjà une identité (logo, photographie de benne, palette noir / or, typographies). À 375 × 667, le CTA d’appel validé au lot précédent se terminait à y=700 px : il fallait défiler malgré sa priorité. Le large H1, l'encart de preuves avant les actions et les espacements augmentaient le coût d'accès. Le fond à halo et le bouton surélevé sont des ornements dispensables. Conserver l’identité, les contenus, les destinations, le formulaire, la navigation et toutes les URL ; simplifier les surfaces et renforcer l’usage à un pouce.

## Changements

- Ordre de lecture : introduction, appel / devis / bennes, puis preuves. Pas de suppression de contenu source ni de changement de lien.
- CTA principal sur toute la largeur sur téléphone, deux actions secondaires en grille, libellés lisibles et bordures explicites ; hauteur de l'appel au moins 48 px sur mobile.
- Surface d'accueil unie et boutons plus sobres, sans remplacer la palette ; hauteur du bandeau Contact réduite sur mobile.
- Pas de changement de formulaire, de données, de tracking, de tarifs, de promesse de délai ou de SEO. Aucun appel ni formulaire réellement envoyé.

## Vérification

Le test de régression de l'ordre des actions échoue avant le changement et passe après. `npm test` (build + suite complète) : 58/58 tests réussis.

Navigateur Chromium, rendu construit localement, viewport 320, 375, 768, 1280 et 1920 px, 667 px de hauteur sur téléphone et 900 px sur les autres. Vérification du numéro `tel:+33679984126`, navigation accueil → contact, présence de 7 champs dont 6 obligatoires, aucun débordement horizontal et contrôle du premier focus au clavier. Position verticale du bord inférieur du bouton principal, avant/après en pixels :

| Largeur | Avant | Après |
|---|---:|---:|
| 320 | 725 | 538 |
| 375 | 700 | 491 |
| 768 | 658 | 541 |
| 1280 | 791 | 677 |
| 1920 | 894 | 778 |

Le bouton est maintenant entier dans l'écran initial 375 × 667, avec 209 px de gain. Captures avant/après conservées pour revue. Pas de preuve de hausse des contacts : à mesurer en situation réelle. Non vérifiés : appareil iOS/Android physique, lecteur d’écran réel, réseau mobile réel, performance Core Web Vitals, mode sombre imposé et zoom 200 % natif (le reflow 320px est seulement un contrôle complémentaire). Détecteur Unslop externe non exécuté ; revue manuelle. Ne pas fusionner ce lot de design tant que le déploiement du correctif précédent n'a pas été résolu ou qu'une décision de publication n'est pas prise.
