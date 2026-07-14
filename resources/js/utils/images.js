export function platImageUrl(plat, size = '400') {
  const name = plat?.name || 'Plat';
  if (plat?.image) return plat.image;
  return `https://placehold.co/${size}x${Math.round(size * 0.75)}/E85D2C/white?text=${encodeURIComponent(name)}`;
}

export function platImageOnError(e) {
  const name = e.target.getAttribute('data-plat-name') || 'Plat';
  e.target.src = `https://placehold.co/400x300/E85D2C/white?text=${encodeURIComponent(name)}`;
  e.target.onerror = null;
}

export function restaurantImageUrl(restaurant, size = '400') {
  const name = restaurant?.name || 'Restaurant';
  if (restaurant?.image) return restaurant.image;
  return `https://placehold.co/${size}x${Math.round(size * 0.75)}/E85D2C/white?text=${encodeURIComponent(name)}`;
}

export function restaurantImageOnError(e) {
  const name = e.target.getAttribute('data-restaurant-name') || 'Restaurant';
  e.target.src = `https://placehold.co/800x400/E85D2C/white?text=${encodeURIComponent(name)}`;
  e.target.onerror = null;
}
