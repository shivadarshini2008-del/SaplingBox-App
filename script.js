let saplings = [];
if(localStorage.getItem("saplings")){
  saplings = localStorage.getItem("saplings").split(",");
}
function registerSapling() {
  document.getElementById("result").innerHTML =
  "<h3>Register New Sapling</h3>"+
  "<label>Plant Name:</label><br>"+
  "<input type='text' placeholder='Enter plant name'><br><br>"+
  "<label>Location:</label><br>"+
  "<input type='text' placeholder='Enter location'><br><br>"+
  "<label>Caretaker Name:</label><br>" +
  "<input type='text' placeholder='Enter caretaker name'><br><br>"+
  "<button onclick=\"submitSapling()\">Submit</button>";
}
function submitSapling() {
 let i=document.querySelectorAll("#result input");
 saplings.push(i[0].value+ "-" + i[2].value);
  localStorage.setItem("saplings",saplings.join());
  alert("Saplings registered successfuly!");
}
function viewSaplings() {
let html="<h3>Registered Saplings<?h3>";
html +="<p>1. Neem Tree -College Campus</p>";
html += "<p>2. Mango Tree -Near Library</p>";
html += "<p>3.Coconut Tree -Main Gate</p>";
for(let i=0; i<saplings.length; i++) {
  html += saplings[i] + " ";
}
document.getElementById("result").innerHTML = html;
}
   function caretakerDetails() {
    document.getElementById("result").innerHTML="<h3>Caretaker Details</h3>" +
    "<p>Name: Priya</p>" +
    "<p>Plant: Neem Tree</p>" +
    "<p>Phone: 987653210</p>"
  }
function checkStatus() {
  document.getElementById("result").innerHTML =
  "<h3>Sapling Status</h3>" +
  "<p>Neem Tree: Healthy</p>"+
  "<p>Mango Tree: Needs water</p>"+
  "<p>Coconut Tree: Healthy</p>";
  document.getElementById("result").innerHTML += "<p>"+ saplings.join() +"</p";
}

function caretaker() {
  document.getElementById("result").innerHTML =
  "<h3>Caretaker Details</h3>"+
  "<p>Name: Priya</p>" +
  "<p>Plant: Neem Tree</p>" + 
  "<p>Phone: 9876543210</p>";
  }
  function wateringLog() {
    document.getElementById("result").innerHTML="<h3>Watering Log</h3>"+
    "<p>Neem Tree: Watered Today</p>" +
     "<p>Mango Tree: Watered Yesterday</p>"+
    "<p>Coconut Tree: Watered Today</p>";
    }  
    function growthPhotos() {
      document.getElementById("result").innerHTML ="<h3>Growth Photos</h3>"+
    "<p>Neem Tree: 2 feet height</p>" +
    "<p>Mango Tree: 3 feet height</p>" +
    "<p>Coconut Tree:4 feet height</p>";
     }