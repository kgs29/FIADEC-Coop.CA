# Thème saisonnier de Noël — FIADEC Coop CA

## Fonctionnement

Le thème de Noël est automatiquement activé du **1er au 31 décembre inclus**, selon la date locale du navigateur du visiteur. Il se désactive à partir du **1er janvier** et se réactivera automatiquement en décembre de l'année suivante.

Le site vérifie la date au chargement, au retour sur l'onglet et périodiquement. Un visiteur qui laisse le site ouvert pendant le passage au mois de janvier voit donc le thème se désactiver sans devoir recharger la page.

Les pages de connexion et de réinitialisation de mot de passe ne reçoivent pas les décorations publiques.

## Éléments saisonniers

- Un bonnet de Père Noël en SVG est superposé au logo FIADEC dans l'en-tête et le pied de page. Le fichier original du logo n'est pas modifié.
- Des flocons discrets traversent l'écran sans intercepter les clics ni bloquer les éléments interactifs.
- Une guirlande lumineuse discrète souligne l'en-tête.
- Le pied de page reçoit un léger accent rouge, doré et vert, tout en conservant la palette institutionnelle.
- Les animations sont désactivées lorsque le visiteur a activé la préférence système de réduction des animations.

## Fichiers concernés

- `src/app/web/layout.tsx` : contrôle automatique de la période et activation des décorations sur le site public.
- `src/components/custum/ChristmasEffects.tsx` : calcul de la période, flocons, halos et scintillements.
- `src/components/custum/ChristmasLogo.tsx` : logo FIADEC avec bonnet optionnel.
- `src/components/custum/Header.tsx` : bonnet et guirlande sur l'en-tête.
- `src/components/custum/Footer.tsx` : bonnet et accent décoratif dans le pied de page.
- `src/app/globals.css` : styles et animations saisonniers.
- `src/app/web/news/ActualitesPage.tsx` : actualité de l’Assemblée générale de Fongo Tongo et affichage de l’affiche fournie.
- `public/web-site/assemblee-generale-fongo-tongo-2026.jpeg` : affiche fournie par le client.
- `src/locale/fr.json` et `src/locale/en.json` : textes de la page Actualités et message saisonnier en français et en anglais.
- `src/components/custum/ChristmasEffects.test.tsx` : tests des dates de début et de fin de période.
- `src/app/web/news/ActualitesPage.test.tsx` : contrôle de la présence de l’actualité et de son affiche.

Aucune dépendance npm supplémentaire n'est nécessaire.

## Vérification locale

Depuis la racine du projet :

```bash
npm run test:unit -- src/components/custum/ChristmasEffects.test.tsx
npx tsc --noEmit
npm run test:unit -- src/app/web/news/ActualitesPage.test.tsx
```

Pour vérifier visuellement la période de Noël hors décembre, il est possible de tester temporairement la fonction `isChristmasPeriod` avec une date de décembre, sans modifier les dates du système de production.
