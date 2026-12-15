const form = document.getElementById("form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const orderNoInput = document.getElementById("order-no");
const productCodeInput = document.getElementById("product-code");
const quantityInput = document.getElementById("quantity");

const complaintsGroup = document.getElementById("complaints-group");
const complaintCheckboxes = complaintsGroup.querySelectorAll(
    'input[type="checkbox"]',
);
const otherComplaintCheckbox = document.getElementById("other-complaint");
const complaintDescriptionInput = document.getElementById(
    "complaint-description",
);

const solutionsGroup = document.getElementById("solutions-group");
const solutionRadios = solutionsGroup.querySelectorAll('input[type="radio"]');
const otherSolutionRadio = document.getElementById("other-solution");
const solutionDescriptionInput = document.getElementById(
    "solution-description",
);

const messageBox = document.getElementById("message-box");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const orderNoRegex = /^2024\d{6}$/;
const productCodeRegex = /^[a-zA-Z]{2}\d{2}-[a-zA-Z]\d{3}-[a-zA-Z]{2}\d$/;

function isValidQuantity(value) {
    const trimmed = value.trim();
    if (!/^\d+$/.test(trimmed)) {
        return false;
    }
    const num = Number(trimmed);
    return Number.isInteger(num) && num > 0;
}

function validateForm() {
    const isFullNameValid = fullNameInput.value.trim().length > 0;
    const isEmailValid = emailRegex.test(emailInput.value.trim());
    const isOrderNoValid = orderNoRegex.test(orderNoInput.value.trim());
    const isProductCodeValid = productCodeRegex.test(
        productCodeInput.value.trim(),
    );
    const isQuantityValid = isValidQuantity(quantityInput.value);

    const isComplaintsGroupValid = Array.from(complaintCheckboxes).some(
        (checkbox) => checkbox.checked,
    );

    const isComplaintDescriptionValid = otherComplaintCheckbox.checked
        ? complaintDescriptionInput.value.length >= 20
        : true;

    const isSolutionsGroupValid = Array.from(solutionRadios).some(
        (radio) => radio.checked,
    );

    const isSolutionDescriptionValid = otherSolutionRadio.checked
        ? solutionDescriptionInput.value.length >= 20
        : true;

    return {
        "full-name": isFullNameValid,
        email: isEmailValid,
        "order-no": isOrderNoValid,
        "product-code": isProductCodeValid,
        quantity: isQuantityValid,
        "complaints-group": isComplaintsGroupValid,
        "complaint-description": isComplaintDescriptionValid,
        "solutions-group": isSolutionsGroupValid,
        "solution-description": isSolutionDescriptionValid,
    };
}

function isValid(validationResult) {
    return Object.values(validationResult).every((value) => value === true);
}

function applyValidationBorders(validationResult) {
    fullNameInput.style.borderColor = validationResult["full-name"]
        ? "green"
        : "red";
    emailInput.style.borderColor = validationResult.email ? "green" : "red";
    orderNoInput.style.borderColor = validationResult["order-no"]
        ? "green"
        : "red";
    productCodeInput.style.borderColor = validationResult["product-code"]
        ? "green"
        : "red";
    quantityInput.style.borderColor = validationResult.quantity
        ? "green"
        : "red";

    complaintsGroup.style.borderColor = validationResult["complaints-group"]
        ? "green"
        : "red";

    complaintDescriptionInput.style.borderColor = validationResult[
        "complaint-description"
    ]
        ? "green"
        : "red";

    solutionsGroup.style.borderColor = validationResult["solutions-group"]
        ? "green"
        : "red";

    solutionDescriptionInput.style.borderColor = validationResult[
        "solution-description"
    ]
        ? "green"
        : "red";
}

function handleFieldChange() {
    const validationResult = validateForm();
    applyValidationBorders(validationResult);
}

[
    fullNameInput,
    emailInput,
    orderNoInput,
    productCodeInput,
    quantityInput,
    complaintDescriptionInput,
    solutionDescriptionInput,
].forEach((field) => {
    field.addEventListener("change", handleFieldChange);
});

complaintCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", handleFieldChange);
});

solutionRadios.forEach((radio) => {
    radio.addEventListener("change", handleFieldChange);
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const validationResult = validateForm();
    applyValidationBorders(validationResult);

    if (isValid(validationResult)) {
        messageBox.textContent = "Complaint submitted successfully.";
        messageBox.style.color = "green";
    } else {
        messageBox.textContent =
            "Please fix the highlighted fields before submitting.";
        messageBox.style.color = "red";
    }
});
