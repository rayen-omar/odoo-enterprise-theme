# -*- coding: utf-8 -*-

from odoo import fields, models


class ResConfigSettings(models.TransientModel):
    _inherit = "res.config.settings"

    home_menu_background_image = fields.Image(
        related="company_id.home_menu_background_image",
        readonly=False,
        string="Home Menu Background",
    )
