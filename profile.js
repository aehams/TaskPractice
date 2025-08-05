import { initializeApp } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js";
import { getAuth, signOut, onAuthStateChanged } from "https://cdnjs.cloudflare.com/ajax/libs/firebase/11.1.0/firebase-auth.min.js";
import { getFirestore, collection, addDoc, getDocs, query, where, doc, updateDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js";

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
const db = getFirestore(app);

const taskSection = document.getElementById("task-section");
const taskList = document.getElementById("task-list");
const logoutButton = document.getElementById("logout-button");
const taskInput = document.getElementById("task-input");
const addTaskForm = document.getElementById("add-task-form");

onAuthStateChanged(auth,(user)=>{
    if(user){
        taskSection.style.display='block'; 
        fetchTasks(user.uid);
    }else {
        window.location.href = "index.html"; 
    }
});

const fetchTasks = async (userId) => {
    const tasksCollection =collection(db,"task");
    const q = query(tasksCollection,where("userId", "==", userId));
    const querySnapshot= await getDocs(q);
    taskList.innerHTML='';
    querySnapshot.forEach((doc)=>{
        const taskData = doc.data();

        if (!taskData || !taskData.task || typeof taskData.completed === 'undefined') {
            console.error("error:",taskData);
            return; 
        }
        const taskItem = document.createElement("li");
        taskItem.classList.add("list-group-item");

        if(taskData.completed){
            taskItem.classList.add("completed");
        }

        taskItem.dataset.id = doc.id;

        const taskText = document.createElement("span");
        taskText.textContent = taskData.task;
        taskItem.append(taskText);

        const completeButton = document.createElement("button");
        completeButton.classList.add("btn","btn-primary","ms-2");
        completeButton.textContent = taskData.completed ? "Undo" : "Complete";
        completeButton.onclick = () => toggleComplete (doc.id, taskData.completed);

        const deleteButton = document.createElement("button");
        deleteButton.classList.add("btn","btn-danger", "ms-2");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteTask(doc.id);

        taskItem.append(completeButton);
        taskItem.append(deleteButton);
        taskList.append(taskItem);
    });
};

const toggleComplete = async (taskId, currentStatus) => {
    const taskRef= doc(db, "task", taskId);
    try{
        await updateDoc(taskRef,{
            completed: !currentStatus,
        });
        fetchTasks(auth.currentUser.uid);
    }catch(error){
        alert(error.message);
    }
};

const addTaskToFirestore = async (taskText) =>{
    const user = auth.currentUser;
    try{
        await addDoc(collection(db,"task"),{
            task:taskText,
            completed:false,
            userId:user.uid,
        });
        fetchTasks(user.uid);
    }catch(error){
        alert(error.message);
    }
}

addTaskForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const user = auth.currentUser;
    if(user){
        const taskText = taskInput.value.trim();
        if(taskText){
            addTaskToFirestore(taskText);
            taskInput.value = '';
        }
    }
})

const deleteTask = async (taskId) => {
    const taskRef = doc(db,"task",taskId);
    try {
        await deleteDoc(taskRef);
        fetchTasks(auth.currentUser.uid);
    }catch(error){
        alert(error.message);
    }
};
logoutButton.addEventListener("click",async () => {
    try {
        await signOut(auth);
        alert("Logout successful!");
        window.location.href = "index.html";
    }catch(error){
        alert(error.message);
    }
});
