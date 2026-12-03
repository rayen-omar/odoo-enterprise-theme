/** @odoo-module **/

import { Component, useExternalListener, useRef, useState } from "@odoo/owl";
import { useService } from "@web/core/utils/hooks";

/**
 * Normalize app icon data across Odoo 17, 18, and 19.
 * Odoo 17 provides raw base64 without the data URI prefix; 18/19 provide full data URIs.
 */
export function formatWebIconData(webIconData) {
    if (!webIconData || typeof webIconData !== "string") {
        return null;
    }
    const trimmed = webIconData.trim();
    if (!trimmed) {
        return null;
    }
    if (
        trimmed.startsWith("data:") ||
        trimmed.startsWith("/") ||
        trimmed.startsWith("http://") ||
        trimmed.startsWith("https://")
    ) {
        return trimmed;
    }
    const isSvg = trimmed.startsWith("PHN2") || trimmed.startsWith("PD94");
    return `data:${isSvg ? "image/svg+xml" : "image/png"};base64,${trimmed}`;
}

export function parseWebIcon(webIcon) {
    if (!webIcon || typeof webIcon !== "string") {
        return null;
    }
    const parts = webIcon.split(",");
    if (parts.length !== 3) {
        return null;
    }
    return {
        iconClass: parts[0].trim(),
        color: parts[1].trim() || "#FFFFFF",
        bg: parts[2].trim() || "#714B67",
    };
}

export class EnterpriseHomeMenu extends Component {
    static template = "odoo19_entreprise_theme.EnterpriseHomeMenu";
    static props = {
        onClose: Function,
    };

    setup() {
        this.menuService = useService("menu");
        this.searchInput = useRef("searchInput");
        this.state = useState({
            query: "",
            focusedIndex: 0,
        });

        useExternalListener(window, "keydown", this.onWindowKeydown);
    }

    get apps() {
        return this.menuService.getApps() || [];
    }

    get normalizedQuery() {
        return this.state.query.trim().toLowerCase();
    }

    get filteredApps() {
        const q = this.normalizedQuery;
        if (!q) {
            return this.apps;
        }
        return this.apps.filter((app) => (app.name || "").toLowerCase().includes(q));
    }

    get filteredMenuItems() {
        const q = this.normalizedQuery;
        if (!q) {
            return [];
        }
        const results = [];
        const allMenus = this.menuService.getAll() || [];
        const appMap = new Map(this.apps.map((a) => [a.id, a.name]));

        for (const menu of allMenus) {
            if (!menu || !menu.actionID || menu.id === "root" || appMap.has(menu.id)) {
                continue;
            }
            const appName = appMap.get(menu.appID) || "";
            const text = `${appName} ${menu.name || ""}`.toLowerCase();
            if (text.includes(q)) {
                results.push({
                    ...menu,
                    breadcrumb: appName ? `${appName} / ${menu.name}` : menu.name,
                });
            }
            if (results.length >= 10) {
                break;
            }
        }
        return results;
    }

    get totalItemsCount() {
        return this.filteredApps.length + this.filteredMenuItems.length;
    }

    getMenuHref(menu) {
        if (menu.actionPath) {
            return `/odoo/${menu.actionPath}`;
        }
        return `#menu_id=${menu.id}${menu.actionID ? "&action=" + menu.actionID : ""}`;
    }

    getAppIconSrc(app) {
        return formatWebIconData(app?.webIconData);
    }

    getFaIcon(app) {
        return parseWebIcon(app?.webIcon);
    }

    onSearchInput() {
        this.state.focusedIndex = 0;
    }

    clearSearch() {
        this.state.query = "";
        this.state.focusedIndex = 0;
    }

    async selectMenu(menu) {
        await this.menuService.selectMenu(menu);
        this.props.onClose();
    }

    onBackdropClick() {
        this.props.onClose();
    }

    onWindowKeydown(ev) {
        if (ev.defaultPrevented) {
            return;
        }
        if (ev.key === "Escape") {
            ev.preventDefault();
            ev.stopPropagation();
            if (this.state.query) {
                this.clearSearch();
            } else {
                this.props.onClose();
            }
            return;
        }

        const total = this.totalItemsCount;
        if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
            if (total > 0) {
                ev.preventDefault();
                this.state.focusedIndex = (this.state.focusedIndex + 1) % total;
            }
            return;
        }

        if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
            if (total > 0) {
                ev.preventDefault();
                this.state.focusedIndex = (this.state.focusedIndex - 1 + total) % total;
            }
            return;
        }

        if (ev.key === "Enter" && total > 0) {
            ev.preventDefault();
            const apps = this.filteredApps;
            const target =
                this.state.focusedIndex < apps.length
                    ? apps[this.state.focusedIndex]
                    : this.filteredMenuItems[this.state.focusedIndex - apps.length];
            if (target) {
                this.selectMenu(target);
            }
            return;
        }

        if (
            ev.key.length === 1 &&
            !ev.ctrlKey &&
            !ev.metaKey &&
            !ev.altKey &&
            document.activeElement !== this.searchInput.el
        ) {
            ev.preventDefault();
            this.state.query += ev.key;
            this.state.focusedIndex = 0;
            Promise.resolve().then(() => {
                if (this.searchInput.el) {
                    this.searchInput.el.focus();
                }
            });
        }
    }
}
