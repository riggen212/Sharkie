/**
 * @file Connects each legal button to its dialog and prevents key presses inside
 * the dialog from reaching the game controls.
 */
/** Connects one legal button to its dialog. */
document.querySelectorAll('[data-legal-dialog]').forEach((button) => {
   const dialog = document.getElementById(button.dataset.legalDialog);

   /** Opens the legal dialog linked to this button. */
   button.addEventListener('click', () => {
      dialog.showModal();
   });

   /** Keeps key presses in the legal dialog from reaching the game controls. */
   dialog.addEventListener('keydown', (event) => {
      event.stopPropagation();
   });
});
