var vehicles = [];
var routes = [];
var schedules = [];

function show(id) {
  var pages = ["dashboard", "vehicles", "routes", "schedules", "about"];
  for (var i = 0; i < pages.length; i++) {
    document.getElementById(pages[i]).style.display = "none";
  }
  document.getElementById(id).style.display = "block";
  updateCounts();
  updateDropdowns();
}

// VEHICLES
function addVehicle() {
  var plate = document.getElementById("plate").value;
  var model = document.getElementById("model").value;
  var driver = document.getElementById("driver").value;

  if (plate.length == 9 && model != "" && driver != "") {
    var info = plate + " - " + model + " - " + driver;
    vehicles[vehicles.length] = info;
    document.getElementById("plate").value = "";
    document.getElementById("model").value = "";
    document.getElementById("driver").value = "";
    showVehicles();
  } else {
    alert("Please enter valid vehicle details (Plate must be 9 characters)");
  }
}

function showVehicles() {
  var list = document.getElementById("vehicleList");
  list.innerHTML = "";
  for (var i = 0; i < vehicles.length; i++) {
    list.innerHTML += "<li><span>" + vehicles[i] + "</span><button onclick='deleteVehicle(" + i + ")'>Delete</button></li>";
  }
  updateCounts();
  updateDropdowns();
}

function deleteVehicle(index) {
  var newList = [];
  for (var i = 0; i < vehicles.length; i++) {
    if (i != index) {
      newList[newList.length] = vehicles[i];
    }
  }
  vehicles = newList;
  showVehicles();
}

// ROUTES
function addRoute() {
  var name = document.getElementById("rname").value;
  var start = document.getElementById("start").value;
  var end = document.getElementById("end").value;

  if (name != "" && start != "" && end != "") {
    var info = name + " (" + start + " → " + end + ")";
    routes[routes.length] = info;
    document.getElementById("rname").value = "";
    document.getElementById("start").value = "";
    document.getElementById("end").value = "";
    showRoutes();
  } else {
    alert("Please fill all route details");
  }
}

function showRoutes() {
  var list = document.getElementById("routeList");
  list.innerHTML = "";
  for (var i = 0; i < routes.length; i++) {
    list.innerHTML += "<li><span>" + routes[i] + "</span><button onclick='deleteRoute(" + i + ")'>Delete</button></li>";
  }
  updateCounts();
  updateDropdowns();
}

function deleteRoute(index) {
  var newList = [];
  for (var i = 0; i < routes.length; i++) {
    if (i != index) {
      newList[newList.length] = routes[i];
    }
  }
  routes = newList;
  showRoutes();
}

// SCHEDULES
function addSchedule() {
  var v = document.getElementById("vselect").value;
  var r = document.getElementById("rselect").value;
  var t = document.getElementById("time").value;

  if (v != "" && r != "" && t != "") {
    var info = v + " | " + r + " | " + t;
    schedules[schedules.length] = info;
    document.getElementById("time").value = "";
    showSchedules();
  } else {
    alert("Select vehicle, route, and time!");
  }
}

function showSchedules() {
  var list = document.getElementById("scheduleList");
  list.innerHTML = "";
  for (var i = 0; i < schedules.length; i++) {
    list.innerHTML += "<li><span>" + schedules[i] + "</span><button onclick='deleteSchedule(" + i + ")'>Delete</button></li>";
  }
  updateCounts();
}

function deleteSchedule(index) {
  var newList = [];
  for (var i = 0; i < schedules.length; i++) {
    if (i != index) {
      newList[newList.length] = schedules[i];
    }
  }
  schedules = newList;
  showSchedules();
}

// DROPDOWNS & COUNTS
function updateDropdowns() {
  var vsel = document.getElementById("vselect");
  var rsel = document.getElementById("rselect");
  vsel.innerHTML = "";
  rsel.innerHTML = "";

  for (var i = 0; i < vehicles.length; i++) {
    vsel.innerHTML += "<option value='" + vehicles[i] + "'>" + vehicles[i] + "</option>";
  }
  for (var j = 0; j < routes.length; j++) {
    rsel.innerHTML += "<option value='" + routes[j] + "'>" + routes[j] + "</option>";
  }
}

function updateCounts() {
  document.getElementById("vehicleCount").innerText = vehicles.length;
  document.getElementById("routeCount").innerText = routes.length;
  document.getElementById("scheduleCount").innerText = schedules.length;
}

show("dashboard");