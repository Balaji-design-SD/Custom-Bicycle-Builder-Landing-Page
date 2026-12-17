"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const ANALYTICS_MESSAGE = "[Analytics] User interacted with Custom Bicycle Builder Landing Page";

    const Catalog = window.AuroraCatalog;
    const Validation = window.AuroraValidation;
    const Storage = window.AuroraStorage;

    if (!Catalog || !Validation || !Storage) {
        console.error("Required application modules failed to load.");
        return;
    }
    const loadingIndicator = document.getElementById("loading-indicator");
    const loadingMessage = document.getElementById("loading-message");
    const navToggle = document.getElementById("nav-toggle");
    const primaryNav = document.getElementById("primary-nav");
    const navLinks = document.querySelectorAll(".nav-link");
    const modelSearchInput = document.getElementById("model-search");
    const categoryFilterSelect = document.getElementById("category-filter");
    const clearSearchBtn = document.getElementById("clear-search-btn");
    const modelResults = document.getElementById("model-results");
    const activeModelName = document.getElementById("active-model-name");
    const frameSizeSelect = document.getElementById("option-frame-size");
    const frameColorSelect = document.getElementById("option-frame-color");
    const drivetrainSelect = document.getElementById("option-drivetrain");
    const wheelsetSelect = document.getElementById("option-wheelset");
    const saddleSelect = document.getElementById("option-saddle");
    const brakesSelect = document.getElementById("option-brakes");
    const accessoriesList = document.getElementById("accessories-list");
    const frameEngravingInput = document.getElementById("frame-engraving");
    const resetBuilderBtn = document.getElementById("reset-builder-btn");
    const liveSpecContent = document.getElementById("live-spec-content");
    const orderForm = document.getElementById("order-form");
    const formStatusBanner = document.getElementById("form-status-banner");
    const customerNameInput = document.getElementById("customer-name");
    const customerEmailInput = document.getElementById("customer-email");
    const customerPhoneInput = document.getElementById("customer-phone");
    const showroomBranchSelect = document.getElementById("showroom-branch");
    const orderNotesInput = document.getElementById("order-notes");
    const orderConfirmation = document.getElementById("order-confirmation");
    const savedOrdersList = document.getElementById("saved-orders-list");
    const savedCountSpan = document.getElementById("saved-count");
    const clearSavedBtn = document.getElementById("clear-saved-btn");
    const state = {
        selectedModel: Catalog.models[0] || null,
        searchQuery: "",
        categoryFilter: "all",
        configuration: {
            frameSize: Catalog.frameSizes[1].name,
            frameColor: Catalog.frameColors[0].name,
            drivetrain: Catalog.drivetrains[1].name,
            wheelset: Catalog.wheelsets[0].name,
            saddle: Catalog.saddles[0].name,
            brakes: Catalog.brakes[0].name,
            accessories: [],
            engraving: ""
        }
    };
    let searchDebounceTimer = null;
    function createEl(tag, text, className) {
        const el = document.createElement(tag);
        if (text !== undefined && text !== null) {
            el.textContent = text;
        }
        if (className) {
            el.className = className;
        }
        return el;
    }
    function formatCurrency(amount) {
        return "₹" + Number(amount).toLocaleString("en-IN");
    }
    function logAnalytics() {
        console.log(ANALYTICS_MESSAGE);
    }
    function showLoading(message) {
        if (loadingMessage) {
            loadingMessage.textContent = message || "Processing request...";
        }
        if (loadingIndicator) {
            loadingIndicator.hidden = false;
        }
    }
    function hideLoading() {
        if (loadingIndicator) {
            loadingIndicator.hidden = true;
        }
    }
    function waitAsync(ms) {
        return new Promise(resolve => {
            setTimeout(resolve, ms);
        });
    }
    function findOptionPrice(list, name) {
        const found = list.find(item => item.name === name);
        return found ? found.price : 0;
    }
    function calculateTotal() {
        if (!state.selectedModel) {
            return 0;
        }
        const cfg = state.configuration;
        let total = state.selectedModel.basePrice
            + findOptionPrice(Catalog.frameSizes, cfg.frameSize)
            + findOptionPrice(Catalog.frameColors, cfg.frameColor)
            + findOptionPrice(Catalog.drivetrains, cfg.drivetrain)
            + findOptionPrice(Catalog.wheelsets, cfg.wheelset)
            + findOptionPrice(Catalog.saddles, cfg.saddle)
            + findOptionPrice(Catalog.brakes, cfg.brakes);
        cfg.accessories.forEach(accName => {
            total += findOptionPrice(Catalog.accessories, accName);
        });
        return total;
    }
    function closeMobileNav() {
        if (!primaryNav || !navToggle) return;
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
    }
    if (navToggle && primaryNav) {
        navToggle.addEventListener("click", () => {
            const isOpen = primaryNav.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                closeMobileNav();
            });
        });
        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
                closeMobileNav();
                navToggle.focus();
            }
        });
    }
    function populateSelect(selectEl, options, selectedValue) {
        if (!selectEl) return;
        selectEl.replaceChildren();
        options.forEach(option => {
            const opt = document.createElement("option");
            opt.value = option.name;
            opt.textContent = option.price > 0
                ? `${option.name} (+${formatCurrency(option.price)})`
                : `${option.name} (Included)`;
            opt.selected = option.name === selectedValue;
            selectEl.appendChild(opt);
        });
    }
    function renderAccessoriesCheckboxes() {
        if (!accessoriesList) return;
        accessoriesList.replaceChildren();

        Catalog.accessories.forEach(acc => {
            const label = createEl("label", "", "checkbox-item");
            label.htmlFor = acc.id;

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.id = acc.id;
            checkbox.value = acc.name;
            checkbox.checked = state.configuration.accessories.includes(acc.name);

            checkbox.addEventListener("change", () => {
                if (checkbox.checked) {
                    if (!state.configuration.accessories.includes(acc.name)) {
                        state.configuration.accessories.push(acc.name);
                    }
                } else {
                    state.configuration.accessories = state.configuration.accessories.filter(
                        item => item !== acc.name
                    );
                }
                renderLiveSpec();
            });

            const textSpan = createEl(
                "span",
                `${acc.name} (+${formatCurrency(acc.price)})`
            );

            label.append(checkbox, textSpan);
            accessoriesList.appendChild(label);
        });
    }

    function initializeBuilderControls() {
        populateSelect(frameSizeSelect, Catalog.frameSizes, state.configuration.frameSize);
        populateSelect(frameColorSelect, Catalog.frameColors, state.configuration.frameColor);
        populateSelect(drivetrainSelect, Catalog.drivetrains, state.configuration.drivetrain);
        populateSelect(wheelsetSelect, Catalog.wheelsets, state.configuration.wheelset);
        populateSelect(saddleSelect, Catalog.saddles, state.configuration.saddle);
        populateSelect(brakesSelect, Catalog.brakes, state.configuration.brakes);
        renderAccessoriesCheckboxes();
    }

    // Model Search & Filtering
    function getFilteredModels() {
        const query = state.searchQuery.toLowerCase();
        const category = state.categoryFilter;

        return Catalog.models.filter(model => {
            const matchesCategory = category === "all" || model.category === category;
            if (!matchesCategory) return false;

            if (!query) return true;
            const searchable = `${model.name} ${model.category} ${model.material} ${model.description}`.toLowerCase();
            return searchable.includes(query);
        });
    }

    function renderModels() {
        if (!modelResults) return;
        modelResults.replaceChildren();

        const filtered = getFilteredModels();

        if (filtered.length === 0) {
            modelResults.appendChild(createEl("p", "No data found", "empty-message"));
            return;
        }

        filtered.forEach(model => {
            const isSelected = state.selectedModel && state.selectedModel.id === model.id;
            const card = createEl("article", "", isSelected ? "model-card is-selected" : "model-card");

            const top = createEl("div", "");
            const meta = createEl("div", "", "model-meta");
            meta.append(
                createEl("span", model.category, "model-category"),
                createEl("span", model.weight, "model-weight")
            );

            const title = createEl("h3", model.name);
            const material = createEl("p", `Frame: ${model.material}`, "model-description");
            const desc = createEl("p", model.description, "model-description");

            top.append(meta, title, material, desc);

            const bottom = createEl("div", "");
            const price = createEl("p", `Base Price: ${formatCurrency(model.basePrice)}`, "model-price");

            const selectBtn = createEl(
                "button",
                isSelected ? "Selected Model" : "Select Model",
                isSelected ? "btn btn-selected" : "btn btn-outline"
            );
            selectBtn.type = "button";
            selectBtn.setAttribute("aria-pressed", String(isSelected));
            selectBtn.setAttribute(
                "aria-label",
                isSelected ? `Selected Model: ${model.name}` : `Select Model: ${model.name}`
            );

            selectBtn.addEventListener("click", () => {
                state.selectedModel = model;
                renderModels();
                renderLiveSpec();
                logAnalytics();
            });

            bottom.append(price, selectBtn);
            bottom.style.display = "flex";
            bottom.style.flexDirection = "column";
            bottom.style.gap = "12px";

            card.append(top, bottom);
            modelResults.appendChild(card);
        });
    }

    async function handleSearchFilterChange() {
        state.searchQuery = Validation.sanitizeInput(modelSearchInput ? modelSearchInput.value : "");
        state.categoryFilter = categoryFilterSelect ? categoryFilterSelect.value : "all";

        if (modelResults) {
            modelResults.setAttribute("aria-busy", "true");
        }
        showLoading("Filtering bicycle catalog...");
        await waitAsync(220);
        renderModels();
        hideLoading();
        if (modelResults) {
            modelResults.setAttribute("aria-busy", "false");
        }
    }

    function renderLiveSpec() {
        if (!liveSpecContent) return;
        liveSpecContent.replaceChildren();

        if (activeModelName) {
            activeModelName.textContent = state.selectedModel
                ? `${state.selectedModel.name} (${formatCurrency(state.selectedModel.basePrice)})`
                : "None selected";
        }

        if (!state.selectedModel) {
            liveSpecContent.appendChild(createEl("p", "No data found", "empty-message"));
            return;
        }

        const cfg = state.configuration;
        const rows = [
            ["Base Model", state.selectedModel.name],
            ["Frame Size", cfg.frameSize],
            ["Frame Color", cfg.frameColor],
            ["Drivetrain", cfg.drivetrain],
            ["Wheelset", cfg.wheelset],
            ["Saddle", cfg.saddle],
            ["Brake System", cfg.brakes],
            ["Accessories", cfg.accessories.length ? cfg.accessories.join(", ") : "None"],
            ["Frame Engraving", cfg.engraving || "None"]
        ];

        rows.forEach(([label, value]) => {
            const row = createEl("div", "", "spec-row");
            row.append(createEl("span", label), createEl("strong", value));
            liveSpecContent.appendChild(row);
        });

        const totalRow = createEl("div", "", "spec-total");
        totalRow.append(
            createEl("span", "Estimated Total"),
            createEl("strong", formatCurrency(calculateTotal()))
        );
        liveSpecContent.appendChild(totalRow);
    }

    function clearFormBanner() {
        if (!formStatusBanner) return;
        formStatusBanner.hidden = true;
        formStatusBanner.textContent = "";
        formStatusBanner.className = "status-banner";
    }

    function showFormBanner(message, type) {
        if (!formStatusBanner) return;
        formStatusBanner.textContent = message;
        formStatusBanner.className = `status-banner status-banner--${type}`;
        formStatusBanner.hidden = false;
    }

    function clearFieldError(inputEl) {
        if (!inputEl) return;
        inputEl.classList.remove("input-error");
        inputEl.removeAttribute("aria-invalid");
        const describedBy = inputEl.getAttribute("aria-describedby");
        if (describedBy) {
            const errorEl = document.getElementById(describedBy);
            if (errorEl) {
                errorEl.remove();
            }
            inputEl.removeAttribute("aria-describedby");
        }
    }

    function clearAllFormErrors() {
        clearFormBanner();
        [
            customerNameInput,
            customerEmailInput,
            customerPhoneInput,
            showroomBranchSelect,
            frameEngravingInput,
            orderNotesInput
        ].forEach(clearFieldError);
    }

    function showFieldErrors(errors) {
        const map = {
            name: customerNameInput,
            email: customerEmailInput,
            phone: customerPhoneInput,
            showroom: showroomBranchSelect,
            engraving: frameEngravingInput,
            notes: orderNotesInput
        };

        let firstInvalid = null;

        Object.entries(errors).forEach(([key, message]) => {
            const inputEl = map[key];
            if (!inputEl) return;

            if (!firstInvalid) {
                firstInvalid = inputEl;
            }

            inputEl.classList.add("input-error");
            inputEl.setAttribute("aria-invalid", "true");

            const errorId = `${inputEl.id}-error`;
            const errorEl = createEl("p", message, "error-message");
            errorEl.id = errorId;
            errorEl.setAttribute("role", "alert");

            inputEl.setAttribute("aria-describedby", errorId);
            inputEl.insertAdjacentElement("afterend", errorEl);
        });

        if (firstInvalid) {
            firstInvalid.focus();
        }
    }

    // Confirmation & Saved Builds Rendering
    function renderConfirmation(order) {
        if (!orderConfirmation) return;
        orderConfirmation.replaceChildren();

        orderConfirmation.appendChild(createEl("h3", "Latest Build Confirmation"));

        if (!order) {
            orderConfirmation.appendChild(createEl("p", "No data found", "empty-message"));
            return;
        }

        const card = createEl("div", "", "saved-order-item");
        card.append(
            createEl("p", `Order Reference: ${order.id}`),
            createEl("p", `Customer: ${order.customer.name} (${order.customer.email})`),
            createEl("p", `Phone: ${order.customer.phone}`),
            createEl("p", `Showroom / Delivery: ${order.customer.showroom}`),
            createEl("p", `Model: ${order.model.name} — ${order.configuration.frameSize}, ${order.configuration.frameColor}`),
            createEl("p", `Drivetrain & Brakes: ${order.configuration.drivetrain} / ${order.configuration.brakes}`),
            createEl("p", `Engraving: ${order.configuration.engraving || "None"}`),
            createEl("p", `Total Build Price: ${formatCurrency(order.total)}`)
        );

        orderConfirmation.appendChild(card);
    }

    function renderSavedOrders() {
        const orders = Storage.getOrders();
        if (savedCountSpan) {
            savedCountSpan.textContent = String(orders.length);
        }

        if (!savedOrdersList) return;
        savedOrdersList.replaceChildren();

        if (!orders.length) {
            savedOrdersList.appendChild(createEl("p", "No data found", "empty-message"));
            return;
        }

        orders.slice().reverse().forEach(order => {
            const item = createEl("article", "", "saved-order-item");
            const heading = createEl("p", `${order.id} — ${order.model.name}`);
            heading.style.fontWeight = "700";

            item.append(
                heading,
                createEl("p", `Customer: ${order.customer.name}`),
                createEl("p", `Total: ${formatCurrency(order.total)}`)
            );
            savedOrdersList.appendChild(item);
        });
    }

    // Event Listeners
    if (modelSearchInput) {
        modelSearchInput.addEventListener("input", () => {
            clearTimeout(searchDebounceTimer);
            searchDebounceTimer = setTimeout(handleSearchFilterChange, 200);
        });
    }

    if (categoryFilterSelect) {
        categoryFilterSelect.addEventListener("change", handleSearchFilterChange);
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener("click", () => {
            clearTimeout(searchDebounceTimer);
            if (modelSearchInput) modelSearchInput.value = "";
            if (categoryFilterSelect) categoryFilterSelect.value = "all";
            handleSearchFilterChange();
        });
    }

    // Builder option listeners
    const selectBindings = [
        [frameSizeSelect, "frameSize"],
        [frameColorSelect, "frameColor"],
        [drivetrainSelect, "drivetrain"],
        [wheelsetSelect, "wheelset"],
        [saddleSelect, "saddle"],
        [brakesSelect, "brakes"]
    ];

    selectBindings.forEach(([el, key]) => {
        if (!el) return;
        el.addEventListener("change", () => {
            state.configuration[key] = el.value;
            renderLiveSpec();
        });
    });

    if (frameEngravingInput) {
        frameEngravingInput.addEventListener("input", () => {
            clearFieldError(frameEngravingInput);
            state.configuration.engraving = Validation.sanitizeInput(frameEngravingInput.value);
            renderLiveSpec();
        });
    }

    if (resetBuilderBtn) {
        resetBuilderBtn.addEventListener("click", () => {
            state.configuration = {
                frameSize: Catalog.frameSizes[1].name,
                frameColor: Catalog.frameColors[0].name,
                drivetrain: Catalog.drivetrains[1].name,
                wheelset: Catalog.wheelsets[0].name,
                saddle: Catalog.saddles[0].name,
                brakes: Catalog.brakes[0].name,
                accessories: [],
                engraving: ""
            };
            if (frameEngravingInput) {
                frameEngravingInput.value = "";
            }
            initializeBuilderControls();
            renderLiveSpec();
        });
    }

    // Clear individual field errors as user types/changes
    [
        customerNameInput,
        customerEmailInput,
        customerPhoneInput,
        showroomBranchSelect,
        orderNotesInput
    ].forEach(el => {
        if (!el) return;
        const evt = el.tagName === "SELECT" ? "change" : "input";
        el.addEventListener(evt, () => {
            clearFieldError(el);
            clearFormBanner();
        });
    });

    // Order Form Submission
    if (orderForm) {
        orderForm.addEventListener("submit", async event => {
            event.preventDefault();
            clearAllFormErrors();

            if (!state.selectedModel) {
                showFormBanner("Please select a bicycle model in Step 01 before submitting.", "error");
                document.getElementById("models-section")?.scrollIntoView({ behavior: "smooth" });
                return;
            }

            const validationResult = Validation.validateOrderForm({
                name: customerNameInput ? customerNameInput.value : "",
                email: customerEmailInput ? customerEmailInput.value : "",
                phone: customerPhoneInput ? customerPhoneInput.value : "",
                showroom: showroomBranchSelect ? showroomBranchSelect.value : "",
                engraving: frameEngravingInput ? frameEngravingInput.value : "",
                notes: orderNotesInput ? orderNotesInput.value : ""
            });

            if (!validationResult.isValid) {
                showFormBanner("Please correct the highlighted fields below.", "error");
                showFieldErrors(validationResult.errors);
                return;
            }

            showLoading("Saving bicycle configuration (simulating slow 3G connection)...");
            await waitAsync(600);

            const order = {
                id: `AUR-${Date.now()}`,
                createdAt: new Date().toISOString(),
                model: {
                    id: state.selectedModel.id,
                    name: state.selectedModel.name,
                    basePrice: state.selectedModel.basePrice
                },
                configuration: {
                    ...state.configuration,
                    accessories: [...state.configuration.accessories],
                    engraving: validationResult.sanitized.engraving
                },
                customer: {
                    name: validationResult.sanitized.name,
                    email: validationResult.sanitized.email,
                    phone: validationResult.sanitized.phone,
                    showroom: validationResult.sanitized.showroom,
                    notes: validationResult.sanitized.notes
                },
                total: calculateTotal()
            };

            const saved = Storage.saveOrder(order);
            hideLoading();

            if (!saved) {
                showFormBanner("Unable to save your build to local storage. Please check browser settings.", "error");
                return;
            }

            renderConfirmation(order);
            renderSavedOrders();
            showFormBanner(`Build ${order.id} saved successfully on this device.`, "success");
            orderForm.reset();

            logAnalytics();
        });
    }

    if (clearSavedBtn) {
        clearSavedBtn.addEventListener("click", () => {
            Storage.clearOrders();
            renderConfirmation(null);
            renderSavedOrders();
        });
    }

    // Initial Boot Sequence with Loading Indicator
    async function initApp() {
        showLoading("Loading Aurora Cycles catalog...");
        await waitAsync(250);

        initializeBuilderControls();
        renderModels();
        renderLiveSpec();

        const existingOrders = Storage.getOrders();
        renderConfirmation(existingOrders.length ? existingOrders[existingOrders.length - 1] : null);
        renderSavedOrders();

        hideLoading();
    }

    initApp();
});
