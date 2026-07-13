const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function(){

    localStorage.removeItem("loggedInUser");

    window.location.href = "index.html";

});