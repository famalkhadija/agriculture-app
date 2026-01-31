// sidebar toggle functionality
const toggleBtn = document.getElementById("toggleBtn");
const sidebar = document.getElementsByClassName("sidebar");
toggleBtn.addEventListener("click", () => {
  sidebar[0].classList.toggle("visible");
});
// active link functionality
const links = document.querySelectorAll(".nav-link");
const currentPath = window.location.pathname;

links.forEach((link) => {
  link.classList.remove("active");

  if (link.getAttribute("href") === currentPath) {
    link.classList.add("active");
  }
});
// crops table functionalitys
let crops = [
  { name: "Wheat", type: "Cereal", qty: 2500 },
  { name: "Rice", type: "Cereal", qty: 1800 },
];

const tableBody = document.querySelector("#cropsTable tbody");
function renderTable() {
  tableBody.innerHTML = "";
  crops.forEach((crop, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${crop.name}</td>
        <td>${crop.type}</td>
        <td>${crop.qty}</td>
        <td>
        <button class="bg-black" onclick="editCrop(${index})">Edit</button>
        <button class="bg-black" onclick="deleteCrop(${index})">Delete</button>
        </td>
        `;
    tableBody.appendChild(row);
  });
}
// add crop
const addBtn = document.getElementById("addBtn");
addBtn.addEventListener("click", () => {
  const name = document.getElementById("cropName").value.trim();
  const type = document.getElementById("cropType").value.trim();
  const qty = document.getElementById("cropQty").value.trim();
  if (!name || !type || !qty) {
    alert("All fields are required");
    return;
  }
  if (name && type && qty) {
    crops.push({ name, type, qty: parseInt(qty) });
    renderTable();
    document.getElementById("cropName").value = "";
    document.getElementById("cropType").value = "";
    document.getElementById("cropQty").value = "";
  }
});
// edit crop
function editCrop(index) {
  const crop = crops[index];
  const newName = prompt("Edit Name:", crop.name);
  const newType = prompt("Edit Type:", crop.type);
  const newQty = prompt("Edit Quantity:", crop.qty);

  if (newName && newType && newQty) {
    crops[index] = { name: newName, type: newType, qty: parseInt(newQty) };
    renderTable();
  }
}
// delete crop
function deleteCrop(index) {
  if (confirm("Are you sure to delete this crop?")) {
    crops.splice(index, 1);
    renderTable();
  }
}
renderTable();
