/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react/button-has-type */
/* eslint-disable max-len */
import React from 'react';
import PropTypes from 'prop-types';


function LoginPage({
  isLoading, onRegister, onLogin, isShowRegister, onRecoverPassword,
}) {
  return (
    <div className="main-page">
      <div className="main-page__wrapper">
        {isShowRegister && (
          <div className="main-page__left">
            <div className="main-page__left-header">
              <h2>Добро пожаловать на psy.rent</h2>
              <p>
                Заполните форму регистрации и вы сможете бронировать кабинеты в наших локациях. Список локаций
                {' '}
                <a href="#list-location">ниже</a>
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
              <label htmlFor="sum" className="typical-form__label typical-form__label_long">
                <input className="typical-form__input" name="pass" type="password" placeholder="Пароль" id="register-password" disabled={isLoading} />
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
            <label htmlFor="sum" className="typical-form__label typical-form__label_long">
              <input className="typical-form__input" name="pass" type="password" placeholder="Пароль" id="login-password" disabled={isLoading} />
            </label>
            <a
              onClick={onRecoverPassword}
              style={{
                fontSize: '12px', color: '#8cb4ff', margin: '-5px 0',
              }}
            >
              Восстановить пароль
            </a>
            <a className="action-close btn btn_yes btn_full" onClick={onLogin}>Войти</a>
          </form>
        </div>
      </div>
      <div>
        <h1 id="list-location">Почасовая аренда кабинетов для&nbsp;психологов</h1>
        <ul className="list-location">
          <li>
            МИГиП. Старомонетный переулок, 9, стр. 2 (
            <div className="show-loc show_loc-3 js-active">Карта</div>
            )
          </li>
          <li>
            Вознесенский. м. Охотный ряд, м. Тверская, Вознесенский пер., д. 20, стр. 3 (
            <div className="show-loc show_loc-1 js-active">Карта</div>
            )
          </li>
          <li>
            Пестовский. м. Таганская, м. Марксистская, Пестовский пер., д.9 (
            <div className="show-loc show_loc-2 js-active">Карта</div>
            )
          </li>
        </ul>
        <div className="gallery-list">
          <div className="gallery-item"><img src="images/cabinets/location-1.jpg" alt="" /></div>
          <div className="gallery-item"><img src="images/cabinets/location-2.jpg" alt="" /></div>
        </div>
        <div className="list-button">
          <button className="btn btn_yes btn_rounded rules-content js-active">Правила бронирования</button>
        </div>
        <div className="about-us">
          <p>Уютные кабинеты для индивидуальной работы с клиентами и просторные залы для тренингов в стильном трехэтажном особняке на Якиманке. Станции метро Третьяковская и Полянка в пешей доступности.</p>
          <h3>Аренда кабинетов:</h3>
          <ul>
            <li>При отмене бронирования за 48 часов возвращается 100% стоимости брони. При отмене за 24 часа возвращается 50%.</li>
            <li>При отмене менее чем за сутки — 10%.</li>
          </ul>
          <h3>Аренда залов:</h3>
          <ul>
            <li>Отмена до 10 рабочих дней — возврат 100% стоимости брони.</li>
            <li>Оплата производится на месте.</li>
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
};

export default LoginPage;
