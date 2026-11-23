// <script src="https://main--vividstorefronts.netlify.app/main.js"></script>
// <script>loadStorefrontScript(brandingProfile)</script>

import { StorefrontPage } from "../../enums/StorefrontPage.enum";
import { GLOBALVARS } from "../../index";
import { ChangeInventoryCountNoticeNEW } from "../../shared/inventoryCountNoticeNEW";

function configureCheckoutAddress() {
  const addressBox = document.getElementById("editAddressBox");

  if (!addressBox || addressBox.dataset.configured === "true") {
    return;
  }

  addressBox.dataset.configured = "true";

  // Keep Address 3 hidden.
  addressBox
    .querySelector<HTMLElement>(".address3Row")
    ?.style.setProperty("display", "none", "important");

  // Gray out and lock text fields. Read-only fields are still submitted.
  addressBox
    .querySelectorAll<HTMLInputElement>(
      '.checkoutBody input:not([type="hidden"]):not([type="checkbox"])',
    )
    .forEach((field) => {
      field.readOnly = true;
      field.style.backgroundColor = "#eee";
      field.style.color = "#777";
      field.style.borderColor = "#ccc";
    });

  // Lock dropdowns while keeping their values in the form submission.
  addressBox
    .querySelectorAll<HTMLSelectElement>(".checkoutBody select")
    .forEach((field) => {
      let valueField = Array.from(
        addressBox.querySelectorAll<HTMLInputElement>("input"),
      ).find((input) => input.name === field.name);

      if (!valueField) {
        valueField = document.createElement("input");
        valueField.type = "hidden";
        valueField.name = field.name;
        addressBox.appendChild(valueField);
      }

      valueField.value = field.value;
      field.disabled = true;
      field.style.backgroundColor = "#eee";
      field.style.color = "#777";
      field.style.borderColor = "#ccc";
    });

  // Disable and gray out Verify.
  const verifyButton =
    addressBox.querySelector<HTMLButtonElement>(".btnCheckAddress");

  if (verifyButton) {
    verifyButton.disabled = true;
    verifyButton.style.opacity = "0.45";
    verifyButton.style.cursor = "not-allowed";
  }

  // Disable Continue until all required fields have values.
  const continueButton = addressBox.querySelector<HTMLButtonElement>(
    ".formValidationSubmit",
  );

  if (!continueButton) {
    return;
  }

  const updateContinueButton = () => {
    const requiredFields = addressBox.querySelectorAll<
      HTMLInputElement | HTMLSelectElement
    >(".required");

    const isComplete = Array.from(requiredFields).every((field) =>
      field.value.trim(),
    );

    continueButton.disabled = !isComplete;
    continueButton.style.opacity = isComplete ? "1" : "0.45";
    continueButton.style.cursor = isComplete ? "pointer" : "not-allowed";
  };

  addressBox.addEventListener("input", updateContinueButton);
  addressBox.addEventListener("change", updateContinueButton);
  updateContinueButton();

  const shippingOptionsCell = Array.from(
    document.querySelectorAll<HTMLTableCellElement>("td.body"),
  ).find(
    (cell) =>
      cell.querySelector(".h3")?.textContent?.trim() ===
      "Shipping Address Options",
  );

  const message = Array.from(
    shippingOptionsCell?.querySelectorAll("p") ?? [],
  ).find((paragraph) => paragraph.textContent?.trim());

  if (message) {
    message.textContent =
      "Use the Address Book to choose from a list of locations, then select the Continue button below.";
  }
}

export function main() {
  console.log(GLOBALVARS.currentPage);

  if (GLOBALVARS.currentPage === StorefrontPage.ADDTOCART) {
  }
  if (GLOBALVARS.currentPage === StorefrontPage.CART) {
  }
  if (GLOBALVARS.currentPage === StorefrontPage.CATALOG) {
  }
  if (GLOBALVARS.currentPage === StorefrontPage.CHECKOUTADDRESS) {
    configureCheckoutAddress();
  }
  if (GLOBALVARS.currentPage === StorefrontPage.CHECKOUTCONFIRMATION) {
  }
  if (GLOBALVARS.currentPage === StorefrontPage.CHECKOUTPAYMENT) {
  }
  if (GLOBALVARS.currentPage === StorefrontPage.CHECKOUTREVIEW) {
  }
  if (GLOBALVARS.currentPage === StorefrontPage.CHECKOUTSHIPPING) {
  }
  if (GLOBALVARS.currentPage === StorefrontPage.CREATEEDITACCOUNT) {
  }
  if (GLOBALVARS.currentPage === StorefrontPage.CUSTOMIZETEMPLATE) {
  }
  if (GLOBALVARS.currentPage === StorefrontPage.MYACCOUNT) {
  }
  if (GLOBALVARS.currentPage === StorefrontPage.VIEWORDERS) {
  }
}
// Call the updated function with a placeholder email to be replaced dynamically
ChangeInventoryCountNoticeNEW(
  "Inventory not available for the desired order quantity. Please contact your account manager at 225-751-7297, or by email at sales@vividink.com",
  "sales@vividink.com", // Placeholder email to be replaced dynamically
);
