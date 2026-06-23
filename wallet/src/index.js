const generateCardNumber = () => {
  let cardNumber = '4'; // Visa
  for (let i = 0; i < 15; i++) {
    cardNumber += Math.floor(Math.random() * 10).toString();
  }
  // formatted
  return cardNumber.match(/.{1,4}/g).join(' ');
};

const generateCVV = () => {
  let cvv = '';
  for (let i = 0; i < 3; i++) {
    cvv += Math.floor(Math.random() * 10).toString();
  }
  return cvv;
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

module.exports = {
  name: 'wallet',
  version: '0.1.0',
  generateCardNumber,
  generateCVV,
  formatCurrency
};
