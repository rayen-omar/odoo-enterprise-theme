# -*- coding: utf-8 -*-
{
    "name": "Odoo 19 Entreprise Theme",
    "summary": "Thème d'interface universel Odoo Enterprise compatible Odoo 17, 18 et 19 (Home Menu 6 colonnes et barre épurée)",
    "description": """
Odoo 19 Entreprise Theme (Universel 17 / 18 / 19)
=================================================
Thème d'interface pur inspiré d'Odoo 19 Enterprise, 100 % compatible Odoo 17, 18 et 19 Community (aucune logique métier modifiée) :
- Palette officielle Odoo Enterprise (#714B67 & #017E84)
- Home Menu minimaliste 6 colonnes avec fond géométrique doux et barre supérieure transparente
- Recherche instantanée discrète au clavier (applications et sous-menus)
- Barre de navigation claire avec icône de l'application active
- Page de connexion modernisée
    """,
    "version": "5.3.0",
    "category": "Themes/Backend",
    "author": "BenAmorErp Solutions",
    "website": "https://www.benamor.tech",
    "license": "LGPL-3",
    "images": [
        "static/description/screenshots/banner.png",
    ],
    "depends": [
        "web",
        "base_setup",
    ],
    "data": [
        "views/res_config_settings_views.xml",
    ],
    "assets": {
        "web._assets_primary_variables": [
            (
                "prepend",
                "odoo19_entreprise_theme/static/src/scss/primary_variables.scss",
            ),
        ],
        "web.assets_backend": [
            "odoo19_entreprise_theme/static/src/scss/backend_theme.scss",
            "odoo19_entreprise_theme/static/src/scss/home_menu.scss",
            "odoo19_entreprise_theme/static/src/components/home_menu/home_menu.xml",
            "odoo19_entreprise_theme/static/src/components/home_menu/home_menu.js",
            "odoo19_entreprise_theme/static/src/webclient/navbar_patch.xml",
            "odoo19_entreprise_theme/static/src/webclient/navbar_patch.js",
        ],
        "web.assets_frontend": [
            "odoo19_entreprise_theme/static/src/scss/login_theme.scss",
        ],
    },
    "installable": True,
    "application": True,
    "auto_install": False,
}
