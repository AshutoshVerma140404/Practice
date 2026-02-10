async function getData(lat,long){
    const promise=await fetch(
    `https://api.weatherapi.com/v1/current.json?key=15472d0a016648ba99c162911260902&q=${lat},${long}&aqi=yes`
    );
    return await promise.json();
}
const button = document.getElementById("getLocation");
async function gotLocation(position){
    const result  = await getData(position.coords.latitude, position.coords.longitude);
    console.log(result);
}
function failedToGet(){
    console.log("some issue");
}
button.addEventListener('click',async ()=>{
navigator.geolocation.getCurrentPosition(gotLocation,failedToGet)
})