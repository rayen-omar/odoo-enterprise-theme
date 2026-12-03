# Odoo 19 Entreprise Theme (`odoo19_entreprise_theme`)

[![Odoo](https://img.shields.io/badge/Odoo-17.0%20%7C%2018.0%20%7C%2019.0%20Community-714B67?style=flat-square)](https://www.odoo.com)
[![Version](https://img.shields.io/badge/Version-5.2.0-017E84?style=flat-square)](#journal-des-versions)
[![License](https://img.shields.io/badge/Licence-LGPL--3-blue?style=flat-square)](#licence)
[![Impact](https://img.shields.io/badge/Impact%20M%C3%A9tier-0%25%20(UI%20Pure)-22C55E?style=flat-square)](#garantie-zéro-impact-métier)

Thème d'interface backend professionnel inspiré d'**Odoo 19 Enterprise**, conçu comme un **module unique universel** 100 % compatible avec **Odoo 17, Odoo 18 et Odoo 19 Community**.

---

## Sommaire

- [Aperçu & Points forts](#aperçu--points-forts)
- [Matrice de compatibilité](#matrice-de-compatibilité)
- [Raccourcis clavier](#raccourcis-clavier)
- [Installation](#installation)
- [Architecture du module](#architecture-du-module)
- [Personnalisation rapide](#personnalisation-rapide)
- [Garantie zéro impact métier](#garantie-zéro-impact-métier)
- [Journal des versions](#journal-des-versions)
- [Licence](#licence)

---

## Aperçu & Points forts

| Fonctionnalité | Description |
| :--- | :--- |
| **Home Menu Enterprise 6 colonnes** | Page d'accueil plein écran fidèle à Odoo 19 Enterprise : fond géométrique lavande doux à faisceaux diagonaux, grille responsive (6 / 4 / 3 colonnes) et tuiles blanches carrées arrondies (`66×66px`). |
| **Barre supérieure transparente** | Lorsque le Home Menu est ouvert, la barre de navigation devient transparente et laisse le systray (Messages, Activités, Société, Profil) parfaitement visible et cliquable en haut à droite. |
| **Recherche instantanée discrète** | Aucune barre encombrante par défaut : il suffit de taper au clavier pour filtrer immédiatement vos applications et tous vos sous-menus. |
| **Palette officielle Enterprise** | Variables SCSS préchargées (`#714B67` aubergine principal et `#017E84` turquoise d'action) harmonisées dans toute l'interface, les boutons, onglets et badges. |
| **Icône d'application active** | Affiche automatiquement l'icône de l'application courante dans la barre supérieure, avec normalisation automatique des icônes base64 entre Odoo 17, 18 et 19. |
| **Page de connexion modernisée** | Carte de connexion épurée sur fond dégradé doux cohérent avec la charte Enterprise. |

---

## Matrice de compatibilité

Un **seul et même package** fonctionne sans modification sur les trois générations d'Odoo Community :

| Version Odoo | Statut | Spécificités gérées automatiquement |
| :--- | :---: | :--- |
| **Odoo 17.0 Community** | Supporté | Normalisation `formatWebIconData()` (base64 brut → `data:image/...`), liens `#menu_id=...&action=...`, XPath universel `web.NavBar`. |
| **Odoo 18.0 Community** | Supporté | Icônes URI natives, routes `/odoo/...`, gestion `isScopedApp` et responsive `ui.isSmall`. |
| **Odoo 19.0 Community** | Supporté | Intégration complète native Odoo 19 (`web._assets_primary_variables`, `web.assets_backend`, `web.assets_frontend`). |

---

## Raccourcis clavier

| Raccourci | Action |
| :--- | :--- |
| `Alt + H` | Ouvrir ou fermer le Home Menu |
| `A – Z` *(sur le Home Menu)* | Démarrer la recherche instantanée (applications + sous-menus) |
| `↑` `↓` `←` `→` | Naviguer dans les résultats |
| `Entrée` | Ouvrir l'application ou le sous-menu sélectionné |
| `Échap` | Effacer la recherche en cours, ou fermer le Home Menu |

---

## Installation

### Méthode 1 — Déploiement serveur classique (`addons_path`)

1. Copiez le dossier `odoo19_entreprise_theme` dans votre répertoire `addons_path` (ex. `C:\custom_addons` ou `/opt/odoo/custom-addons`).
2. Redémarrez votre service Odoo.
3. Activez le **Mode Développeur** (*Paramètres → Activer le mode développeur*).
4. Allez dans **Applications → Mettre à jour la liste des applications**.
5. Recherchez **`Odoo 19 Entreprise Theme`** et cliquez sur **Activer**.
6. Rafraîchissez le navigateur (`Ctrl + Shift + R`).

### Méthode 2 — Import direct en ZIP (sans redémarrer le serveur)

Parce que ce module est **100 % interface pure** (aucun modèle Python), il peut être installé directement depuis l'interface Odoo :

1. Compressez le dossier `odoo19_entreprise_theme/` au format `.zip` (sans `__pycache__`).
2. Dans Odoo (Mode Développeur activé), ouvrez **Applications → Importer un module**.
3. Sélectionnez `odoo19_entreprise_theme.zip` et cliquez sur **Importer le module**.
4. Faites `Ctrl + Shift + R`.

---

## Architecture du module

```text
odoo19_entreprise_theme/
├── __init__.py                                      # Vide (0 modèle Python, 100 % UI)
├── __manifest__.py                                  # Manifeste universel v5.2.0 (dépendance unique : web)
├── README.md                                        # Documentation technique et utilisateur
└── static/
    ├── description/
    │   ├── icon.png                                 # Icône vectorielle 256x256 PNG transparente
    │   └── index.html                               # Fiche de présentation Apps Store / Odoo
    └── src/
        ├── components/
        │   └── home_menu/
        │       ├── home_menu.js                     # Composant OWL Home Menu + formatWebIconData()
        │       └── home_menu.xml                    # Template QWeb grille 6 colonnes + recherche clavier
        ├── scss/
        │   ├── primary_variables.scss               # Palette officielle Enterprise (#714B67 & #017E84)
        │   ├── backend_theme.scss                   # Barre supérieure, transparence Home Menu, polish UI
        │   ├── home_menu.scss                       # Fond géométrique diagonal + tuiles 66x66px
        │   └── login_theme.scss                     # Styling moderne de la page de connexion
        └── webclient/
            ├── navbar_patch.js                      # Patch OWL minimal de web.NavBar
            └── navbar_patch.xml                     # XPath universel compatible Odoo 17 / 18 / 19
```

---

## Personnalisation rapide

- **Couleurs de marque** : modifiez `$o-enterprise-color` et `$o-enterprise-action-color` dans `static/src/scss/primary_variables.scss`.
- **Arrière-plan du Home Menu** : ajustez le dégradé ou remplacez-le par une image dans `.o_ent_home_menu` (`static/src/scss/home_menu.scss`).
- **Taille des icônes** : ajustez `.o_ent_app_icon_box` (`width` / `height`, `66px` par défaut) dans `static/src/scss/home_menu.scss`.

---

## Garantie zéro impact métier

- **0 modèle Python** et **0 table / colonne SQL** ajoutée.
- **0 contrôleur HTTP**, **0 règle d'accès** et **0 vue métier** (Ventes, Facturation, Achats, Stock, Comptabilité…) modifiée.
- La navigation s'appuie exclusivement sur le service natif `menuService.selectMenu(menu)`.
- Désinstallation 100 % propre à tout moment sans aucune trace résiduelle en base.

---

## Journal des versions

### `5.2.0`
- Ajout de `formatWebIconData()` et `parseWebIcon()` pour normaliser les icônes base64 brutes d'Odoo 17 avec les URI d'Odoo 18 et 19.
- Harmonisation des badges de notifications (`$o-navbar-badge-color: #FFFFFF`) et des sélecteurs systray sur Odoo 17, 18 et 19.
- Nouvelle icône professionnelle `256×256` PNG transparente au style géométrique officiel Odoo 19.

### `5.1.0`
- Unification en un seul module universel compatible Odoo 17, 18 et 19 via XPath commun sur `web.NavBar`.

### `5.0.0`
- Refonte fidèle au Home Menu officiel Odoo 19 Enterprise (grille 6 colonnes, barre supérieure transparente `z-index: 1040`, recherche masquée jusqu'à la saisie clavier).

---

## Licence

Distribué sous licence **LGPL-3**.
