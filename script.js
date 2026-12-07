const API_URL = "https://jsonplaceholder.typicode.com/users";
const PAGE_SIZE = 6;

const state = {
  users: [],
  filteredUsers: [],
  page: 1,
  search: "",
  department: "",
  status: "",
  sort: "name-asc"
};

const $ = (id) => document.getElementById(id);
const elements = {
  body: $("userTableBody"), search: $("searchInput"), department: $("departmentFilter"),
  status: $("statusFilter"), sort: $("sortSelect"), count: $("recordCount"),
  empty: $("emptyState"), pageInfo: $("pageInfo"), pageNumber: $("pageNumber"),
  prev: $("prevBtn"), next: $("nextBtn"), toast: $("toast")
};

const departments = ["Engineering", "Design", "Marketing", "Operations", "Finance", "Product"];
const companyNames = ["Northstar Labs", "Vertex Digital", "Bluepeak Systems", "Orbit Works", "Nova Technologies", "Cloudline Studio"];
const colors = ["#2563eb", "#0891b2", "#7c3aed", "#0f9f82", "#d97706", "#db5b86"];
const displayNames = [
  "Praveen Kumar", "Naveen Raj", "Karthik S", "Arun Prakash", "Vignesh Kumar",
  "Rahul M", "Dinesh Raj", "Sanjay Kumar", "Harish B", "Suresh Anand"
];

function initials(name) {
  return name.split(" ").map(part => part[0]).slice(0, 2).join("").toUpperCase();
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
function normalizeUsers(apiUsers) {
  return apiUsers.map((user, index) => ({
    id: user.id,
    name: displayNames[index] || user.name,
    email: user.email.toLowerCase(),
    company: companyNames[index % companyNames.length],
    department: departments[index % departments.length],
    status: index % 4 === 1 ? "Inactive" : "Active",
    rating: Number((3.7 + ((index * 7) % 13) / 10).toFixed(1)),
    website: `https://${user.website.replace(/^https?:\/\//, "")}`,
    color: colors[index % colors.length]
  }));
}

async function loadUsers() {
  elements.body.innerHTML = `<tr><td colspan="6"><div class="loading-state"><span class="spinner"></span> Loading directory data…</div></td></tr>`;
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`API request failed (${response.status})`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error("The API returned no user records.");
    state.users = normalizeUsers(data);
    populateDepartmentFilter();
    updateStats();
    applyFilters();
    showToast("Directory data loaded successfully");
  } catch (error) {
    elements.body.innerHTML = `<tr><td colspan="6"><div class="loading-state">Unable to load data. <button class="secondary-button" id="retryBtn">Try again</button><p>${escapeHTML(error.message)}</p></div></td></tr>`;
    $("retryBtn")?.addEventListener("click", loadUsers);
    elements.count.textContent = "Connection issue";
  }
}

function populateDepartmentFilter() {
  const uniqueDepartments = [...new Set(state.users.map(user => user.department))].sort();
  elements.department.innerHTML = `<option value="">All departments</option>` +
    uniqueDepartments.map(dept => `<option value="${escapeHTML(dept)}">${escapeHTML(dept)}</option>`).join("");
}
function updateStats() {
  const active = state.users.filter(user => user.status === "Active").length;
  const average = state.users.reduce((sum, user) => sum + user.rating, 0) / (state.users.length || 1);
  $("totalUsers").textContent = state.users.length.toLocaleString();
  $("activeUsers").textContent = active.toLocaleString();
  $("departmentCount").textContent = new Set(state.users.map(user => user.department)).size;
  $("averageRating").textContent = average.toFixed(1);
}

