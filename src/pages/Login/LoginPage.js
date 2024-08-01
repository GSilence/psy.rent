/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/button-has-type */
/* eslint-disable max-len */
import React from 'react';
import PropTypes from 'prop-types';


function LoginPage({
  isLoading, onRegister, onLogin, isShowRegister, onRecoverPassword, isShowPasswordLogin, onShowPasswordLogin, isShowPasswordReg, onShowPasswordReg,
}) {
  return (
    <div className="main-page">
      <div className="main-page__wrapper">
        {isShowRegister && (
          <div className="main-page__left">
            <div className="main-page__left-header">
              <h2>Добро пожаловать на psy.rent</h2>
              <p>
                Заполните форму регистрации и вы сможете бронировать кабинеты в наших локациях.
                {' '}
                <a href="#list-location">Читать правила бронирования.</a>
              </p>
            </div>
            <form action="" className="typical-form form-registration typical-form__white-input">
              <label htmlFor="fio" className="typical-form__label typical-form__label_50">
                <input className="typical-form__input" name="name" type="text" placeholder="Фамилия" id="register-lastName" disabled={isLoading} />
              </label>
              <label htmlFor="fio" className="typical-form__label typical-form__label_50">
                <input className="typical-form__input" name="name" type="text" placeholder="Имя" id="register-firstName" disabled={isLoading} />
              </label>
              <label htmlFor="fio" className="typical-form__label typical-form__label_long">
                <input className="typical-form__input" name="email" type="text" placeholder="E-mail" id="register-email" disabled={isLoading} />
              </label>
              <label htmlFor="sum" className="typical-form__label typical-form__label_long">
                <input className="typical-form__input" name="pass" type="text" placeholder="Телефон" id="register-phone" disabled={isLoading} />
              </label>
              <label htmlFor="sum" className="typical-form__label typical-form__label_long" style={{ position: 'relative' }}>
                <input className="typical-form__input" name="pass" type={isShowPasswordReg ? 'text' : 'password'} placeholder="Пароль" id="register-password" disabled={isLoading} />
                <a
                  onClick={onShowPasswordReg}
                  style={{
                    position: 'absolute', top: '40%', right: '3%', fontSize: '11px', color: '#0074cc',
                  }}
                >
                  {isShowPasswordReg ? 'скрыть' : 'показать'}
                </a>
              </label>
              <p className="typical-form__lic-text">
                Нажимая на кнопку «Зарегистрироваться», вы соглашаетесь с
                {' '}
                <a href="#">правилами сайта</a>
                {' '}
                и
                {' '}
                <a href="#">политикой конфиденциальности</a>
                .
              </p>
              <a className="action-close btn btn_yes btn_full" onClick={onRegister}>Зарегистрироваться</a>
            </form>
          </div>
        )}
        <div className="main-page__right">
          <form action="" className="typical-form form-auth">
            <div className="modal-common__header h2_nomaring">
              <h2>Авторизация</h2>
            </div>
            <label htmlFor="fio" className="typical-form__label typical-form__label_long">
              <input className="typical-form__input" name="email" type="text" placeholder="Введите свою почту" id="login-email" disabled={isLoading} />
            </label>
            <label htmlFor="sum" className="typical-form__label typical-form__label_long" style={{ position: 'relative' }}>
              <input className="typical-form__input" name="pass" type={isShowPasswordLogin ? 'text' : 'password'} placeholder="Пароль" id="login-password" disabled={isLoading} />
              <a
                onClick={onShowPasswordLogin}
                style={{
                  position: 'absolute', top: '40%', right: '3%', fontSize: '11px', color: '#0074cc',
                }}
              >
                {isShowPasswordLogin ? 'скрыть' : 'показать'}
              </a>
            </label>
            <a className="action-close btn btn_yes btn_full" onClick={onLogin}>Войти</a>
            <a
              onClick={onRecoverPassword}
              className="forget-password"
            >
              Восстановить пароль
            </a>
          </form>
        </div>
      </div>
      <div className="white-zone">
        <div id="list-location" className="about-us">
          <h2>Просим Вас перед началом и после завершения аренды подойти к нашему администратору на ресепшен</h2>
          <h2>Условия бронирования кабинетов:</h2>
          <ul>
            <li>Вы можете бронировать кабинеты на 2-4 недели вперед с текущей даты.</li>
            <li>Календарь бронирования и баланс доступен в профиле пользователя.</li>
            <li>При задолженности более 3000 руб. блокируется возможность бронирования кабинетов; более 5000 руб. – залов, в т.ч. через администратора.</li>
            <li>Задолженность необходимо погасить не позднее 21 календарного дня с даты последней аренды.</li>
            <li>Пополнения баланса осуществляется только через администратора.</li>
            <li>У вас может быть только один аккаунт в системе Psy rent.</li>
            <li>Если вы бронируете зал через раздел «Кабинеты», то можете его использовать только для индивидуальной работы (до 3 человек). Для работы с группой вам необходимо забронировать зал как «Залы».</li>
          </ul>

          <h2>Условия бронирования залов:</h2>
          <ul>
            <li>Зал в качестве кабинета можно забронировать только для трех человек, одновременно находящихся в помещении.</li>
            <li>Если зал забронирован как кабинет, но приходит больше трех человек, администратор автоматически меняет бронь с кабинета на зал, в следствие чего меняется цена.</li>
          </ul>

          <h2>Правила отмены бронирования:</h2>
          <ul>
            <li>Отмена брони кабинета или зала доступна онлайн в профиле пользователя.</li>
            <li>При отмене бронирования кабинета более, чем за 24 часа до наступления часа бронирования, возврат составит 100% от стоимости брони. При отмене менее, чем за 24 часа до наступления часа бронирования, возврат составит 10% от стоимости.</li>
            <li>При отмене бронирования зала более, чем за 7 дней до даты бронирования, возврат составит 100% от стоимости брони. При отмене в промежуток от 7 до 3 дней до наступления часа бронирования, возврат - 50% стоимости брони. При отмене менее, чем за 3 дня до наступления даты бронирования, возврата стоимости нет.</li>
            <li>
              <b>Вне зависимости от причин</b>
              {' '}
              вашего отсутствия в забронированные часы, время аренды оплачивается полностью.
            </li>
          </ul>

          <h2>Просим вас соблюдать следующие этические правила:</h2>
          <ul>
            <li>При аренде кабинета на 1 час в вашем распоряжении 50 минут на сессию и 5 минут для приведения помещения в порядок перед следующим клиентом.</li>
            <li>Освобождение кабинета позже указанного времени автоматически приравнивается к продлению аренды на следующий час.</li>
            <li>Занимать кабинет допускается за 3-5 мин до начала времени, указанного при бронировании только при разрешении администратора.</li>
            <li>Если у вас возникла необходимость продления сессии на следующий час, вам необходимо за 5 минут до конца текущего часа подойти к администратору и согласовать возможность бронирования. Самостоятельное бронирование в данной ситуации запрещено.</li>
            <li>Находиться в кабинете/зале в перерывах между забронированным временем без согласования с администратором на ресепшен запрещено.</li>
            <li>После окончания сессии просим внимательно проверить, нет ли в кабинете оставленных вещей и/или мусора; расставить вещи и стулья по своим местам, если их расположение менялось во время вашей сессии, закрыть окна, выключить технику, если включали.</li>
            <li>Пожалуйста, пульты от кондиционеров и телевизоров оставляйте в кабинете.</li>
            <li>Запрещено пользоваться открытым огнем, в том числе зажигать свечи, в т.ч. ароматические, праздничные, благовония и др. источники ароматов.</li>
            <li>Самостоятельное открытие/закрытие перегородок запрещено.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

LoginPage.propTypes = {
  isLoading: PropTypes.bool.isRequired,
  onRegister: PropTypes.func.isRequired,
  onLogin: PropTypes.func.isRequired,
  isShowRegister: PropTypes.bool.isRequired,
  onRecoverPassword: PropTypes.func.isRequired,
  onShowPasswordLogin: PropTypes.func.isRequired,
  isShowPasswordLogin: PropTypes.bool.isRequired,
  onShowPasswordReg: PropTypes.func.isRequired,
  isShowPasswordReg: PropTypes.bool.isRequired,
};

export default LoginPage;
