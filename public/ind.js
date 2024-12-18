document.addEventListener('DOMContentLoaded', function() {
  // Function for ClickEvents
  function ClickThroughMenu(menuButtonId, menuId) {
    const menuButton = document.querySelector(menuButtonId);
    const menu = document.querySelector(menuId);
    menuButton.addEventListener('click', function () {
      menu.classList.toggle('active');
      menuButton.classList.toggle('active');
      document.body.classList.toggle('overflow');
    });
  }

  const MainMenu = new ClickThroughMenu('.open-mobile', '.side-zone');
});



document.addEventListener('DOMContentLoaded', () => {
  // Создаем MutationObserver для отслеживания изменений в DOM
  const observer = new MutationObserver(() => {
      const tableRows = document.querySelectorAll('.calendar-list__row');

      tableRows.forEach((row) => {
          if (row.dataset.observed) return; // Пропускаем уже обработанные списки

          row.dataset.observed = 'true'; // Помечаем список как обработанный

          const hiddenTitle = row.querySelector('.calendar-list__title-hidden');
          const visibleTitle = row.querySelector('.calendar-list__title_visible');

          if (!hiddenTitle || !visibleTitle) return;

          // Применяем IntersectionObserver для видимого заголовка
          const intersectionObserver = new IntersectionObserver(
              ([entry]) => {
                  if (entry.boundingClientRect.top <= 0 && !entry.isIntersecting) {
                      hiddenTitle.style.display = 'block';
                      updateHiddenTitlePosition(hiddenTitle, row);
                  } else {
                      hiddenTitle.style.display = 'none';
                  }
              },
              { root: null, threshold: 0 } // Наблюдаем за пределами экрана
          );

          intersectionObserver.observe(visibleTitle);

          // Обновляем видимость и позицию заголовков при вертикальной прокрутке
          window.addEventListener('scroll', () => {
              updateAllHiddenTitles();
          });
      });
  });

  // Функция для обновления всех скрытых заголовков
  function updateAllHiddenTitles() {
      const hiddenTitles = document.querySelectorAll('.calendar-list__title-hidden');
      hiddenTitles.forEach((hiddenTitle) => {
          const parentRow = hiddenTitle.closest('.calendar-list__row');
          const visibleTitle = parentRow.querySelector('.calendar-list__title_visible');

          if (parentRow && visibleTitle) {
              const visibleRect = visibleTitle.getBoundingClientRect();
              const isOutOfView = visibleRect.top <= 0 && visibleRect.bottom <= 0;

              // Переключаем видимость
              if (isOutOfView) {
                  hiddenTitle.style.display = 'block';
                  updateHiddenTitlePosition(hiddenTitle, parentRow);
              } else {
                  hiddenTitle.style.display = 'none';
              }
          }
      });
  }

  // Функция для обновления позиции одного скрытого заголовка
  function updateHiddenTitlePosition(hiddenTitle, parentRow) {
      const parentRect = parentRow.getBoundingClientRect();

      // Привязываем заголовок к верхнему краю родителя
      hiddenTitle.style.top = `${Math.max(0, -parentRect.top)}px`;
      hiddenTitle.style.left = `0`; // Привязываем только горизонтально к родителю
  }

  // Запускаем MutationObserver
  observer.observe(document.body, {
      childList: true,
      subtree: true,
  });
});


window.onload = () => {
    // Функция для работы с куки
function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
}

function setCookie(name, value, days) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = `; expires=${date.toUTCString()}`;
    }
    document.cookie = `${name}=${value || ""}${expires}; path=/`;
}

// Основной код
window.addEventListener('DOMContentLoaded', () => {
    const modal = document.querySelector('.modal-change');
    const closeButton = modal?.querySelector('.modal-change__close');

    // Проверяем наличие куки
    if (!getCookie('lookmodalPrice')) {
        modal?.classList.add('show');
    }

    // Закрытие модального окна и установка куки
    closeButton?.addEventListener('click', () => {
        setCookie('lookmodalPrice', 'true', 30); // Срок действия куки 30 дней
        modal?.classList.remove('show');
    });
});
    // Ваш код для модального окна
    const modal = document.querySelector('.modal-change');
    const closeButton = modal?.querySelector('.modal-change__close');
  
    if (!document.cookie.includes('lookmodalPrice')) {
      modal?.classList.add('show');
    }
  
    closeButton?.addEventListener('click', () => {
      document.cookie = 'lookmodalPrice=true; path=/; max-age=' + 30 * 24 * 60 * 60;
      modal?.classList.remove('show');
    });
  };