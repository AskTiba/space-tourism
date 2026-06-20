(async function init() {
  await loadData();
  const destinations = getDestinations();
  if (!destinations.length) return;

  const tabs = document.querySelectorAll('.destination-tab');
  const img = document.getElementById('destination-image');
  const name = document.getElementById('destination-name');
  const desc = document.getElementById('destination-description');
  const distance = document.getElementById('destination-distance');
  const travel = document.getElementById('destination-travel');

  function setDestination(index) {
    const d = destinations[index];

    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === index);
    });

    img.src = d.images.png;
    img.alt = d.name;
    name.textContent = d.name;
    desc.textContent = d.description;
    distance.textContent = d.distance;
    travel.textContent = d.travel;
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setDestination(parseInt(tab.dataset.destination));
    });
  });

  setDestination(0);
})();
