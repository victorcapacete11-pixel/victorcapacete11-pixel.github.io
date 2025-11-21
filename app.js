let gpx = new GPXBuilder();
let currentPos = null;
const log = (msg) => {
    const box = document.getElementById("log");
    box.textContent = new Date().toLocaleTimeString() + " — " + msg + "\n" + box.textContent;
};
document.getElementById("getPos").onclick = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
        currentPos = {
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            ele: pos.coords.altitude,
            acc: pos.coords.accuracy,
            time: new Date(pos.timestamp).toISOString()
        };
        document.getElementById("coords").innerText =
          `Lat: ${currentPos.lat.toFixed(6)}, Lon: ${currentPos.lon.toFixed(6)}
Alt: ${currentPos.ele}
Accuracy: ${currentPos.acc}m
Time: ${currentPos.time}`;
        document.getElementById("addWp").disabled = false;
        document.getElementById("addTrack").disabled = false;
        log("Coordenadas obtenidas");
    }, (err) => { alert("Error: " + err.message); }, { enableHighAccuracy: true });
};
document.getElementById("addWp").onclick = () => {
    const name = prompt("Nombre del waypoint:", "WP");
    gpx.addWaypoint(currentPos.lat, currentPos.lon, currentPos.ele, currentPos.time, name);
    log("Waypoint añadido");
};
document.getElementById("addTrack").onclick = () => {
    gpx.addTrackPoint(currentPos.lat, currentPos.lon, currentPos.ele, currentPos.time);
    log("Trackpoint añadido");
};
document.getElementById("download").onclick = () => {
    const xml = gpx.toXML();
    const blob = new Blob([xml], {type: "application/gpx+xml"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cañasgps.gpx";
    a.click();
};
document.getElementById("reset").onclick = () => {
    if (confirm("¿Limpiar GPX?")) {
        gpx.clear();
        log("GPX reiniciado");
    }
};
