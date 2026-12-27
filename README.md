# Majorel Apps

Site vitrine statique pour les applications Android de Julien Majorel. Le catalogue est issu du profil Google Play relevé le 27 décembre 2026 ; les visuels sont enregistrés dans `assets/apps/` au format WebP. Vérifiez régulièrement la liste et les fiches : Google Play peut varier selon le pays ou l’appareil.

## Tester localement

À la racine du projet, exécuter `python -m http.server 8000`, puis ouvrir <http://localhost:8000/>. Le chargement du JSON nécessite HTTP : ne pas ouvrir directement `index.html` en `file://`. Aucun outil de compilation ni serveur de production n’est nécessaire.

## Publier sur GitHub Pages

1. Créer un dépôt GitHub et y envoyer les fichiers sur la branche `main`.
2. Dans **Settings > Pages > Build and deployment**, choisir **GitHub Actions**. Le workflow `.github/workflows/pages.yml` déploie automatiquement chaque modification de `main`.
3. L’adresse sera `https://UTILISATEUR.github.io/DEPOT/`, ou `https://UTILISATEUR.github.io/` pour un dépôt nommé `UTILISATEUR.github.io`. Les chemins du site sont relatifs. Le workflow génère `sitemap.xml` et `robots.txt` avec cette adresse. Pour un domaine personnalisé, adapter `scripts/prepare_pages.py` et configurer le domaine dans GitHub Pages ; contrôler également les URL Open Graph après publication.
4. Activer HTTPS et vérifier le site publié. Les fichiers de vérification Google placés à la racine sont inclus dans le déploiement.

## Mettre à jour le catalogue

Modifier `data/apps.json`. Pour chaque application, conserver un `id` Google Play et un `slug` uniques, le nom exact, la catégorie, le résumé, la description, le chemin de l’icône, les chemins des captures et le lien Play. Ajouter les images optimisées dans `assets/apps/<slug>/`. Vérifier les droits et la fiche source ; ne pas inventer de caractéristiques. Créer aussi `confidentialite/<slug>/index.html`, ajouter son lien dans `confidentialite/index.html`, puis fournir une politique validée. Les adresses existantes doivent rester stables. Tester les filtres et la fiche avant publication.

## Points à valider avant utilisation officielle

- Compléter les mentions légales selon votre situation et votre hébergeur, puis les faire vérifier si nécessaire.
- Chaque page de confidentialité est un emplacement réservé, **pas une politique prête à soumettre**. Établir et valider pour chaque application les données traitées, finalités, services tiers, conservation, droits et contacts. Les liens externes repris des fiches Play doivent aussi être vérifiés. Ne remplacer une URL existante dans Play Console qu’une fois la nouvelle politique complète et accessible publiquement.
- Identifier les applications permettant la création de compte et les obligations applicables. Créer pour chacune une page de demande de suppression avec procédure réelle, données supprimées ou conservées et délais vérifiés ; l’espace `suppression-compte/` est une amorce, pas une procédure complète.
- Vérifier les descriptions, les liens, les captures et l’accessibilité après chaque mise à jour.

## Google Search Console

Après déploiement, ajouter une propriété correspondant à l’URL complète du site, avec le chemin du dépôt. Choisir la vérification par fichier HTML ; télécharger le fichier fourni par Google, le placer **à la racine** du dépôt sans le modifier, puis publier. Vérifier que son URL publique est accessible directement avant de lancer la validation. Le conserver ensuite dans le dépôt. Soumettre l’URL publique de `sitemap.xml` dans Search Console. Une propriété de domaine utilise une autre méthode de vérification, généralement DNS.

## Google Play Console

Dans les paramètres du compte développeur, renseigner l’URL publique du site et suivre les indications de vérification de Play Console et de Search Console pour le compte Google concerné. Dans chaque fiche d’application, utiliser une URL publique et permanente de politique **uniquement après rédaction et validation**. Pour les applications concernées, renseigner également l’URL de suppression de compte conformément aux consignes affichées dans Play Console. Les interfaces et exigences Google évoluent : vérifier les consignes en vigueur lors de la publication.

## Organisation

`index.html` : vitrine ; `assets/` : styles, interactions et images ; `data/apps.json` : catalogue ; `mentions-legales/`, `confidentialite/`, `suppression-compte/` : pages dédiées ; `scripts/` et `.github/workflows/` : préparation et déploiement. Les pages juridiques provisoires portent `noindex` et sont exclues du sitemap jusqu’à validation.
