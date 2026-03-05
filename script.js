let VMIX_INSTANCES = [];
const TOTAL_COMMANDS = 10;

const container = document.getElementById("commands-container");

/* Generate command rows */

for (let i = 1; i <= TOTAL_COMMANDS; i++) {

const row = document.createElement("div");
row.className = "command-row";

row.innerHTML = `

<input type="text" id="label-${i}" placeholder="Label ${i}">

<select id="function-${i}">
<option value="Cut">Cut</option>
<option value="Fade">Fade</option>
<option value="Overlay">Overlay</option>
</select>

<select id="overlay-layer-${i}">
<option value="">Main</option>
<option value="1">Overlay 1</option>
<option value="2">Overlay 2</option>
<option value="3">Overlay 3</option>
<option value="4">Overlay 4</option>
<option value="5">Overlay 5</option>
<option value="6">Overlay 6</option>
<option value="7">Overlay 7</option>
<option value="8">Overlay 8</option>
</select>

<input type="text" id="input-${i}" placeholder="Input Name">

<button class="command-button" id="button-${i}" onclick="sendFunctionCommand(${i})">Send</button>

`;

container.appendChild(row);

}

/* Load saved settings */

window.onload = () => {

for (let i = 1; i <= TOTAL_COMMANDS; i++) {

const savedFunction = localStorage.getItem(`vmix-func-${i}`);
const savedOverlay = localStorage.getItem(`vmix-overlay-${i}`);
const savedInput = localStorage.getItem(`vmix-input-${i}`);
const savedLabel = localStorage.getItem(`vmix-label-${i}`);

if(savedFunction)
document.getElementById(`function-${i}`).value = savedFunction;

if(savedOverlay)
document.getElementById(`overlay-layer-${i}`).value = savedOverlay;

if(savedInput)
document.getElementById(`input-${i}`).value = savedInput;

if(savedLabel){

document.getElementById(`label-${i}`).value = savedLabel;
document.getElementById(`button-${i}`).textContent = savedLabel;

}

}

}

/* Set IPs */

function setIPs(){

const ip1=document.getElementById("vmix1").value.trim();
const ip2=document.getElementById("vmix2").value.trim();
const ip3=document.getElementById("vmix3").value.trim();
const ip4=document.getElementById("vmix4").value.trim();

VMIX_INSTANCES=[];

if(ip1)VMIX_INSTANCES.push({ip:ip1,port:"8088"});
if(ip2)VMIX_INSTANCES.push({ip:ip2,port:"8088"});
if(ip3)VMIX_INSTANCES.push({ip:ip3,port:"8088"});
if(ip4)VMIX_INSTANCES.push({ip:ip4,port:"8088"});

document.getElementById("status").textContent =
`Status: IPs set (${VMIX_INSTANCES.map(i=>i.ip).join(", ")})`;

}

/* Send command */

function sendFunctionCommand(num){

if(VMIX_INSTANCES.length===0){

alert("Please set vMix IPs first!");
return;

}

const func=document.getElementById(`function-${num}`).value;
const overlay=document.getElementById(`overlay-layer-${num}`).value;
const input=document.getElementById(`input-${num}`).value.trim();
const label=document.getElementById(`label-${num}`).value.trim() || "Send";

/* Save settings */

localStorage.setItem(`vmix-func-${num}`,func);
localStorage.setItem(`vmix-overlay-${num}`,overlay);
localStorage.setItem(`vmix-input-${num}`,input);
localStorage.setItem(`vmix-label-${num}`,label);

document.getElementById(`button-${num}`).textContent = label;

VMIX_INSTANCES.forEach(instance=>{

let url=`http://${instance.ip}:${instance.port}/api/?Function=`;

if(func==="Overlay" && overlay){

url+=`OverlayInput${overlay}`;

if(input)
url+=`&Input=${encodeURIComponent(input)}`;

}else{

url+=func;

if(input)
url+=`&Input=${encodeURIComponent(input)}`;

}

fetch(url)
.then(()=>updateVmixStatus(instance.ip,`Sent ${func}`))
.catch(()=>updateVmixStatus(instance.ip,`Error sending ${func}`));

});

}

/* Status */

function updateVmixStatus(ip,message){

const statusDiv=document.getElementById("vmix-status");

let p=document.getElementById(`status-${ip}`);

if(!p){

p=document.createElement("p");
p.id=`status-${ip}`;

statusDiv.appendChild(p);

}

p.textContent=`${ip}: ${message}`;

}