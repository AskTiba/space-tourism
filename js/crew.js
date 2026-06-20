(async function init() {
  await loadData();
  const members = getCrew();
  if (!members.length) return;

  const dots = document.querySelectorAll('.crew-dot');
  const img = document.getElementById('crew-image');
  const role = document.getElementById('crew-role');
  const name = document.getElementById('crew-name');
  const bio = document.getElementById('crew-bio');

  function setMember(index) {
    const m = members[index];

    dots.forEach((dot, i) => {
      dot.setAttribute('aria-selected', i === index);
    });

    img.src = m.images.png;
    img.alt = m.name;
    role.textContent = m.role;
    name.textContent = m.name;
    bio.textContent = m.bio;
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      setMember(parseInt(dot.dataset.crew));
    });
  });

  setMember(0);
})();