function applyFilters() {
  const term = state.search.trim().toLowerCase();
  let result = state.users.filter(user => {
    const matchesSearch = [user.name, user.email, user.company, user.department].some(value => value.toLowerCase().includes(term));
    const matchesDepartment = !state.department || user.department === state.department;
    const matchesStatus = !state.status || user.status === state.status;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const [field, direction] = state.sort.split("-");
  result.sort((a, b) => {
    const comparison = typeof a[field] === "number" ? a[field] - b[field] : a[field].localeCompare(b[field]);
    return direction === "desc" ? -comparison : comparison;
  });
  state.filteredUsers = result;
  state.page = 1;
  renderTable();
}

function renderTable() {
  const total = state.filteredUsers.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  state.page = Math.min(state.page, pages);
  const start = (state.page - 1) * PAGE_SIZE;
  const visible = state.filteredUsers.slice(start, start + PAGE_SIZE);

  elements.count.textContent = `${total} ${total === 1 ? "record" : "records"} found`;
  elements.empty.hidden = total !== 0;
  $("userTableBody").parentElement.style.display = total ? "table" : "none";

  elements.body.innerHTML = visible.map(user => `
    <tr>
      <td><div class="user-cell">
        <div class="user-avatar" style="background:${user.color}">${escapeHTML(initials(user.name))}</div>
        <div><div class="user-name">${escapeHTML(user.name)}</div><div class="user-email">${escapeHTML(user.email)}</div></div>
      </div></td>
      <td class="company-cell">${escapeHTML(user.company)}</td>
      <td><span class="department-tag">${escapeHTML(user.department)}</span></td>
      <td><span class="status ${user.status.toLowerCase()}">${user.status}</span></td>
      <td class="rating"><span class="rating-star">★</span>${user.rating.toFixed(1)}</td>
      <td><a class="profile-link" href="${escapeHTML(user.website)}" target="_blank" rel="noopener noreferrer">Visit ↗</a></td>
    </tr>`).join("");

  elements.pageInfo.textContent = total ? `Showing ${start + 1}–${Math.min(start + PAGE_SIZE, total)} of ${total}` : "Showing 0–0 of 0";
  elements.pageNumber.textContent = `${state.page} / ${pages}`;
  elements.prev.disabled = state.page <= 1;
  elements.next.disabled = state.page >= pages;
}

function resetFilters() {
  state.search = ""; state.department = ""; state.status = ""; state.sort = "name-asc";
  elements.search.value = ""; elements.department.value = ""; elements.status.value = ""; elements.sort.value = state.sort;
  applyFilters();
}
function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => elements.toast.classList.remove("show"), 2600);
}
function exportCSV() {
  if (!state.filteredUsers.length) return showToast("There are no records to export");
  const columns = ["id", "name", "email", "company", "department", "status", "rating", "website"];
  const quote = value => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const csv = [columns.join(","), ...state.filteredUsers.map(user => columns.map(key => quote(user[key])).join(","))].join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = "pkview-user-directory.csv";
  document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
  showToast("CSV export downloaded");
}

elements.search.addEventListener("input", event => { state.search = event.target.value; applyFilters(); });
elements.department.addEventListener("change", event => { state.department = event.target.value; applyFilters(); });
elements.status.addEventListener("change", event => { state.status = event.target.value; applyFilters(); });
elements.sort.addEventListener("change", event => { state.sort = event.target.value; applyFilters(); });
$("resetBtn").addEventListener("click", resetFilters);
$("emptyResetBtn").addEventListener("click", resetFilters);
$("exportBtn").addEventListener("click", exportCSV);
elements.prev.addEventListener("click", () => { if (state.page > 1) { state.page--; renderTable(); } });
elements.next.addEventListener("click", () => { const pages = Math.ceil(state.filteredUsers.length / PAGE_SIZE); if (state.page < pages) { state.page++; renderTable(); } });

$("themeToggle").addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("pkview-theme", next);
  $("themeToggle").textContent = next === "dark" ? "☼" : "☾";
  showToast(`${next[0].toUpperCase() + next.slice(1)} mode enabled`);
});
const savedTheme = localStorage.getItem("pkview-theme");
if (savedTheme === "light" || savedTheme === "dark") document.documentElement.dataset.theme = savedTheme;
$("themeToggle").textContent = document.documentElement.dataset.theme === "dark" ? "☼" : "☾";

$("menuBtn").addEventListener("click", () => $("sidebar").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => $("sidebar").classList.remove("open")));
document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault(); elements.search.focus();
  }
});
$("todayDate").textContent = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" }).format(new Date());

loadUsers();
