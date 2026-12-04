<div align="center">
  <h1>Odoo Enterprise Theme Pro</h1>
  <p><strong>L'interface officielle Odoo 19 Enterprise pour Odoo 17, 18 &amp; 19 Community — avec Home Menu 6 colonnes et fond d'écran personnalisable par société.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Odoo-17%20%7C%2018%20%7C%2019%20Community-714B67?style=flat-square" alt="Odoo 17 18 19" />
    <img src="https://img.shields.io/badge/Version-5.3.0-017E84?style=flat-square" alt="Version 5.3.0" />
    <img src="https://img.shields.io/badge/Multi--Soci%C3%A9t%C3%A9-Home%20Menu%20Background-2563EB?style=flat-square" alt="Multi-Company Background" />
    <img src="https://img.shields.io/badge/Logique%20M%C3%A9tier-0%25%20Modifi%C3%A9e-22C55E?style=flat-square" alt="0% Business Impact" />
    <img src="https://img.shields.io/badge/Licence-LGPL--3-555555?style=flat-square" alt="LGPL-3" />
  </p>

  <img src="odoo19_entreprise_theme/static/description/screenshots/banner.png" alt="Odoo Enterprise Theme Pro — Odoo 17, 18 & 19 Community" width="100%" />
</div>

---

## Aperçu visuel

### 1. Page d'accueil plein écran (Home Menu 6 colonnes)
![Home Menu Odoo Enterprise](odoo19_entreprise_theme/static/description/screenshots/home_menu.png)

### 2. Home Menu avec fond d'écran personnalisé (rendu réel)
![Home Menu avec fond personnalisé](odoo19_entreprise_theme/static/description/screenshots/home_menu_custom_bg.png)

### 3. Recherche instantanée au clavier (applications & sous-menus)
![Recherche instantanée au clavier](odoo19_entreprise_theme/static/description/screenshots/home_menu_search.png)

### 4. Image de fond personnalisable par société (Paramètres)
![Réglage Home Menu Background](odoo19_entreprise_theme/static/description/screenshots/settings_background.png)

### 5. Vue Formulaire & Interface moderne (Ventes)
![Formulaire Ventes Odoo Enterprise](odoo19_entreprise_theme/static/description/screenshots/sales_form.png)

---

## Fonctionnalités principales

| Fonctionnalité | Détails |
| --- | --- |
| **Home Menu 6 colonnes** | Grille centrée responsive (6 / 4 / 3 colonnes), tuiles blanches arrondies, fond lavande Enterprise par défaut et barre supérieure transparente. |
| **Fond personnalisable par société** | Réglage **Home Menu Background** dans **Paramètres → Paramètres généraux → Sociétés** (une image par société, 2560 px max, contraste automatique des textes et icônes, retour instantané au fond Enterprise si vide). |
| **Recherche clavier instantanée** | Commencez à taper directement sur le Home Menu pour filtrer applications et sous-menus sans barre intrusive. |
| **Barre de navigation Enterprise** | Fond blanc épuré, icône de l'application active et palette officielle `#714B67` / `#017E84`. |
| **Universel Odoo 17 / 18 / 19** | Un seul module compatible sur les 3 versions (normalisation automatique des icônes base64/URI et des URLs). |
| **Zéro impact métier** | Aucun workflow modifié, désinstallation propre à tout moment. |

---

## Configuration du fond d'écran

