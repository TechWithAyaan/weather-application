async function getWeather() {
    let myApi = "1961cb0636e18f447e100c1a0841727b"
    let myCity = document.getElementById("city").value;
    let temp = document.getElementById("temperature")
    let cName = document.getElementById("city-name")
    let wSpeed = document.getElementById("wind-speed")
    let wDirection = document.getElementById("direction")
    let api  = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${myCity}&appid=${myApi}`)
    let respons = await api.json()
 cName.innerHTML = "City Name :-"+myCity
 console.log(respons)
 temp.innerHTML = "Temperature"+respons.main.temp
 wSpeed.innerHTML = "Wind Speed -"+respons.wind.speed
 wDirection.innerHTML = "Wind Direction"+ respons.wind.deg
}
