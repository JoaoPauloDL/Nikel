// Modal (Bootstrap 5)
const myModal = new bootstrap.Modal("#transaction-modal");

let logged = sessionStorage.getItem("logged");
const session = localStorage.getItem("session");

let data = { transactions: [] };

// Navegação / logout
document.getElementById("button-logout").addEventListener("click", logout);
document.getElementById("transactions-button").addEventListener("click", () => {
  window.location.href = "transactions.html";
});

// ADICIONAR LANÇAMENTO
document.getElementById("transaction-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const value = parseFloat(document.getElementById("value-input").value);
  const description = document.getElementById("description-input").value.trim();
  const date = document.getElementById("date-input").value;
  const type = document.querySelector('input[name="type-input"]:checked').value;

  data.transactions.unshift({
    value: value,
    type: type, // "1" entrada | "2" saída
    description: description,
    date: date
  });

  // garante que exista uma chave de login para salvar como no vídeo
  if (!data.login) data.login = logged;

  saveData(data);
  e.target.reset();
  myModal.hide();

  // Atualiza listas e total
  getCashIn();
  getCashOut();
  getTotal();

  alert("Lançamento adicionado com sucesso.");
});

// INÍCIO / SESSÃO
checkLogged();

function checkLogged() {
  if (session) {
    sessionStorage.setItem("logged", session);
    logged = session;
  }

  if (!logged) {
    window.location.href = "index.html";
    return;
  }

  const dataUser = localStorage.getItem(logged);
  if (dataUser) {
    try {
      data = JSON.parse(dataUser) || { transactions: [] };
    } catch (e) {
      data = { transactions: [] };
    }
  }
  if (!Array.isArray(data.transactions)) data.transactions = [];

  getCashIn();
  getCashOut();
  getTotal();
}

function logout() {
  sessionStorage.removeItem("logged");
  localStorage.removeItem("session");
  window.location.href = "index.html";
}

// LISTAS
function getCashIn() {
  const transactions = data.transactions || [];
  const cashIn = transactions.filter((item) => item.type == "1");

  if (cashIn.length) {
    let cashInHtml = "";
    const limit = cashIn.length >= 5 ? 5 : cashIn.length;

    for (let index = 0; index < limit; index++) {
      cashInHtml += `
        <div class="row mb-4">
          <div class="col-12">
            <h3 class="fs-5">R$ ${cashIn[index].value.toFixed(2)}</h3>
            <div class="container p-0">
              <div class="row">
                <div class="col-12 col-md-8">
                  <p>${cashIn[index].description || ""}</p>
                </div>
                <div class="col-12 col-md-3 d-flex justify-content-end">
                  ${cashIn[index].date || ""}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    document.getElementById("cash-in-list").innerHTML = cashInHtml;
  } else {
    document.getElementById("cash-in-list").innerHTML = "";
  }
}

function getCashOut() {
  const transactions = data.transactions || [];
  const cashOut = transactions.filter((item) => item.type == "2");

  if (cashOut.length) {
    let cashOutHtml = "";
    const limit = cashOut.length >= 5 ? 5 : cashOut.length;

    for (let index = 0; index < limit; index++) {
      cashOutHtml += `
        <div class="row mb-4">
          <div class="col-12">
            <h3 class="fs-5">R$ ${cashOut[index].value.toFixed(2)}</h3>
            <div class="container p-0">
              <div class="row">
                <div class="col-12 col-md-8">
                  <p>${cashOut[index].description || ""}</p>
                </div>
                <div class="col-12 col-md-3 d-flex justify-content-end">
                  ${cashOut[index].date || ""}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    document.getElementById("cash-out-list").innerHTML = cashOutHtml;
  } else {
    document.getElementById("cash-out-list").innerHTML = "";
  }
}

function getTotal() {
  const transactions = data.transactions || [];
  let total = 0;

  transactions.forEach((item) => {
    if (item.type === "1") {
      total += item.value;
    } else {
      total -= item.value;
    }
  });

  document.getElementById("total").innerHTML = `R$ ${total.toFixed(2)}`;
}

function saveData(data) {
  // usa a mesma chave do vídeo (data.login); se não houver, usa 'logged'
  const key = data.login || logged;
  localStorage.setItem(key, JSON.stringify(data));
}