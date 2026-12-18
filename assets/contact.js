for (const link of document.querySelectorAll('a[data-umn-id]')) {
  link.href = 'mailto:' + link.dataset.umnId + '@' + 'umn.edu';
  link.hidden = false;
}
