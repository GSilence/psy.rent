const getBookingTypeName = (type) => {
  if (type === 'regular') {
    return 'Еженед.';
  }
  if (type === 'normal') {
    return 'Разовая';
  }
  if (type === 'reserv') {
    return 'Резерв';
  }
  if (type === 'group') {
    return 'Группа';
  }
  return '';
};

export default getBookingTypeName;