1. Ouvrez **Paramètres → Paramètres généraux → Sociétés**.
2. Dans la section **Home Menu Background**, importez votre photo *(jusqu'à 2560 px, redimensionnement automatique)*.
3. Cliquez sur **Enregistrer** puis ouvrez le **Home Menu** (`Alt + H` ou bouton 9 points) : votre fond s'applique immédiatement avec contraste automatique des libellés.
4. Pour revenir au fond Enterprise d'origine, effacez simplement l'image et enregistrez.

---

## Raccourcis clavier

| Touche | Action |
| :--- | :--- |
| `Alt + H` | Ouvrir / fermer le Home Menu |
| `A – Z` | Rechercher une application ou un sous-menu |
| `↑` `↓` `←` `→` | Naviguer dans la grille et les résultats |
| `Entrée` | Ouvrir l'élément sélectionné |
| `Échap` | Effacer la recherche ou fermer le Home Menu |

---

## Guide d'installation rapide

### Méthode 1 — Importer le fichier `.zip` (le plus simple)

1. **Téléchargez le fichier `.zip`** du module (`odoo19_entreprise_theme.zip`).
2. **Activez le Mode Développeur** (*Paramètres → Activer le mode développeur*).
3. **Allez dans `Apps`**, puis cliquez sur **`Importer un module`** dans la barre de menu en haut *(entouré en rouge ci-dessous)*.
4. Cliquez sur **Charger votre fichier**, sélectionnez le fichier **`.zip`** du module puis cliquez sur **Installer** *(puis rafraîchissez la page avec `Ctrl + Shift + R`)*.

![Importer un module dans Apps](odoo19_entreprise_theme/static/description/screenshots/install_import_module.png)

> 🎉🎊🥳 **Félicitations ! Vous avez maintenant le thème Odoo Enterprise dans votre version Odoo Community !** ✨🚀

### Méthode 2 — Via `addons_path` (serveur / Git)

```bash
git clone https://github.com/rayen-omar/odoo-enterprise-theme.git odoo19_entreprise_theme
```

1. Placez `odoo19_entreprise_theme` dans votre dossier `addons_path` et redémarrez Odoo.
2. Activez le **Mode Développeur** → **Apps** → **Mettre à jour la liste des Apps**.
3. Recherchez **Odoo 19 Entreprise Theme** et cliquez sur **Activer**.

```bash
# Mise à jour en ligne de commande
odoo-bin -c /chemin/vers/odoo.conf -d <nom_base> -u odoo19_entreprise_theme --stop-after-init
```

---

## Architecture du module

```text
odoo19_entreprise_theme/
├── __init__.py
├── __manifest__.py
├── README.md
├── models/
│   ├── __init__.py
│   ├── res_company.py                  # Champ home_menu_background_image (2560 px max) & URL cache-busted
│   └── res_config_settings.py          # Exposition dans Paramètres généraux -> Sociétés
├── views/
│   └── res_config_settings_views.xml   # Bloc Home Menu Background avec aperçu 16:9
└── static/
    ├── description/
    │   ├── icon.png
    │   ├── index.html
    │   └── screenshots/
    │       ├── banner.png
    │       ├── home_menu.png
    │       ├── home_menu_custom_bg.png
    │       ├── home_menu_search.png
    │       ├── settings_background.png
    │       ├── sales_form.png
    │       ├── install_import_module.png
    │       └── benamor_logo.png
    └── src/
        ├── components/home_menu/
        │   ├── home_menu.js
        │   └── home_menu.xml
        ├── scss/
        │   ├── primary_variables.scss
        │   ├── backend_theme.scss
        │   ├── home_menu.scss
        │   └── login_theme.scss
        └── webclient/
            ├── navbar_patch.js
            └── navbar_patch.xml
```

---

## Compatibilité & Licence

- **Versions supportées** : Odoo `17.0`, `18.0` et `19.0` Community
- **Dépendances** : `web`, `base_setup`
- **Auteur** : BenAmorErp Solutions — [www.benamor.tech](https://www.benamor.tech)
- **Licence** : `LGPL-3`

---

## Contact & Support

<p align="center">
  <img src="odoo19_entreprise_theme/static/description/screenshots/benamor_logo.png" alt="BenAmorErp Solutions" width="180" />
</p>

<p align="center">
  <strong>BenAmorErp Solutions</strong><br/>
  🌐 Site web : <a href="https://www.benamor.tech">www.benamor.tech</a><br/>
  💬 WhatsApp : <a href="https://wa.me/21695129848">+216 95 129 848</a> (<code>95129848</code>)
</p>
