document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault();
  const theme = document.getElementById("theme").value;
  alert(`Theme "${theme}" applied!`);
});
