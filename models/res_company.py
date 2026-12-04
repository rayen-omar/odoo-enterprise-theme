# -*- coding: utf-8 -*-

from odoo import api, fields, models


class ResCompany(models.Model):
    _inherit = "res.company"

    home_menu_background_image = fields.Image(
        string="Home Menu Background",
        max_width=2560,
        max_height=2560,
        help=(
            "The picture behind the apps of the home menu (2560 px at most). "
            "Empty: the theme's own backdrop."
        ),
    )

    @api.model
    def get_home_menu_background_url(self, company_id=None):
        """Return a cache-busted URL for the company's home menu background, or False if empty.

        Compatible across Odoo 17, 18, and 19.
        """
        company = (
            self.sudo().browse(int(company_id))
            if company_id
            else self.env.company.sudo()
        )
        if not company.exists() or not company.home_menu_background_image:
            return False
        unique = int(company.write_date.timestamp()) if company.write_date else 0
        return f"/web/image/res.company/{company.id}/home_menu_background_image?unique={unique}"
