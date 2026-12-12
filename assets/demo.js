(() => {
    const showNotice = (message) => {
        let notice = document.querySelector(".demo-notice");
        if (!notice) {
            notice = document.createElement("div");
            notice.className = "demo-notice";
            notice.setAttribute("role", "status");
            document.body.appendChild(notice);
        }
        notice.textContent = message;
        notice.classList.add("is-visible");
        window.setTimeout(() => notice.classList.remove("is-visible"), 3200);
    };

    const sidebar = document.querySelector("#portal-side-navigation");
    const sidebarToggle = document.querySelector(".sidebar-toggle-burger button[aria-controls='portal-side-navigation']");
    if (sidebar && sidebarToggle) {
        const scrim = document.querySelector(".sidebar-scrim");
        const mobile = window.matchMedia("(max-width: 767.98px)");
        let opened = !mobile.matches && !sidebar.classList.contains("toggled-small");

        const setSidebarOpen = (isOpen) => {
            opened = isOpen;
            sidebar.classList.toggle("toggled-small", !opened);
            sidebarToggle.setAttribute("aria-expanded", String(opened));
            sidebarToggle.classList.toggle("opened", opened);
            scrim?.classList.toggle("is-visible", opened && mobile.matches);
        };

        setSidebarOpen(opened);
        sidebarToggle.addEventListener("click", () => setSidebarOpen(!opened));
        document.querySelector(".sidebar-toggler button")?.addEventListener("click", () => setSidebarOpen(!opened));
        scrim?.addEventListener("click", () => setSidebarOpen(false));
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && opened && mobile.matches) {
                setSidebarOpen(false);
            }
        });

        const handleBreakpointChange = () => setSidebarOpen(!mobile.matches);
        if (typeof mobile.addEventListener === "function") {
            mobile.addEventListener("change", handleBreakpointChange);
        } else {
            mobile.addListener(handleBreakpointChange);
        }
    }

    document.addEventListener("submit", (event) => {
        if (event.target.matches("form")) {
            event.preventDefault();
            showNotice("This is a demo. Changes are not saved.");
        }
    });

    document.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-toggle='modal'], [data-bs-toggle='modal']");
        if (trigger) {
            const selector = trigger.getAttribute("data-target") || trigger.getAttribute("data-bs-target");
            const modal = selector && document.querySelector(selector);
            if (modal) {
                modal.style.display = "block";
                modal.classList.add("show");
                modal.setAttribute("aria-modal", "true");
                modal.removeAttribute("aria-hidden");
            }
        }

        const close = event.target.closest("[data-dismiss='modal'], [data-bs-dismiss='modal'], .close");
        if (close) {
            const modal = close.closest(".modal") || document.querySelector(".modal.show");
            if (modal) {
                modal.classList.remove("show");
                modal.style.display = "none";
                modal.setAttribute("aria-hidden", "true");
            }
        }

        const demoTab = event.target.closest("[data-demo-tab]");
        if (demoTab) {
            event.preventDefault();
            const group = demoTab.closest("[data-demo-tab-group]");
            const nav = demoTab.closest("nav.alpine-tabs");
            if (group && nav) {
                const selected = demoTab.dataset.demoTab;
                group.querySelectorAll("[data-demo-tab-panel]").forEach((panel) => {
                    panel.hidden = panel.dataset.demoTabPanel !== selected;
                });
                nav.querySelectorAll("[data-demo-tab]").forEach((link) => {
                    const active = link === demoTab;
                    link.classList.toggle("active", active);
                    link.setAttribute("aria-selected", String(active));
                });
            }
            return;
        }

        const tab = event.target.closest("[data-toggle='tab'], [data-bs-toggle='tab']");
        if (tab) {
            const target = tab.getAttribute("data-target") || tab.getAttribute("data-bs-target") || tab.getAttribute("href");
            if (target && target.startsWith("#")) {
                const panel = document.querySelector(target);
                if (panel) {
                    const container = tab.closest(".nav, [role='tablist']");
                    container?.querySelectorAll(".active").forEach((item) => item.classList.remove("active"));
                    tab.classList.add("active");
                    panel.parentElement?.querySelectorAll(".tab-pane").forEach((item) => item.classList.remove("active", "show"));
                    panel.classList.add("active", "show");
                }
            }
        }
    });

    document.addEventListener("input", (event) => {
        if (!event.target.matches("input[type='search'], input[data-demo-filter]")) {
            return;
        }
        const table = event.target.closest("form, .card, main")?.querySelector("table");
        if (!table) {
            return;
        }
        const needle = event.target.value.trim().toLowerCase();
        table.querySelectorAll("tbody tr").forEach((row) => {
            row.hidden = needle !== "" && !row.textContent.toLowerCase().includes(needle);
        });
    });

    const gallerySearch = document.querySelector(".screen-search input");
    if (gallerySearch) {
        gallerySearch.addEventListener("input", () => {
            const needle = gallerySearch.value.trim().toLowerCase();
            const cards = [...document.querySelectorAll(".screen-card")];
            let visible = 0;
            cards.forEach((card) => {
                const match = card.dataset.search.includes(needle);
                card.hidden = !match;
                visible += Number(match);
            });
            const empty = document.querySelector(".empty-state");
            if (empty) {
                empty.hidden = visible > 0;
            }
        });
    }

    document.querySelectorAll(".demo-disabled-link").forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            showNotice("That destination is outside this screen-by-screen demo.");
        });
    });
})();