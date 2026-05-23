const API = "http://localhost:5000";

async function loadCoffees() {
  const res = await fetch(`${API}/coffees`);
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(coffee => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${coffee.name}</h3>
      <p>Votes: ${coffee.votes}</p>
      <button onclick="vote('${coffee._id}')">Vote ☕</button>
    `;

    list.appendChild(div);
  });
}

async function vote(id) {
  await fetch(`${API}/vote/${id}`, { method: "POST" });
  loadCoffees();
}

loadCoffees();
