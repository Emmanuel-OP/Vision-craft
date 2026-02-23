function validateForm() {
let name = document.getElementById("name").value;
let email = document.getElementById("email").value;

if (name.length < 3) {
alert("Name must be at least 3 characters");
return false;
}

if (!email.includes("@")) {
alert("Enter a valid email");
return false;
}

alert("Message sent successfully!");
return true;
}