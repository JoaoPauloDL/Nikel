// ===============================
//  LOGIN E CADASTRO DE CONTA
// ===============================
const myModal = new bootstrap.Modal(document.getElementById("register-modal"));
let logged = sessionStorage.getItem("logged");
const session = localStorage.getItem("session");

checkLogged();

// ===============================
//  LOGIN DO SISTEMA
// ===============================
document.getElementById("login-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;
  const checkSession = document.getElementById("session-check").checked;

  const account = getAccount(email);

  if (!account || account.password !== password) {
    alert("Ops! Verifique o usuário ou a senha.");
    return;
  }

  saveSession(email, checkSession);
  window.location.href = "home.html";
});

// ===============================
//  CRIAÇÃO DE NOVA CONTA
// ===============================
document.getElementById("create-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("register-email").value;
  const password = document.getElementById("register-password").value;

  if (email.length < 5) {
    alert("Preencha o campo com um e-mail válido.");
    return;
  }
  if (password.length < 4) {
    alert("Preencha a senha com no mínimo 4 dígitos.");
    return;
  }

  saveAccount({ login: email, password: password, transactions: [] });

  myModal.hide();
  alert("Conta criada com sucesso!");
});

// ===============================
//  VERIFICA SE JÁ ESTÁ LOGADO
// ===============================
function checkLogged() {
  if (session) {
    sessionStorage.setItem("logged", session);
    logged = session;
  }
  if (logged) {
    window.location.href = "home.html";
  }
}

// ===============================
//  SALVA CONTA/Sessão/Busca
// ===============================
function saveAccount(data) {
  localStorage.setItem(data.login, JSON.stringify(data));
}

function saveSession(email, persist) {
  if (persist) localStorage.setItem("session", email);
  sessionStorage.setItem("logged", email);
}

function getAccount(email) {
  const acc = localStorage.getItem(email);
  return acc ? JSON.parse(acc) : null;
}