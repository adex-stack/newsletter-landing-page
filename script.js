const form =
document.getElementById("newsletterForm");

const email =
document.getElementById("email");

const errorMsg =
document.getElementById("errorMsg");

form.addEventListener("submit", function(e){

  e.preventDefault();

  const emailValue =
  email.value.trim();

  // EMAIL VALIDATION
  const validEmail =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // EMPTY
  if(emailValue === ""){

    errorMsg.innerText =
    "Email is required";

  }

  // INVALID
  else if(!validEmail.test(emailValue)){

    errorMsg.innerText =
    "Valid email required";

  }

  // SUCCESS
  else{

    errorMsg.innerText = "";

    // REDIRECT TO SUCCESS PAGE
    window.location.href =
    "success.html";

  }

});