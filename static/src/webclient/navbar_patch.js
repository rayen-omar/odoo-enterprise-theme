/** @odoo-module **/

import { onWillUnmount, useState } from "@odoo/owl";
import { patch } from "@web/core/utils/patch";
import { NavBar } from "@web/webclient/navbar/navbar";
import {
    EnterpriseHomeMenu,
    formatWebIconData,
} from "@odoo19_entreprise_theme/components/home_menu/home_menu";

patch(NavBar, {
    components: {
        ...NavBar.components,
        EnterpriseHomeMenu,
    },
});

patch(NavBar.prototype, {
    setup() {
        super.setup(...arguments);
        this.enterpriseState = useState({
            homeMenuOpen: false,
        });

        const closeOnAppChange = () => {
            this.enterpriseState.homeMenuOpen = false;
        };
        this.env.bus.addEventListener("MENUS:APP-CHANGED", closeOnAppChange);
        onWillUnmount(() => {
            this.env.bus.removeEventListener("MENUS:APP-CHANGED", closeOnAppChange);
        });
    },

    get currentAppIconSrc() {
        return formatWebIconData(this.currentApp?.webIconData);
    },

    toggleEnterpriseHomeMenu() {
        this.enterpriseState.homeMenuOpen = !this.enterpriseState.homeMenuOpen;
    },

    closeEnterpriseHomeMenu() {
        this.enterpriseState.homeMenuOpen = false;
    },
});
