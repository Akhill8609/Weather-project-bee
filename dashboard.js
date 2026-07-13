const logoutBtn = document.getElementById("logoutBtn");
const searchBtn = document.getElementById("searchBtn");

const loggedUser = localStorage.getItem("loggedInUser");

if(loggedUser){
    document.getElementById("welcomeUser").innerHTML =
    "Welcome, " + loggedUser;
}

logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
});

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if(city==""){
        alert("Please enter a city name.");
        return;
    }

    const apiKey = "de60ae29309628b3b1af73a5c005cc54";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        if(data.cod != 200){

            alert("City not found.");

            return;

        }

        document.getElementById("cityName").innerHTML =
        data.name;

        document.getElementById("temperature").innerHTML =
        data.main.temp + " °C";

        document.getElementById("description").innerHTML =
        data.weather[0].description;

        document.getElementById("humidity").innerHTML =
        data.main.humidity + " %";

        document.getElementById("wind").innerHTML =
        data.wind.speed + " m/s";

        document.getElementById("weatherIcon").src =
        "https://openweathermap.org/img/wn/" +
        data.weather[0].icon +
        "@2x.png";

    }

    catch(error){

        alert("Something went wrong.");

        console.log(error);

    }

}
document.getElementById("city").addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        getWeather();

    }

});