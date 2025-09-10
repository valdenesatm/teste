// Validação do login
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const erroLogin = document.getElementById("erroLogin");

  if (usuario === "Shopdog" && senha === "Shopdog") {
    // Marca usuário como logado
    localStorage.setItem("isLoggedIn", "true");
    erroLogin.classList.add("hidden");

    // Redireciona para página inicial
    window.location.href = "home.html";
  } else {
    erroLogin.textContent = "Usuário ou senha inválidos!";
    erroLogin.classList.remove("hidden");
  }
});
