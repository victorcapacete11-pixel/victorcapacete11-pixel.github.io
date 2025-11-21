class GPXBuilder {
    constructor() {
        this.waypoints = [];
        this.trackpoints = [];
    }
    addWaypoint(lat, lon, ele, time, name="WP") {
        this.waypoints.push({lat, lon, ele, time, name});
    }
    addTrackPoint(lat, lon, ele, time) {
        this.trackpoints.push({lat, lon, ele, time});
    }
    toXML() {
        let xml = `<?xml version="1.0" encoding="UTF-8"?>
<gpx creator="Cañasgps" version="1.1" xmlns="http://www.topografix.com/GPX/1/1">`;
        for (const w of this.waypoints) {
            xml += `
  <wpt lat="${w.lat}" lon="${w.lon}">
    ${w.ele ? `<ele>${w.ele}</ele>` : ""}
    <time>${w.time}</time>
    <name>${w.name}</name>
  </wpt>`;
        }
        xml += `
  <trk>
    <name>Track</name>
    <trkseg>`;
        for (const t of this.trackpoints) {
            xml += `
      <trkpt lat="${t.lat}" lon="${t.lon}">
        ${t.ele ? `<ele>${t.ele}</ele>` : ""}
        <time>${t.time}</time>
      </trkpt>`;
        }
        xml += `
    </trkseg>
  </trk>
</gpx>`;
        return xml;
    }
    clear() { this.waypoints = []; this.trackpoints = []; }
}
