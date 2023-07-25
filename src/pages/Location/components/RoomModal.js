/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';


function RoomModal({
  location, onCancelRoomInEdit, onSaveRoomInEdit,
}) {
  return (
    <>
      <div className="shadow active" />
      <div className="jsdata__edit-cabinet modal-common modal__edit-cabinet show-block">
        <div className="modal-mobile">
          <div className="modal-common__header">
            <h2>Редактирование помещения</h2>
            <button className="action-close btn__close" />
          </div>
          <div className="typical-form__2row">
            <label className="typical-form__label typical-form__label_50">
              <span>Вид помещения</span>
              <div className="switch-button switch-button__switch-space">
                <input className="typical-form__input switch-button-checkbox" type="checkbox" />
                <div className="switch-button-label">
                  <div className="switch-button-label-span">Кабинет</div>
                </div>
              </div>
            </label>
            <label htmlFor="phone" className="typical-form__label typical-form__label_50">
              <span>Название кабинета\зала</span>
              <input className="typical-form__input input-editable" name="users" type="text" placeholder="listusers" value="Кабинет №1" />
            </label>
          </div>
          <label htmlFor="phone" className="typical-form__label">
            <span>Комментарий</span>
            <textarea className="typical-form__input" name="comment" placeholder="Комментарий">Описаине и возможность его поменять. Длина не зафиксироваана, может быть любой. Желательно сделать как визуальный редактор, чтобы тег P сам прописывался при переносе строки.</textarea>
          </label>
          <div className="typical-form__2row">
            <label htmlFor="phone" className="typical-form__label typical-form__label_50">
              <span>
                Площадь (м
                <sup>2</sup>
                )
              </span>
              <input className="typical-form__input input-editable" name="users" type="text" placeholder="Площадь помещения" value="11" />
            </label>
            <label htmlFor="email" className="typical-form__label typical-form__label_50">
              <span>Вместимость (чел)</span>
              <input className="typical-form__input input-editable" name="date" type="text" placeholder="Количество человек" value="12" />
            </label>
            <label htmlFor="email" className="typical-form__label typical-form__label_50">
              <span>Порядковый номер в выдаче</span>
              <input className="typical-form__input input-editable" name="date" type="text" placeholder="Порядок в списке" value="1" />
            </label>
            <label className="typical-form__label typical-form__label_50">
              <span>Состояние</span>
              <div className="switch-button switch-button__switch-deactive">
                <input className="typical-form__input switch-button-checkbox" type="checkbox" />
                <div className="switch-button-label">
                  <div className="switch-button-label-span">Активировать</div>
                </div>
              </div>
            </label>
          </div>
          <div className="yes-no">
            <button className="action-close btn btn_yes btn_rounded">Сохранить</button>
            <button className="action-close btn btn_no btn_rounded">Отменить</button>
          </div>
        </div>
      </div>
    </>
  );
}

RoomModal.propTypes = {
  location: PropTypes.shape().isRequired,
  onCancelRoomInEdit: PropTypes.func.isRequired,
  onSaveRoomInEdit: PropTypes.func.isRequired,
};


export default RoomModal;
