import { auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";

const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");

onAuthStateChanged(auth, (user) => {

    if(user){

        userEmail.textContent = user.email;

        userName.textContent = user.email.split("@")[0];

    }else{

        window.location.href = "login.html";

    }

});