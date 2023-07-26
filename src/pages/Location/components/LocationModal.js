/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';


function LocationModal({
  location, onCancelLocationInEdit, onSaveLocationInEdit,
}) {
  return (
    <>
      <div className="shadow active" />
      <div className="jsdata__edit-location modal-common modal__edit-location show-block">
        <div className="modal-mobile">
          <div className="modal-common__header">
            <h2>Редактирование адреса</h2>
            <button className="action-close btn__close" onClick={onCancelLocationInEdit} />
          </div>
          <label htmlFor="full-name" className="typical-form__label">
            <span>Полный адрес и название локации</span>
            <input className="typical-form__input input-editable" type="text" defaultValue={location.address} id="location-address" />
          </label>
          <div className="typical-form__2row">
            <label className="typical-form__label typical-form__label_50">
              <span>Состояние</span>
              <div className="switch-button switch-button__switch-deactive">
                <input className="typical-form__input switch-button-checkbox" type="checkbox" defaultChecked={location.status !== 'active'} id="location-status" />
                <div className="switch-button-label">
                  <div className="switch-button-label-span">Активировать</div>
                </div>
              </div>
            </label>
            <label htmlFor="short-name" className="typical-form__label typical-form__label_50">
              <span>Короткое название</span>
              <input className="typical-form__input input-editable" type="text" defaultValue={location.name} id="location-name" />
            </label>
          </div>
          <label htmlFor="comment" className="typical-form__label">
            <span>Описание</span>
            <textarea className="typical-form__input" defaultValue={location.description} id="location-description" />
          </label>
          <div className="typical-form__2row">
            <label htmlFor="email" className="typical-form__label typical-form__label_50">
              <span>Email</span>
              <input className="typical-form__input input-editable" type="text" defaultValue={location.email} id="location-email" />
            </label>
            <label htmlFor="phone" className="typical-form__label typical-form__label_50">
              <span>Телефон(ы)</span>
              <input className="typical-form__input input-editable" type="text" defaultValue={location.phone} id="location-phone" />
            </label>
            <label htmlFor="time-work" className="typical-form__label typical-form__label_50">
              <span>Время работы с</span>
              <input className="typical-form__input input-editable" type="number" defaultValue={location.timeFrom} id="location-timeFrom" />
            </label>
            <label htmlFor="time-work" className="typical-form__label typical-form__label_50">
              <span>Время работы по</span>
              <input className="typical-form__input input-editable" type="number" defaultValue={location.timeTo} id="location-timeTo" />
            </label>
            <label htmlFor="email" className="typical-form__label typical-form__label_50">
              <span>Порядковый номер в выдаче</span>
              <input className="typical-form__input input-editable" type="number" defaultValue={location.orderIndex} id="location-orderIndex" />
            </label>
          </div>
          <div className="yes-no">
            <button className="action-close btn btn_yes btn_rounded" onClick={onSaveLocationInEdit}>Сохранить</button>
            <button className="action-close btn btn_no btn_rounded" onClick={onCancelLocationInEdit}>Отменить</button>
          </div>
        </div>
      </div>
    </>
  );
}

LocationModal.propTypes = {
  location: PropTypes.shape().isRequired,
  onCancelLocationInEdit: PropTypes.func.isRequired,
  onSaveLocationInEdit: PropTypes.func.isRequired,
};


export default LocationModal;
