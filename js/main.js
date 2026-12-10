document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', () => {
    const toggle = document.getElementById('menu-toggle');
    if (toggle) toggle.checked = false;
  });
});
