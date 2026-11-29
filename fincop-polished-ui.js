/* Shared modal accessibility helpers */
document.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var dialogs=[...document.querySelectorAll('.modal-bg.show')];if(dialogs.length&&typeof closeModal==='function'){closeModal(dialogs[dialogs.length-1].id)}});
document.addEventListener('click',function(e){if(e.target.classList&&e.target.classList.contains('modal-bg')&&e.target.classList.contains('show')&&typeof closeModal==='function'){closeModal(e.target.id)}});
