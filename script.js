
const billingToggle = document.getElementById("billingToggle");
const amounts = document.querySelectorAll(".amount");
const periods = document.querySelectorAll(".period");

billingToggle.addEventListener("change", function() {
    const yearly = billingToggle.checked;

    amounts.forEach(function(amount) {
        if (yearly) {
            amount.textContent = amount.dataset.yearly;
        } else {
            amount.textContent = amount.dataset.monthly;
        }
    });

    periods.forEach(function(period) {
        if (yearly) {
            period.textContent = "/month, billed yearly";
        } else {
            period.textContent = "/month";
        }
    });
});
