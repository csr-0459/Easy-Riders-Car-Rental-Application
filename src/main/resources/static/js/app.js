document.addEventListener("DOMContentLoaded", function () {
    // Live booking price estimator on car details page
    const pricePerDayEl = document.getElementById("pricePerDayValue");
    const startInput = document.getElementById("startDate");
    const endInput = document.getElementById("endDate");
    const daysOut = document.getElementById("estimatedDays");
    const totalOut = document.getElementById("estimatedTotal");

    function updatePriceEstimate() {
        if (!pricePerDayEl || !startInput || !endInput || !daysOut || !totalOut) {
            return;
        }
        const rate = parseFloat(pricePerDayEl.value);
        const startVal = startInput.value;
        const endVal = endInput.value;

        if (!startVal || !endVal || isNaN(rate)) {
            daysOut.textContent = "-";
            totalOut.textContent = "$0.00";
            return;
        }

        const start = new Date(startVal + "T00:00:00");
        const end = new Date(endVal + "T00:00:00");

        if (end < start) {
            daysOut.textContent = "Invalid range";
            totalOut.textContent = "-";
            return;
        }

        const msPerDay = 1000 * 60 * 60 * 24;
        const days = Math.round((end - start) / msPerDay) + 1;
        const total = days * rate;

        daysOut.textContent = days + (days === 1 ? " day" : " days");
        totalOut.textContent = "$" + total.toFixed(2);
    }

    if (startInput && endInput) {
        startInput.addEventListener("change", function () {
            if (endInput.value && endInput.value < startInput.value) {
                endInput.value = startInput.value;
            }
            endInput.min = startInput.value;
            updatePriceEstimate();
        });
        endInput.addEventListener("change", updatePriceEstimate);
        updatePriceEstimate();
    }

    // Confirmation prompts for destructive actions
    document.querySelectorAll("[data-confirm]").forEach(function (el) {
        el.addEventListener("submit", function (event) {
            const msg = el.getAttribute("data-confirm");
            if (msg && !window.confirm(msg)) {
                event.preventDefault();
            }
        });
    });

    // Auto-dismiss alert buttons
    document.querySelectorAll(".alert-close").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const alert = btn.closest(".alert");
            if (alert) {
                alert.remove();
            }
        });
    });
});
