
function login() {
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (password === "202404103") {
    document.querySelector(".login-container").style.display = "none";
    document.getElementById("main-menu").style.display = "block";
  } else {
    message.textContent = "ОШИБКА: ДОСТУП ЗАПРЕЩЁН";
  }
}

function openArchive() {
  document.getElementById("main-menu").style.display = "none";
  document.getElementById("archive-page").style.display = "block";
}

function backToMenu() {
  document.getElementById("archive-page").style.display = "none";
  document.getElementById("main-menu").style.display = "block";
}

function openDocument() {
  document.getElementById("archive-page").querySelector("h1").style.display = "none";
  document.getElementById("archive-page").querySelector(".subtitle").style.display = "none";
  document.querySelector("#archive-page > .archive-content").style.display = "none";
  document.querySelector("#archive-page > button").style.display = "none";

  document.getElementById("document-page").style.display = "block";
}

function closeDocument() {
  document.getElementById("document-page").style.display = "none";

  document.getElementById("archive-page").querySelector("h1").style.display = "";
  document.getElementById("archive-page").querySelector(".subtitle").style.display = "";
  document.querySelector("#archive-page > .archive-content").style.display = "";
  document.querySelector("#archive-page > button").style.display = "";
}
function showEmployeesError() {
  alert("ОШИБКА 403\nДОСТУП ЗАПРЕЩЁН");
}
function openIncidents() {
  document.getElementById("main-menu").style.display = "none";
  document.getElementById("incidents-page").style.display = "block";
}

function closeIncidents() {
  document.getElementById("incidents-page").style.display = "none";
  document.getElementById("main-menu").style.display = "block";
}
