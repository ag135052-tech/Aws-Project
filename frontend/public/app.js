const API = (window.APP_CONFIG && window.APP_CONFIG.API_BASE_URL || "http://127.0.0.1:5000").replace(/\/$/, "");
const $ = (id) => document.getElementById(id);
$("apiLabel").textContent = API;
const message = (text, type) => { $("message").textContent = text; $("message").className = `message ${type || ""}`; };
function show(mode) {
  const login = mode === "login";
  $("loginForm").classList.toggle("hidden", !login);
  $("registerForm").classList.toggle("hidden", login);
  $("loginTab").classList.toggle("active", login);
  $("registerTab").classList.toggle("active", !login);
  message("", "");
}
$("loginTab").addEventListener("click", () => show("login"));
$("registerTab").addEventListener("click", () => show("register"));

async function send(path, payload) {
  const response = await fetch(`${API}/api/${path}`, {
    method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(payload)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
  return data;
}
$("registerForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const result = await send("register", {
      name: $("regName").value, email: $("regEmail").value, password: $("regPassword").value
    });
    message(`${result.message} You can now log in.`, "success");
    $("registerForm").reset();
    show("login");
    message("Registration successful. Please sign in.", "success");
  } catch (error) { message(error.message, "error"); }
});
$("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const result = await send("login", {
      email: $("loginEmail").value, password: $("loginPassword").value
    });
    message(`Welcome, ${result.user.name}! Login successful.`, "success");
  } catch (error) { message(error.message, "error"); }
});
