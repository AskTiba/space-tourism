(async function init() {
  await loadData();
  const techs = getTechnology();
  if (!techs.length) return;

  const numbers = document.querySelectorAll('.technology-number');
  const img = document.getElementById('technology-image');
  const name = document.getElementById('technology-name');
  const desc = document.getElementById('technology-description');

  function setTechnology(index) {
    const t = techs[index];

    numbers.forEach((num, i) => {
      num.setAttribute('aria-selected', i === index);
    });

    img.src = t.images.portrait;
    img.alt = t.name;
    name.textContent = t.name;
    desc.textContent = t.description;
  }

  numbers.forEach((num) => {
    num.addEventListener('click', () => {
      setTechnology(parseInt(num.dataset.technology));
    });
  });

  setTechnology(0);
})();
