const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", login);

async function login() {

    const username = document.getElementById("username").value.trim();

    const password = document.getElementById("password").value.trim();

    const message = document.getElementById("message");

    message.innerHTML = "";

    if(username === "" || password === ""){

        message.innerHTML = "Please enter username and password.";

        return;
    }

    try{

        const response = await fetch("users.json");

        const users = await response.json();

        const validUser = users.find(function(user){

            return user.username === username && user.password === password;

        });

        if(validUser){

            localStorage.setItem("loggedInUser", username);

            window.location.href = "dashboard.html";

        }

        else{

            message.innerHTML = "Invalid Username or Password.";

        }

    }

    catch(error){

        message.innerHTML = "Unable to load users.json";

        console.log(error);

    }

}