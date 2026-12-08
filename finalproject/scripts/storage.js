
const key = 'voltRideFavorites';

export function getFavorites() {
  const stored = localStorage.getItem(key);
  if (stored) {
    return JSON.parse(stored);
  }
  return [];
}

export function addFavorite(id) {
  const list = getFavorites();
  if (list.indexOf(id) === -1) {
    list.push(id);
    localStorage.setItem(key, JSON.stringify(list));
  }
}

export function removeFavorite(id) {
  let list = getFavorites();
  const newList = list.filter(function(favId) {
    return favId !== id;
  });
  localStorage.setItem(key, JSON.stringify(newList));
}

export function checkFavorite(id) {
  const list = getFavorites();
  if (list.indexOf(id) !== -1) {
    return true;
  }
  return false;
}