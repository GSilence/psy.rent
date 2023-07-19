/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';


function BookingModal({
  booking, onSaveBooking, onCancelBooking, onReservBooking, users,
}) {
  return (
    <>
      <div className="shadow active" />
      <div className="modal-order modal-common jsdata__modal-create_room show-block">
        <div className="modal-mobile">
          <div className="modal-common__header">
            <h2>Добавить бронь в выбранные слоты</h2>
            <button className="action-close btn__close" onClick={onCancelBooking} />
          </div>
          {/* <div className="typical-form__2row typical-form__switch">
            <label className="typical-form__label typical-form__label_50">
              <span>Вид бронирования</span>
              <div className="switch-button switch-button__room">
                <input className="typical-form__input switch-button-checkbox" type="checkbox" />
                <div className="switch-button-label">
                  <div className="switch-button-label-span">Зал</div>
                </div>
              </div>
            </label>
          </div> */}
          <div className="typical-form__2row">
            <label htmlFor="phone" className="typical-form__label typical-form__label_50">
              <span>Пользователь</span>
              <select name="user" className="typical-form__input input-editable" id="form-user">
                {users.map((u) => <option key={u.id} value={u.id}>{u.fullName}</option>)}
              </select>
            </label>
            <label htmlFor="phone" className="typical-form__label typical-form__label_50">
              <span>Индивидуальная стоимость (₽)</span>
              <input className="typical-form__input input-editable" name="cost" type="number" placeholder={booking.cost} id="form-cost" />
            </label>
          </div>
          <label htmlFor="phone" className="typical-form__label">
            <span>Комментарий</span>
            <textarea className="typical-form__input" name="comment" placeholder="Комментарий" id="form-comment" />
          </label>
          <div className="modal-btns">
            <button className="action-close btn btn_yes btn_rounded" onClick={onSaveBooking}>Создать</button>
            <button className="action-close btn btn_no btn_rounded" onClick={onCancelBooking}>Закрыть</button>
            <button className="action-close btn btn_yes btn_rounded" onClick={onReservBooking}>Зарезервировать</button>
          </div>
        </div>
      </div>
    </>
  );
}

BookingModal.propTypes = {
  booking: PropTypes.shape().isRequired,
  onSaveBooking: PropTypes.func.isRequired,
  onCancelBooking: PropTypes.func.isRequired,
  onReservBooking: PropTypes.func.isRequired,
  users: PropTypes.arrayOf(PropTypes.shape()).isRequired,
};

// BookingModal.defaultProps = {
// };

export default BookingModal;
