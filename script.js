let users = JSON.parse(localStorage.getItem("users")) || [];

const form = document.getElementById("formData");
const tbody = document.getElementById("tbody");
displayUser();
console.log(form);
console.log(tbody);
let editIndex = -1;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  console.log(email);

  let age = document.getElementById("age").value;

  console.log(age);

  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;

  let user = {
    name,
    email,
    age,
    phone,
    address,
  };

  if (editIndex == -1) {
    users.push(user);
  } else {
    users[editIndex] = user;
    editIndex = -1;
  }

  localStorage.setItem("users", JSON.stringify(users));
  displayUser();
  form.reset();
});

function displayUser() {
  tbody.innerHTML = "";

  users.forEach((user, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
    <td>${user.name}</td>
    <td>${user.email}</td>
    <td>${user.age}</td>
    <td>${user.phone}</td>
    <td>${user.address}</td>

    <td>
   <button class="edit" onClick="updateUser(${index})">Edit</button>
   <button class="delete" onClick="deleteUser(${index})">Delete</button>
    </td>
    `;

    tbody.appendChild(row);
  });
}

function deleteUser(index) {
  users.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(users));
  displayUser(users);
}

function updateUser(index) {
  let user = users[index];
  document.getElementById("name").value = user.name;
  document.getElementById("email").value = user.email;
  document.getElementById("age").value = user.age;
  document.getElementById("phone").value = user.phone;
  document.getElementById("address").value = user.address;

  editIndex = index;
}

//debouncing

let timer;
document.getElementById("search").addEventListener("input", function (e) {
  clearTimeout(timer);

  timer = setTimeout(() => {
    let value = e.target.value.toLowerCase();
    const filter = users.filter((user) =>
      user.name.toLowerCase().includes(value),
    );

    displayFilteredUsers(filter);
  }, 1000);
});

function displayFilteredUsers(filteredUsers) {
  let tbody = document.getElementById("tbody");

  tbody.innerHTML = ""; // clear old data

  filteredUsers.forEach((user, index) => {
    let row = `
      <tr>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.age}</td>
        <td>${user.phone}</td>
        <td>${user.address}</td>
        <td>
          <button onclick="updateUser(${index})">Edit</button>
          <button onclick="deleteUser(${index})">Delete</button>
        </td>
      </tr>
    `;

    tbody.innerHTML += row;
  });
}
