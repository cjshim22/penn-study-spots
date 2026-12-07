/*
  CAMPUS REGISTRY
  Every campus or city has its own data file (like data/penn.js) that calls registerCampus({...}).
  To add a new one: copy data/penn.js to data/<name>.js, change the details and spots,
  then add a <script src="data/<name>.js"></script> line in index.html below penn.js.
  Visitors switch campus with the dropdown at the top, or with a link like ?campus=penn
*/
window.CAMPUSES = {};
const WEEKDAY = (open, close) => ({ mon: [open, close], tue: [open, close], wed: [open, close], thu: [open, close] });
function registerCampus(campus) {
  window.CAMPUSES[campus.id] = campus;
}
