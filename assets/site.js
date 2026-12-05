// Screenshot lightbox. Without JavaScript, each image link simply opens the full-size PNG.
(function () {
  var box = document.getElementById('lightbox');
  if (!box || typeof box.showModal !== 'function') return;
  var img = document.getElementById('lightbox-img');
  var title = document.getElementById('lightbox-title');
  var caption = document.getElementById('lightbox-caption');
  var opener = null;

  document.querySelectorAll('a.zoom').forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      opener = link;
      var thumb = link.querySelector('img');
      img.src = link.getAttribute('href');
      img.alt = thumb ? thumb.alt : '';
      title.textContent = link.dataset.title || '';
      caption.textContent = link.dataset.caption || '';
      box.showModal();
      box.scrollTop = 0;
    });
  });

  box.querySelector('[data-close]').addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (event) { if (event.target === box) box.close(); });
  box.addEventListener('close', function () {
    img.src = 'data:,';
    if (opener) opener.focus();
  });
})();
