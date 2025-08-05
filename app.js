import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import {getAuth,createUserWithEmailAndPassword,onAuthStateChanged,signInWithEmailAndPassword,signOut} from "https://cdnjs.cloudflare.com/ajax/libs/firebase/11.1.0/firebase-auth.min.js";

const firebaseConfig = {
    apiKey: "AIzaSyBGl62uNqQ0ikgoWHiZPG7CXxXjWwQQgdM",
    authDomain: "kolo-boole.firebaseapp.com",
    projectId: "kolo-boole",
    storageBucket: "kolo-boole.firebasestorage.app",
    messagingSenderId: "444782066380",
    appId: "1:444782066380:web:fabaa42bd6940956e32069",
    measurementId: "G-GCLJ3N4SEM",
};
  
const app = initializeApp(firebaseConfig);
let auth = getAuth(app);
  
const authSection = document.querySelector('#auth-section');
const appContent = document.querySelector('#app-content');
const logoutBtn = document.querySelector('#logout-btn');

onAuthStateChanged(auth,(user)=>{
    if(user){
        authSection.style.display = 'none';
        appContent.style.display = 'block';
        logoutBtn.style.display = 'block';
        window.location.href = "profile.html";
    }else{
        authSection.style.display = 'block';
        appContent.style.display = 'none';
        logoutBtn.style.display = 'none';
    }
})

document.querySelector('#signup-btn').addEventListener('click', async () => {
    const email = document.querySelector('#signup-email').value;
    const password = document.querySelector('#signup-password').value;
    try {
        await createUserWithEmailAndPassword(auth, email, password);
        alert('Signup successful!');
    } catch (error) {
        alert(error.message);
    }
});

document.querySelector('#login-btn').addEventListener('click', async () => {
  const email = document.querySelector('#login-email').value;
  const password = document.querySelector('#login-password').value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert('Login successful!');
  } catch (error) {
    alert(error.message);
  }
});

logoutBtn.addEventListener('click', async () => {
    try{
        await signOut(auth);
        alert('Logout successful!');
        window.location.href = "index.html";
    }catch(error){
        alert(error.message);
    }
});