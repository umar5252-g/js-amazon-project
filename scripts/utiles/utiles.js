export function formattingCurrency(productId) {
  return (productId / 100).toFixed(2);
}

export default formattingCurrency;
