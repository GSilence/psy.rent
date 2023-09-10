/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React from 'react';
import PropTypes from 'prop-types';
import { orderBy } from 'lodash';
import userDefaultLogo from '../../assets/images/defaultuserlogo.jpg';


function LocationPage({
  onSelectLocation, locations, selectedLocationId, onSetRoomInEdit, onSetLocationInEdit, onSelectRoomPhotos,
}) {
  return (
    <div className="content">
      <div className="content-wrapper">
        <div className="edit-wrapper">
          <div className="edit-left">
            {orderBy(orderBy(locations, 'orderIndex', ['asc']), 'status').map((location) => (
              <div
                className={`location-block ${location.id === selectedLocationId ? 'active' : ''} ${location.status === 'active' ? 'activated' : ''}`}
                key={location.id}
                onClick={() => onSelectLocation(location.id)}
              >
                <button className="btn__edit-location action-common" onClick={() => onSetLocationInEdit(location)} />
                <h3>{location.address}</h3>
                {/* Ниже в классе логика проверки на активная/не активная локация */}
                <h4 className={location.status === 'active' ? 'active' : ''}>{location.name}</h4>
                <p>{location.description}</p>
                <ul className="location-block__param">
                  <li>{location.phone}</li>
                  <li>{`C ${location.timeFrom}:00 до ${location.timeTo}:00`}</li>
                  <li>{location.email}</li>
                </ul>
              </div>
            ))}
            <div className="location-block action-common" onClick={() => onSetLocationInEdit({})}>
              <div className="location-block__plus">
                <p>Добавить новый адрес</p>
              </div>
            </div>
          </div>
          <div className="edit-right">
            <ul className="edit-room">
              <li>Тип/Название</li>
              <li>
                Чел. на м
                <sup>2</sup>
              </li>
              <li>Стоимость</li>
              <li>Описание</li>
              <li>Фото</li>
            </ul>
            {orderBy(orderBy(locations.find((l) => l.id === selectedLocationId)?.rooms, 'orderIndex', ['asc']), 'status').map((room) => (
              <ul className="edit-data" key={room.id}>
                <li className="edit-data__name">
                  <button className="action-common edit-data__btn" onClick={() => onSetRoomInEdit(room)} />
                  <span className="edit-data__type">{room.name}</span>
                  {/* <span className="edit-data__title">№1</span> */}
                </li>
                <li className="edit-data__area">
                  <span className="edit-data__count">{room.people}</span>
                  на
                  <span className="edit-data__sq">
                    {room.area}
                    м
                    <sup>2</sup>
                  </span>
                </li>
                <li className="edit-data__price action-common" />
                <li className="edit-data__description">
                  <p>{room.description}</p>
                </li>
                <li className="edit-data__img" onClick={() => onSelectRoomPhotos(room)} style={{ cursor: 'pointer' }}>
                  {room.photos.length > 0 && <span className="edit-data__img-counter">{room.photos.length}</span>}
                  <img src={room.photos[0]?.urlLink || userDefaultLogo} alt="Кабинет 1" />
                </li>
                <li><button className="action-common edit-data__delete" /></li>
              </ul>
            ))}
            <div className="edit-data action-common" onClick={() => onSetRoomInEdit({ roomCosts: [] })}>
              <div className="edit-room__plus">
                <p>Добавить кабинет или зал</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


LocationPage.propTypes = {
  onSelectLocation: PropTypes.func.isRequired,
  locations: PropTypes.arrayOf(PropTypes.shape()).isRequired,
  selectedLocationId: PropTypes.string,
  onSetRoomInEdit: PropTypes.func.isRequired,
  onSetLocationInEdit: PropTypes.func.isRequired,
  onSelectRoomPhotos: PropTypes.func.isRequired,
};

LocationPage.defaultProps = {
  selectedLocationId: null,
};


export default LocationPage;
