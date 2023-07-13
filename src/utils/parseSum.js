const parseSum = (sum) => {
  if (!sum) {
    return '00 руб';
  }
  const stringSum = sum.toFixed(2);
  return `${stringSum.split('.')[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} руб`;
};

export default parseSum;

