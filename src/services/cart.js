const CART_KEY = 'learnsphere_cart';

export function getCartItems() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

export function addToCart(course) {
  const cart = getCartItems();
  const exists = cart.some((item) => item.id === course.id);

  if (!exists) {
    const nextCart = [
      ...cart,
      {
        id: course.id,
        title: course.title,
        instructor: course.instructor,
        category: course.category,
        price: course.price,
        image: course.image,
        duration: course.duration,
        level: course.level,
      },
    ];

    localStorage.setItem(CART_KEY, JSON.stringify(nextCart));
    window.dispatchEvent(new Event('cartUpdated'));

    return { added: true, cart: nextCart };
  }

  return { added: false, cart };
}

export function removeFromCart(courseId) {
  const nextCart = getCartItems().filter((item) => item.id !== courseId);

  localStorage.setItem(CART_KEY, JSON.stringify(nextCart));
  window.dispatchEvent(new Event('cartUpdated'));

  return nextCart;
}

export function clearCart() {
  localStorage.removeItem(CART_KEY);
  window.dispatchEvent(new Event('cartUpdated'));
}