// Function for ClickEvents
function ClickThroughMenu(menuButtonId, menuId) {
  const menuButton = document.querySelector(menuButtonId);
  const menu = document.querySelector(menuId);
  menuButton.addEventListener('click', function () {
    menu.classList.toggle('active');
    menuButton.classList.toggle('active');
    document.body.classList.toggle('active');
  });
}

const MainMenu = new ClickThroughMenu('.open-mobile', '.side-zone');