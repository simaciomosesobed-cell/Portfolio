$(window).on("load", function () {
  setTimeout(function () {
    $("#loader").fadeOut(500);
  }, 500);
});


if ($("#menu-toggle").length) {
  $("#menu-toggle").click(function () {
    $("#menu").slideToggle();
  });
}


$("#loginForm").submit(function (e) {
  e.preventDefault();

  let username = $("#username").val();
  let password = $("#password").val();

  if (username === "" || password === "") {
    $("#notify").text("Please enter username and password!");
  } else {
    $("#notify").text("Login successfully!");

    setTimeout(function () {
      window.location.href = "index.html";
    }, 1000);
  }
});