import { formatCurrency } from './format';

/**
 * Пять функций из практического задания по JavaScript.
 * Они не зависят от React и используются в демонстрационном блоке.
 */
export const formatPrice = (price) => formatCurrency(price);

export const calculateDiscount = (price, discountPercent) =>
  (Number(price) * Number(discountPercent)) / 100;

export const calculateFinalPrice = (price, discountPercent) =>
  Number(price) - calculateDiscount(price, discountPercent);

export const getProductStatus = (product) =>
  product && product.isAvailable ? 'В наличии' : 'Нет в наличии';

export const createProductSummary = (product) => {
  if (!product) return '';
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  const status = getProductStatus(product);
  return `${product.title}: ${formatPrice(finalPrice)}. Статус: ${status}.`;
};

export const demoProduct = {
  id: 1,
  title: 'Тихая нота',
  category: 'woody',
  price: 9800,
  discountPercent: 10,
  rating: 4.7,
  isAvailable: true,
};
