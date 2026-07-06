const generateCardNumber = () => {
  let cardNumber = '4';
  for (let i = 0; i < 15; i++) {
    cardNumber += Math.floor(Math.random() * 10).toString();
  }
  return cardNumber.match(/.{1,4}/g).join(' ');
};

const generateCVV = () => {
  let cvv = '';
  for (let i = 0; i < 3; i++) {
    cvv += Math.floor(Math.random() * 10).toString();
  }
  return cvv;
};

const formatCardNumber = (cardNumber) => {
  if (!cardNumber) return '**** **** **** ****';
  const cleaned = cardNumber.replace(/\s+/g, '');
  return cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

module.exports = {
  generateCardNumber,
  generateCVV,
  formatCardNumber,
  formatCurrency
};
