# -*- coding: utf-8 -*-
{
    "name": "Odoo Enterprise Theme",
    "summary": "Modern Odoo 19 Enterprise-inspired backend theme for Odoo 17, 18, and 19 Community with 6-column Home Menu and per-company background image",
    "description": """
Odoo Enterprise Theme (Universal 17 / 18 / 19 Community)
========================================================
Give your Odoo Community instance a clean, modern Odoo Enterprise interface with zero impact on business logic:
- Official Odoo Enterprise color palette (#714B67 & #017E84)
- Full-screen 6-column Home Menu with transparent top bar and instant keyboard search
- Customizable per-company Home Menu Background image from General Settings (up to 2560 px)
- Clean white navigation bar with active application icon
- Modernized login page
    """,
    "version": "18.0.5.3.0",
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
