"use strict";

/**
 * Local storage persistence wrapper for Aurora Cycles builds.
 */
window.AuroraStorage = (function () {
    const STORAGE_KEY = "auroraCyclesOrders";

    function getOrders() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                return [];
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.error("Failed to read saved orders from localStorage:", error);
            return [];
        }
    }

    function saveOrder(order) {
        try {
            const orders = getOrders();
            orders.push(order);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
            return true;
        } catch (error) {
            console.error("Failed to save order to localStorage:", error);
            return false;
        }
    }

    function clearOrders() {
        try {
            localStorage.removeItem(STORAGE_KEY);
            return true;
        } catch (error) {
            console.error("Failed to clear orders from localStorage:", error);
            return false;
        }
    }

    return {
        getOrders,
        saveOrder,
        clearOrders
    };
})();
