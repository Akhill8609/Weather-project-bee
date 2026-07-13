const logoutBtn = document.getElementById("logoutBtn");
const searchBtn = document.getElementById("searchBtn");

const loggedUser = localStorage.getItem("loggedInUser");

if (loggedUser) {
    const welcome = document.getElementById("welcomeUser");
    if (welcome) {
        welcome.innerHTML = "Welcome, " + loggedUser;
    }
}

logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
});

searchBtn.addEventListener("click", getWeather);

document.getElementById("city").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getWeather();
    }
});

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city.");
        return;
    }

    const apiKey = "8f60071230a845e4b5151509261307";

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        if (data.error) {
            alert(data.error.message);
            return;
        }

        document.getElementById("cityName").innerHTML = data.location.name;
        document.getElementById("temperature").innerHTML = data.current.temp_c + " °C";
        document.getElementById("description").innerHTML = data.current.condition.text;
        document.getElementById("humidity").innerHTML = data.current.humidity + " %";
        document.getElementById("wind").innerHTML = data.current.wind_kph + " km/h";
        document.getElementById("weatherIcon").src = "https:" + data.current.condition.icon;

    }
    catch (error) {
        console.log(error);
        alert("Something went wrong.");
    }

}