const login_btn = document.getElementById("login_btn");
const email_input = document.getElementById("email_input");
const password_input = document.getElementById("password_input");

login_btn.addEventListener("click", () => {
  email_input.value = "";
  password_input.value = "";
});
