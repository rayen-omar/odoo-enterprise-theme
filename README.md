<div align="center">
  <img src="static/description/screenshots/banner.jpg" alt="Odoo Enterprise Theme — The Enterprise look on Community" width="100%" />

  <h1>Odoo Enterprise Theme</h1>
  <p><strong>Thème backend moderne style Odoo 19 Enterprise — compatible Odoo 17, 18 &amp; 19 Community.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Odoo-17%20%7C%2018%20%7C%2019%20Community-714B67?style=flat-square" alt="Odoo 17 18 19" />
    <img src="https://img.shields.io/badge/Version-5.3.0-017E84?style=flat-square" alt="Version 5.3.0" />
    <img src="https://img.shields.io/badge/Licence-LGPL--3-blue?style=flat-square" alt="LGPL-3" />
    <img src="https://img.shields.io/badge/Logique%20M%C3%A9tier-0%25%20Modifi%C3%A9e-22C55E?style=flat-square" alt="0% Business Impact" />
  </p>
</div>

---

## Aperçu

### Page d'accueil (Home Menu plein écran 6 colonnes)
![Home Menu Odoo Enterprise](static/description/screenshots/home_menu.jpg)

### Barre supérieure épurée & Vue Kanban (CRM)
![Vue CRM Pipeline](static/description/screenshots/crm_pipeline.jpg)

### Fond d'écran personnalisable par société (Paramètres)
![Réglage Home Menu Background](static/description/screenshots/settings_background.jpg)

---

## Fonctionnalités

- **Home Menu style Odoo 19 Enterprise** : grille centrée 6 colonnes (responsive tablette & mobile), tuiles blanches arrondies, fond géométrique doux et barre supérieure transparente.
- **Image de fond personnalisable par société** : choisissez votre photo dans **Paramètres → Paramètres généraux → Sociétés → Home Menu Background** (2560 px max, contraste automatique des textes/icônes, retour au fond Enterprise par défaut si vide).
- **Recherche clavier instantanée** : commencez à taper directement sur la page d'accueil pour filtrer vos applications et sous-menus.
- **Barre de navigation épurée** : palette officielle Enterprise (`#714B67` et `#017E84`) et icône de l'application active dans la barre du haut.
- **Un seul module pour Odoo 17, 18 et 19** : gestion automatique des différences d'icônes (base64 / URI) et d'URLs entre les 3 versions, sans modifier aucune logique métier.

---

## Raccourcis clavier

| Touche | Action |
| :--- | :--- |
| `Alt + H` | Ouvrir / fermer la page d'accueil |
| `A – Z` | Rechercher une application ou un menu |
| `↑` `↓` `←` `→` | Naviguer dans les résultats |
| `Entrée` | Ouvrir l'élément sélectionné |
| `Échap` | Effacer la recherche ou fermer |

---

## Installation

### Option 1 — Via `addons_path` (recommandé)

```bash
git clone https://github.com/rayen-omar/odoo-enterprise-theme.git odoo19_entreprise_theme
```

1. Placez `odoo19_entreprise_theme` dans votre dossier `addons_path` et redémarrez Odoo.
2. Activez le **Mode Développeur** → **Applications** → **Mettre à jour la liste des applications**.
3. Recherchez **Odoo 19 Entreprise Theme** et cliquez sur **Activer**.

### Option 2 — Import ZIP

1. Téléchargez le dépôt en `.zip` (ou compressez le dossier `odoo19_entreprise_theme`).
2. Dans Odoo (Mode Développeur) : **Applications → Importer un module**.
3. Rafraîchissez le navigateur (`Ctrl + Shift + R`).

---

## Compatibilité & Licence

- **Versions supportées** : Odoo `17.0`, `18.0` et `19.0` Community
- **Dépendances** : `web`, `base_setup`
- **Licence** : `LGPL-3`
