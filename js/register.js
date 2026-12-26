function getPatients() {
    return JSON.parse(localStorage.getItem("patients")) || [];
}

// Sabse badi maujooda ID + 1
function generatePatientId() {
    let patients = getPatients();
    let max = 100;
    for (let i = 0; i < patients.length; i++) {
        let num = Number(patients[i].id.slice(1)); // "P102" -> 102
        if (num > max) {
            max = num;
        }
    }
    return "P" + (max + 1);
}

function showNextId() {
    document.getElementById("patientId").value = generatePatientId();
}

window.onload = showNextId;

let form = document.getElementById("patientForm");
form.addEventListener("submit", function (event) {
    event.preventDefault();

    let id = document.getElementById("patientId").value;
    let name = document.getElementById("patientName").value.trim();
    let age = document.getElementById("patientAge").value.trim();
    let gender = document.getElementById("patientGender").value;
    let phone = document.getElementById("patientPhone").value.trim();
    let symptoms = document.getElementById("patientSymptoms").value.trim();

    if (name === "" || age === "" || phone === "" || symptoms === "") {
        alert("Please fill in all fields!");
        return;
    }

    // Exactly 10 digits
    if (!/^\d{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number!");
        return;
    }

    let patients = getPatients();
    patients.push({
        id: id,
        name: name,
        age: age,
        gender: gender,
        phone: phone,
        symptoms: symptoms,
        diagnosis: "",
        medicine: "",
        remarks: ""
    });
    localStorage.setItem("patients", JSON.stringify(patients));

    alert("Patient Registered Successfully! Patient ID: " + id);

    form.reset();
    showNextId();
});

document.getElementById("resetBtn").addEventListener("click", function () {
    form.reset();
    showNextId();
});