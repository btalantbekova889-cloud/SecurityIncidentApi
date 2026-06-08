let token = localStorage.getItem("token");
let currentRole = localStorage.getItem("role");

const authSection = document.getElementById("authSection");
const mainSection = document.getElementById("mainSection");
const usersSection = document.getElementById("usersSection");

checkAuth();

function checkAuth() {
    if (token) {
        authSection.classList.add("hidden");
        mainSection.classList.remove("hidden");

        document.getElementById("currentRole").innerText = currentRole;

        if (currentRole === "Manager") {
            usersSection.classList.remove("hidden");
            loadUsers();
        }

        loadIncidents();
    } else {
        authSection.classList.remove("hidden");
        mainSection.classList.add("hidden");
    }
}

async function register() {
    const data = {
        fullName: document.getElementById("regName").value,
        email: document.getElementById("regEmail").value,
        password: document.getElementById("regPassword").value,
        role: document.getElementById("regRole").value
    };

    const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    alert(await response.text());
}

async function login() {
    const data = {
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value
    };

    const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        alert(await response.text());
        return;
    }

    const result = await response.json();

    token = result.token;
    currentRole = result.role;

    localStorage.setItem("token", token);
    localStorage.setItem("role", currentRole);

    checkAuth();
}

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    location.reload();
}

async function loadIncidents() {
    const type = document.getElementById("filterType").value;
    const date = document.getElementById("filterDate").value;

    let url = "/api/incidents?";

    if (type) {
        url += `type=${encodeURIComponent(type)}&`;
    }

    if (date) {
        url += `date=${date}`;
    }

    const response = await fetch(url, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (!response.ok) {
        alert("Ошибка загрузки инцидентов");
        return;
    }

    const incidents = await response.json();

    document.getElementById("totalIncidents").innerText = incidents.length;

    const list = document.getElementById("incidentsList");
    list.innerHTML = "";

    incidents.forEach(item => {
        const div = document.createElement("div");
        div.className = "incident-item";

        div.innerHTML = `
            <span class="badge">${item.type}</span>
            <h3>${item.description}</h3>
            <p>Дата инцидента: ${new Date(item.date).toLocaleDateString()}</p>
            <p>Создано: ${new Date(item.createdAt).toLocaleString()}</p>
            ${currentRole === "Manager"
                ? `<button class="delete-btn" onclick="deleteIncident(${item.id})">Удалить</button>`
                : ""
            }
        `;

        list.appendChild(div);
    });
}

async function createIncident() {
    const data = {
        type: document.getElementById("incidentType").value,
        description: document.getElementById("incidentDescription").value,
        date: document.getElementById("incidentDate").value
    };

    const response = await fetch("/api/incidents", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        alert("Ошибка создания инцидента");
        return;
    }

    document.getElementById("incidentDescription").value = "";
    loadIncidents();
}

async function deleteIncident(id) {
    if (!confirm("Удалить инцидент?")) {
        return;
    }

    const response = await fetch(`/api/incidents/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    alert(await response.text());
    loadIncidents();
}

function clearFilters() {
    document.getElementById("filterType").value = "";
    document.getElementById("filterDate").value = "";
    loadIncidents();
}

async function loadUsers() {
    if (currentRole !== "Manager") {
        return;
    }

    const search = document.getElementById("userSearch").value;
    const role = document.getElementById("userRoleFilter").value;

    let url = `/api/users?page=1&pageSize=20&`;

    if (search) {
        url += `search=${encodeURIComponent(search)}&`;
    }

    if (role) {
        url += `role=${encodeURIComponent(role)}`;
    }

    const response = await fetch(url, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    if (!response.ok) {
        return;
    }

    const result = await response.json();

    const list = document.getElementById("usersList");
    list.innerHTML = "";

    result.users.forEach(user => {
        const div = document.createElement("div");
        div.className = "user-item";

        div.innerHTML = `
            <span class="badge">${user.role}</span>
            <h3>${user.fullName}</h3>
            <p>${user.email}</p>
            <button class="delete-btn" onclick="deleteUser(${user.id})">Удалить</button>
        `;

        list.appendChild(div);
    });
}

async function createUser() {
    const data = {
        fullName: document.getElementById("userName").value,
        email: document.getElementById("userEmail").value,
        password: document.getElementById("userPassword").value,
        role: document.getElementById("userRole").value
    };

    const response = await fetch("/api/users", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });

    alert(await response.text());
    loadUsers();
}

async function deleteUser(id) {
    if (!confirm("Удалить пользователя?")) {
        return;
    }

    const response = await fetch(`/api/users/${id}`, {
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    alert(await response.text());
    loadUsers();
}