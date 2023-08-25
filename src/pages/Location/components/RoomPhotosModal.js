/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable react/button-has-type */
/* eslint-disable jsx-a11y/control-has-associated-label */
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import iconAdd from '../../../assets/images/icon-add.svg';
import { uploadFile } from '../../../utils/http';


function RoomPhotosModal({
  room, onCancelRoomPhotos, onSaveRoomPhotos,
}) {
  const [photos, setPhotos] = useState([]);
  const [newPhoto, setNewPhoto] = useState(null);

  useEffect(() => {
    if (newPhoto) {
      setPhotos([...photos, newPhoto]);
      setNewPhoto(null);
    }
  }, [newPhoto]);

  useEffect(() => {
    setPhotos(room.photos);
    const fileInput = document.getElementById('room-photo-upload');
    if (fileInput) {
      fileInput.addEventListener('change', (event) => {
        const { files } = event.target;
        const file = files[0];

        if (file) {
          const form = new FormData();
          const headers = {
            'Content-Type': 'multipart/form-data',
          };
          form.append('file', file);
          uploadFile(form, headers)
            .then((res) => setNewPhoto(res));
        }
      });
    }
  }, []);

  const onRemove = (photoId) => {
    setPhotos(photos.filter((p) => p.id !== photoId));
  };

  const onSaveModal = () => {
    onSaveRoomPhotos(photos);
  };

  return (
    <>
      <div className="shadow active" />
      <div className="jsdata__edit-cabinet modal-common modal__edit-cabinet show-block">
        <div className="modal-mobile">
          <div className="modal-common__header">
            <h2>Редактирование помещения</h2>
            <button className="action-close btn__close" onClick={onCancelRoomPhotos} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }}>
            {photos.map((p) => (
              <div
                key={p.id}
                style={{
                  width: '120px', height: '120px', position: 'relative',
                }}
              >
                <img src={p.urlLink} alt="1" style={{ width: '120px', height: '120px' }} />
                <span onClick={() => onRemove(p.id)}>удалить</span>
              </div>
            ))}
            <div style={{
              width: '120px', height: '120px', position: 'relative', marginBottom: '20px', border: '1px dashed', padding: '10px',
            }}
            >
              <img src={iconAdd} alt="лого" style={{ width: '100px', height: '100px' }} />
              <input
                type="file"
                id="room-photo-upload"
                style={{
                  position: 'absolute', top: 0, left: 0, zIndex: 2, width: '120px', height: '120px', opacity: 0, cursor: 'pointer',
                }}
              />
            </div>
          </div>

          {/* <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap' }} id="room-photo-container">
            <div style={{
              width: '120px', height: '120px', position: 'relative', marginBottom: '20px', border: '1px dashed', padding: '10px',
            }}
            >
              <img id="room-photo-add" src={iconAdd} alt="лого" style={{ width: '100px', height: '100px' }} />
              <input
                type="file"
                id="room-photo-upload"
                style={{
                  position: 'absolute', top: 0, left: 0, zIndex: 2, width: '120px', height: '120px', opacity: 0, cursor: 'pointer',
                }}
              />
            </div>
          </div> */}

          <div className="yes-no">
            <button className="action-close btn btn_yes btn_rounded" onClick={onSaveModal}>Сохранить</button>
            <button className="action-close btn btn_no btn_rounded" onClick={onCancelRoomPhotos}>Отменить</button>
          </div>
        </div>
      </div>
    </>
  );
}

RoomPhotosModal.propTypes = {
  room: PropTypes.shape().isRequired,
  onCancelRoomPhotos: PropTypes.func.isRequired,
  onSaveRoomPhotos: PropTypes.func.isRequired,
};


export default RoomPhotosModal;
