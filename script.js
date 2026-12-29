
document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("message");

    if (phone.length != 10 || isNaN(phone)) {
        message.style.color = "red";
        message.innerHTML = "Please enter a valid 10 digit phone number.";
    }

    else if (password != confirmPassword) {
        message.style.color = "red";
        message.innerHTML = "Passwords do not match!";
    }

    else {
        message.style.color = "green";
        message.innerHTML = "Registration Successful! Welcome " + name;
        
        document.getElementById("registerForm").reset();
    }

});
