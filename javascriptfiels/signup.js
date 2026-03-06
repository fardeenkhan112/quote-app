// signup.js
import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

const email = document.getElementById("email");
const password = document.getElementById("password");
const signupBtn = document.getElementById("signupBtn");

signupBtn.addEventListener("click", async () => {
    if(email.value === "" || password.value === ""){
        Swal.fire({
            icon: "warning",
            title: "Missing Fields",
            text: "Please enter email and password",
            background: "#12121a",
            color: "#fff",
            confirmButtonColor: "#00d9c0"
        });
        return;
    }

    try {
        await createUserWithEmailAndPassword(auth, email.value, password.value);
        Swal.fire({
            icon: "success",
            title: "Account Created",
            text: "Please login now",
            background: "#12121a",
            color: "#fff",
            confirmButtonColor: "#00d9c0"
        }).then(() => {
            window.location.href = "index.html"; // redirect to login
        });
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Signup Failed",
            text: "please check your email and password",
            background: "#12121a",
            color: "#fff",
            confirmButtonColor: "#00d9c0"
        });
    }
});