const toggle = document.getElementById('toggle-dark').querySelector('input');

toggle.addEventListener('change', function () {
  document.body.classList.toggle('dark-mode', this.checked);
});
