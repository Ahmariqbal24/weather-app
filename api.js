let hour = document.querySelector("#h");
let minute = document.querySelector("#m");
let second = document.querySelector("#s");
let day = document.querySelector("#dt");
let month = document.querySelector("#mt");
let year = document.querySelector("#y");
let input = document.querySelector("#search");
let iconbtn = document.querySelector("#searchIcon");
let select = document.querySelector("#countryName");
let flag = document.querySelector("#flag");
let temp = document.querySelector("#num");
let wind = document.querySelector("#windSpeed");
let direction = document.querySelector("#directionPoint");
let dayType = document.querySelector("#day-type");
// Set time and date
setInterval(() => {
  let h = new Date().getHours();
  let m = new Date().getMinutes();
  let s = new Date().getSeconds();
  if (h == 0) {
    hour.innerText = "12";
  } else if (h > 12) {
    hour.innerText = h - 12;
  } else {
    hour.innerText = h;
  }
  if (m < 10) {
    minute.innerText = `0${m}`;
  } else {
    minute.innerText = m;
  }
  if (s < 10) {
    second.innerText = `0${s}`;
  } else {
    second.innerText = s;
  }
  let d = new Date().getDate();
  let mth = new Date().getMonth();
  let yr = new Date().getFullYear();
  day.innerText = d;
  month.innerText = mth + 1;
  year.innerText = yr;
}, 1000);
//Set weather
setInterval(()=>{
  //get weather using weather function
  weather();
},600000);
//access country code from code.js
for (let countryCode in countryList) {
  let newoption = document.createElement("option");
  newoption.innerText = countryCode;
  newoption.value = countryCode;
  select.append(newoption);
}
//Change flag and update weather according to country
select.addEventListener("change", (evt) => {
  updateFlag(evt.target);
  weather();
});
//Change flag function
const updateFlag = (element) => {
  let countryName = element.value;
  let countryCode = countryList[countryName];
  let link = `https://flagsapi.com/${countryCode}/flat/64.png`;
  flag.src = link;
};
//Search button 
iconbtn.addEventListener("click", () => {
  if (input.value === "") {
    input.placeholder = "Enter Any Country Before Search";
    input.style.width = "14.4rem";
    input.parentElement.style.width = "16.6rem";
  } else {
    select.value = input.value;
    updateFlag(select);
    weather();
  }
}); 
//Weather function
const weather = async () => {
  let selectCountry=select.value;
  let coords=countryCoords[selectCountry];
  let URL =`https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;
    let response=await fetch(URL);
    let data=await response.json();
    let speed=data.current_weather.windspeed;
    let temperature=data.current_weather.temperature;
    let d=data.current_weather.winddirection;
    let code=data.current_weather.weathercode;
    temp.innerHTML=`<p id="num">
          ${temperature}<sup><i class="fa-regular fa-circle"></i></sup>
          <sup id="type">C</sup>`;
    wind.innerHTML=`<p id="windSpeed">${speed} km/h</p>`
    direction.innerHTML=`<p id="directionPoint">${d}<sup><i class="fa-regular fa-circle" id="dirCircule"></i></sup></p>`;
    if(code===0){
      dayType.innerHTML=`<div id="temperature">
        <div id="day-type">
        <p>☀️</p>
          <p id="day">Sunny</p>
        </div>`;
    }else if(code===1){
      dayType.innerHTML=`<div id="temperature">
        <div id="day-type">
          <p>🌤️</p>
          <p id="day">Mainly Clear</p>
        </div>`;
    }else if(code===2){
      dayType.innerHTML=`<div id="temperature">
        <div id="day-type">
        <p>⛅</p>
          <p id="day">Partly Cloudy</p>
        </div>`;
    }else if(code===3){
      dayType.innerHTML=`<div id="temperature">
        <div id="day-type">
        <p>☁️</p>
          <p id="day">Overcast</p>
        </div>`;
    }else if(code===45 || code===48){
      dayType.innerHTML=`<div id="temperature">
        <div id="day-type">
        <p>🌫️</p>
          <p id="day">Fog</p>
        </div>`;
    }else if(code===51 || code===53 || code===55){
      dayType.innerHTML=`<div id="temperature">
        <div id="day-type">
        <p>🌦️</p>
          <p id="day">Drizzle</p>
        </div>`;
    }else if(code===61 || code===63 || code===65){
      dayType.innerHTML=`<div id="temperature">
        <div id="day-type">
        <p>🌧️</p>
          <p id="day">Rain</p>
        </div>`;
    }else if(code===71 || code===73 || code===75){
      dayType.innerHTML=`<div id="temperature">
        <div id="day-type">
        <p>❄️</p>
          <p id="day">Snow</p>
        </div>`;
    }else if(code===80 || code===81 || code===82){
      dayType.innerHTML=`<div id="temperature">
        <div id="day-type">
        <p>🌧️</p>
          <p id="day">Rain showers</p>
        </div>`;
    }else if(code===95){
      dayType.innerHTML=`<div id="temperature">
        <div id="day-type">
          <p>⛈️</p>
          <p id="day">Thunderstorm</p>
        </div>`;
    }
};
