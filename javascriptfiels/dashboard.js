// dashboard.js
import { auth, db } from "./firebase.js";
import { signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

// Elements
const logoutBtn = document.getElementById("logoutBtn");
const quoteInput = document.getElementById("quoteInput");
const addQuoteBtn = document.getElementById("addQuoteBtn");
const quoteList = document.getElementById("quoteList");

// Check if user is logged in
onAuthStateChanged(auth, (user) => {
    if (!user) {
        // Not logged in, redirect to login
        window.location.href = "index.html";
    } else {
        loadQuotes();
    }
});

// Logout
logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    window.location.href = "index.html";
});

// Add Quote
addQuoteBtn.addEventListener("click", async () => {
    const quote = quoteInput.value.trim();
    if (!quote) {
        Swal.fire({
            icon: "warning",
            title: "Empty Quote",
            text: "Please enter a quote",
            background: "#12121a",
            color: "#fff",
            confirmButtonColor: "#00d9c0"
        });
        return;
    }

    try {
        await addDoc(collection(db, "quotes"), {
            text: quote,
            userId: auth.currentUser.uid
        });
        quoteInput.value = "";
        Swal.fire({
            icon: "success",
            title: "Quote Added!",
            background: "#12121a",
            color: "#fff",
            confirmButtonColor: "#00d9c0"
        });
        loadQuotes();
    } catch (err) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: err.message,
            background: "#12121a",
            color: "#fff",
            confirmButtonColor: "#00d9c0"
        });
    }
});

// Load quotes
async function loadQuotes() {
    quoteList.innerHTML = "";
    const querySnapshot = await getDocs(collection(db, "quotes"));
    querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        // Show only quotes of current user
        if (data.userId === auth.currentUser.uid) {
            const li = document.createElement("li");
            li.textContent = data.text;

            // Delete button
            const delBtn = document.createElement("button");
            delBtn.textContent = "Delete";
            delBtn.style.marginLeft = "10px";
            delBtn.addEventListener("click", async () => {
                const confirm = await Swal.fire({
                    title: 'Are you sure?',
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonText: 'Yes',
                    cancelButtonText: 'No',
                    background: "#12121a",
                    color: "#fff",
                    confirmButtonColor: "#00d9c0"
                });
                if (confirm.isConfirmed) {
                    await deleteDoc(doc(db, "quotes", docSnap.id));
                    loadQuotes();
                }
            });

            // Edit button
            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.style.marginLeft = "10px";
            editBtn.addEventListener("click", async () => {
                const { value: newQuote } = await Swal.fire({
                    title: 'Edit your quote',
                    input: 'text',
                    inputLabel: 'Quote',
                    inputValue: data.text,
                    showCancelButton: true,
                    background: "#12121a",
                    color: "#fff",
                    confirmButtonColor: "#00d9c0",
                    inputValidator: (value) => {
                        if (!value) {
                            return 'Quote cannot be empty!';
                        }
                    }
                });

                if (newQuote) {
                    await updateDoc(doc(db, "quotes", docSnap.id), {
                        text: newQuote
                    });
                    Swal.fire({
                        icon: 'success',
                        title: 'Quote Updated!',
                        background: "#12121a",
                        color: "#fff",
                        confirmButtonColor: "#00d9c0"
                    });
                    loadQuotes();
                }
            });

            li.appendChild(editBtn);
            li.appendChild(delBtn);
            quoteList.appendChild(li);
        }
    });
}