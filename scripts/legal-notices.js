document.querySelectorAll('[data-legal-dialog]').forEach((button) => {
   const dialog = document.getElementById(button.dataset.legalDialog);

   button.addEventListener('click', () => {
      dialog.showModal();
   });

   dialog.addEventListener('keydown', (event) => {
      event.stopPropagation();
   });
});
