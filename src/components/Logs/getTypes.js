const getTypes = (type) => {
  switch (type) {
    case 'finance':
      return 'Изменение баланса';
    case 'system':
      return 'Вход на сайт,Регистрация на сайте,Установка пароля,Выход из аккаунта';
    case 'booking':
      return 'Удаление брони,Создание брони';
    case 'administration':
      return 'Редактирование здания,Добавление помещения,Редактирование помещения,Добавление здания';
    case 'financeAndBooking':
      return 'Изменение баланса,Удаление брони,Создание брони';
    default: return null;
  }
};

export default getTypes;
