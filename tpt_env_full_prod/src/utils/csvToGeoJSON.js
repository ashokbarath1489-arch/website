export function csvToGeoJSON(csvText){
  const lines = csvText.trim().split('\n');
  const headers = lines.shift().split(',').map(h=>h.trim());
  const features = lines.map(line=>{
    const cols = line.split(',');
    const obj = headers.reduce((acc,h,i)=>{acc[h]=cols[i].trim();return acc;},{});
    return { type:'Feature', geometry:{ type:'Point', coordinates:[parseFloat(obj.lon), parseFloat(obj.lat)] }, properties: obj };
  });
  return { type:'FeatureCollection', features };
}
