export function openModal() {
  const modal = document.getElementById("modal");
  const modalOpenBtn = document.getElementById("open-modal");
  const modalCloseBtn = document.getElementById("modal-close");

  function showModal() {
    modal.style.display = "block";
  }
  function closeModal() {
    modal.style.display = "none";
  }
  modalOpenBtn.addEventListener("click", showModal);
  modalCloseBtn.addEventListener("click", closeModal);
}
