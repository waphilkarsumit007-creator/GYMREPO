// Get HTML Elements
const gymForm = document.getElementById("gymForm");
const plan = document.getElementById("plan");
const fee = document.getElementById("fee");
const message = document.getElementById("message");

// Membership Plan Prices
const membershipPrices = {
    "Monthly": 1000,
    "Quarterly": 2700,
    "Half-Yearly": 5000,
    "Yearly": 9000
};

// Calculate Membership Fee
plan.addEventListener("change", function () {

    const selectedPlan = plan.value;

    if (membershipPrices[selectedPlan]) {
        fee.textContent = "₹" + membershipPrices[selectedPlan];
    } else {
        fee.textContent = "₹0";
    }

});

// Set maximum date of birth to today
document.getElementById("dob").max =
    new Date().toISOString().split("T")[0];

// Form Submission
gymForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get Form Values
    const name = document.getElementById("name").value.trim();
    const dob = document.getElementById("dob").value;
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const terms = document.getElementById("terms").checked;

    // Validate Name
    if (name.length < 3) {
        showMessage("Please enter a valid full name.", "error");
        return;
    }

    // Validate Date of Birth
    if (!dob || new Date(dob) >= new Date()) {
        showMessage("Please enter a valid date of birth.", "error");
        return;
    }

    // Calculate Age
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const birthdayPending =
        today.getMonth() < birthDate.getMonth() ||
        (today.getMonth() === birthDate.getMonth() &&
            today.getDate() < birthDate.getDate());

    if (birthdayPending) {
        age--;
    }

    if (age < 16 || age > 100) {
        showMessage("Membership is available for ages 16 to 100.", "error");
        return;
    }

    // Validate Mobile Number
    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {
        showMessage("Enter a valid 10-digit Indian mobile number.", "error");
        return;
    }

    // Validate Membership Plan
    if (!membershipPrices[plan.value]) {
        showMessage("Please select a membership plan.", "error");
        return;
    }

    // Validate Terms
    if (!terms) {
        showMessage("Please accept the registration declaration.", "error");
        return;
    }

    // Registration Success
    const registrationId =
        "GYM" + Date.now().toString().slice(-8);

    showMessage(
        "Registration successful! Your ID is " + registrationId,
        "success"
    );

    // Display registration details in console
    console.log("Gym Registration Details");
    console.log("Registration ID:", registrationId);
    console.log("Name:", name);
    console.log("Date of Birth:", dob);
    console.log("Mobile:", phone);
    console.log("Email:", email);
    console.log("Membership:", plan.value);
    console.log("Fee:", membershipPrices[plan.value]);

});

// Display Messages
function showMessage(text, type) {

    message.textContent = text;
    message.className = type;

}

// Reset Form
gymForm.addEventListener("reset", function () {

    setTimeout(function () {
        fee.textContent = "₹0";
        message.textContent = "";
        message.className = "";
    }, 0);

});