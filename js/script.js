const modal = document.getElementById("modal");
const incluirProdutoBtn = document.getElementById("adicionar-btn");
const cancelarBtn = document.getElementById("cancelar-btn");

incluirProdutoBtn.onclick = function () {
  modal.style.display = "flex";
};

cancelarBtn.onclick = function () {
  modal.style.display = "none";
};

window.onclick = function (e) {
  if (e.target == modal) {
    modal.style.display = "none";
  }
};
