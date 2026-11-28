const apiKey="087c1f36704f9b4f715b1d5019eec445"
const btn=document.getElementById("searchBtn")
btn.addEventListener("click",()=>{
  let city =document.getElementById("cityinput").value;
   getWeather(city);
})
async function getWeather(city) {
  const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
  let response=await fetch(url)
  if (response.status==404){
    document.getElementById("result").innerHTML=`<p>&#x274C;city not found</p>`
    return;
  }
  let data=await response.json();
  document.getElementById("result").innerHTML=`<h3>&#x1F321; Temp:${data.sys.country}</h3>
  <p>&#x2601;Weather:${data.weather[0].description}</p>
  <p>&#x1F4A7;Humidity:${data.main.humidity}</p>
  <p>&#x1F32C; Wind;${ data.wind.speed}</p>
  <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">;`
  console.log(data);
}
  
