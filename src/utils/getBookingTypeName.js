const getBookingTypeName = (type, isDateEnd) => {
  if (type === 'reserv') {
    return 'Резерв';
  }
  if (type === 'group' && !isDateEnd) {
    return 'Группа';
  }
  if (type === 'group' && isDateEnd) {
    return 'Группа Еженед.';
  }
  if (type === 'room' && !isDateEnd) {
    return 'Кабинет';
  }
  if (type === 'room' && isDateEnd) {
    return 'Кабинет Еженед.';
  }
  return '';
};

export default getBookingTypeName;
