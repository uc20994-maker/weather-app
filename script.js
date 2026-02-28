
const districts = {

"Tamil Nadu":["Chennai","Coimbatore","Madurai","Salem","Trichy"],
"Karnataka":["Bangalore","Mysore","Mangalore","Hubli"],
"Kerala":["Kochi","Trivandrum","Kozhikode"],
"Andhra Pradesh":["Vijayawada","Visakhapatnam","Guntur"],
"Telangana":["Hyderabad","Warangal","Khammam"],
"Odisha":["Bhubaneswar","Cuttack","Rourkela"],
"West Bengal":["Kolkata","Howrah","Durgapur"],
"Maharashtra":["Mumbai","Pune","Nagpur"],
"Gujarat":["Ahmedabad","Surat","Vadodara"],
"Rajasthan":["Jaipur","Jodhpur","Udaipur"],
"Punjab":["Amritsar","Ludhiana"],
"Haryana":["Gurgaon","Faridabad"],
"Uttar Pradesh":["Lucknow","Kanpur","Varanasi"],
"Bihar":["Patna","Gaya"],
"Assam":["Guwahati","Jorhat"],
"Jharkhand":["Ranchi","Dhanbad"],
"Chhattisgarh":["Raipur","Bilaspur","Durg"]

};


function loadDistricts(){

let state=document.getElementById("state").value;
let city=document.getElementById("city");

city.innerHTML="<option>Select District</option>";

if(districts[state]){

districts[state].forEach(function(d){

let option=document.createElement("option");

option.value=d;
option.text=d;

city.appendChild(option);

});

}

}


async function getWeather(){

let city=document.getElementById("city").value;

const apiKey="b4c94092210a99e926c7817a5076ac20";

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

const response=await fetch(url);

const data=await response.json();

document.getElementById("temp").innerHTML=data.main.temp+"°C";
document.getElementById("humidity").innerHTML=data.main.humidity;
document.getElementById("wind").innerHTML=data.wind.speed;
document.getElementById("cityName").innerHTML=data.name;

document.getElementById("time").innerHTML=new Date().toLocaleString();

createChart(data.main.temp);

}



function createChart(temp){

const ctx=document.getElementById("tempChart");

new Chart(ctx,{
type:"line",
data:{
labels:["4 AM","7 AM","10 AM","1 PM","4 PM","7 PM","10 PM"],
datasets:[{
data:[temp-2,temp,temp+3,temp+5,temp+4,temp+2,temp],
borderColor:"blue",
fill:false
}]
}
});

}