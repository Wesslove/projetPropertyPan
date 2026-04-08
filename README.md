# Projet Property Pane (SPFx)

WebPart SharePoint Framework (SPFx) de demonstration montrant comment configurer et utiliser un **Property Pane** pour piloter un composant React.

Le projet expose 2 proprietes configurables :
- `title` : texte affiche comme titre du composant
- `showEmail` : active/desactive l'affichage de l'email de l'utilisateur courant

Version SPFx utilisee : **1.21.1**

---

## Technologies

- SharePoint Framework (SPFx) `1.21.1`
- React `17`
- TypeScript `5.3.x`
- Gulp `4`
- Fluent UI `8`

---

## Prerequis

- Node.js : `>=22.14.0 <23.0.0`
- npm
- Un tenant Microsoft 365 / SharePoint Online
- Certificat de developpement local SPFx (genere automatiquement si besoin)

---

## Installation

Depuis la racine du projet :

```bash
npm install
```

---

## Lancer en local (Workbench SharePoint Online)

1. Demarrer le serveur de developpement :

```bash
gulp serve
```

2. Ouvrir la page de workbench configuree dans `config/serve.json` :
   `https://infotecline.sharepoint.com/sites/Web-IFT/_layouts/workbench.aspx`

3. Ajouter la WebPart **PropertyPaneDemo** sur la page.

4. Ouvrir le panneau de proprietes et tester :
   - `Title` pour changer le titre
   - `Show Email` pour afficher/masquer l'email utilisateur

---

## Scripts disponibles

- `npm run build` : bundle SPFx
- `npm run clean` : nettoyage du projet
- `npm test` : execution des tests (pipeline SPFx/Gulp)

---

## Structure du projet

- `src/webparts/propertyPaneDemo/PropertyPaneDemoWebPart.ts`  
  Classe principale de la WebPart et configuration du Property Pane.

- `src/webparts/propertyPaneDemo/components/PropertyPaneDemo.tsx`  
  Composant React affichant le titre et, optionnellement, l'email utilisateur.

- `src/webparts/propertyPaneDemo/components/IPropertyPaneDemoProps.ts`  
  Interface TypeScript des props React.

- `src/webparts/propertyPaneDemo/PropertyPaneDemoWebPart.manifest.json`  
  Manifest SPFx (alias, hote supporte, preconfiguration).

- `config/serve.json`  
  Parametres de lancement local (port, HTTPS, URL initiale).

---

## Fonctionnement du Property Pane

Dans `PropertyPaneDemoWebPart.ts`, la methode `getPropertyPaneConfiguration()` declare :

- `PropertyPaneTextField('title', ...)`
- `PropertyPaneToggle('showEmail', ...)`

Ces valeurs sont stockees dans `this.properties`, puis passees au composant React dans `render()`.

Le composant utilise ensuite `context.pageContext.user.email` pour recuperer l'email connecte si `showEmail` est actif.

---

## Build de production et packaging

Pour generer le package de deploiement SharePoint App Catalog :

```bash
gulp bundle --ship
gulp package-solution --ship
```

Le package `.sppkg` sera genere dans `sharepoint/solution/`.

---

## Deploiement

1. Televerser le fichier `.sppkg` dans l'App Catalog SharePoint.
2. Deployer l'application (tenant-wide ou site cible selon votre strategie).
3. Ajouter la WebPart sur une page SharePoint moderne.

---

## Ameliorations possibles

- Ajouter une propriete de description dans le Property Pane
- Ajouter une validation de saisie du titre
- Ajouter l'internationalisation des libelles (`en-us`, `fr-fr`)
- Ajouter des tests unitaires React

---

## References utiles

- [Documentation SPFx](https://learn.microsoft.com/sharepoint/dev/spfx/sharepoint-framework-overview)
- [Property Pane SPFx](https://learn.microsoft.com/sharepoint/dev/spfx/web-parts/basics/integrate-with-property-pane)
- [Developpement local SPFx](https://learn.microsoft.com/sharepoint/dev/spfx/set-up-your-development-environment)
