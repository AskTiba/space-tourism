const dataCache = {};

async function loadData() {
  if (dataCache.all) return dataCache.all;
  const res = await fetch('data.json');
  dataCache.all = await res.json();
  return dataCache.all;
}

function getDestinations() {
  return dataCache.all?.destinations ?? [];
}

function getCrew() {
  return dataCache.all?.crew ?? [];
}

function getTechnology() {
  return dataCache.all?.technology ?? [];
}
