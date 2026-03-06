// login.js
import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

const email = document.getElementById("email");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", async () => {
    if(email.value === "" || password.value === "")
        {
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
        await signInWithEmailAndPassword(auth, email.value, password.value);
        Swal.fire({
            icon: "success",
            title: "Login Successful",
            text: "Redirecting to your Dashboard",
            background: "#12121a",
            color: "#fff",
            confirmButtonColor: "#00d9c0"
        }).then(() => {
            window.location.href = "dashboard.html"; // Redirect to dashboard
        });
        
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Login Failed",
            text: "sign in up please check your email and password",
            background: "#12121a",
            color: "#fff",
            confirmButtonColor: "#00d9c0"
        });
    }
});