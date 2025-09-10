// Proteção de rota - só acessa se estiver logado
if (localStorage.getItem("isLoggedIn") !== "true") {
  window.location.href = "login.html";
}

// Botão de logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("isLoggedIn"); // limpa login
  window.location.href = "login.html";   // volta pro login
});
