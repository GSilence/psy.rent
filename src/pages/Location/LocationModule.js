import React, { useState, useEffect } from 'react';
import { orderBy } from 'lodash';
import LocationPage from './LocationPage';
import RoomModal from './components/RoomModal';
import RoomPhotosModal from './components/RoomPhotosModal';
import LocationModal from './components/LocationModal';
import {
  getLocations, editLocation, editRoom, editRoomCost, uploadFile,
} from '../../utils/http';
import Loader from '../../components/Loader/Loader';
import weekDays from '../../utils/weekDays';


function LocationModule() {
  const [isLoading, setIsLoading] = useState(true);
  const [locations, setLocations] = useState([]);
  const [selectedLocationId, setSelectedLocationId] = useState(null);
  const [locationInEdit, setLoctionInEdit] = useState(null);
  const [roomInEdit, setRoomInEdit] = useState(null);
  const [roomPhotos, setRoomPhotos] = useState(null);

  useEffect(() => {
    getLocations()
      .then((results) => {
        setSelectedLocationId(results.data[0]?.id);
        setLocations(orderBy(results.data, 'orderIndex', ['asc']));
        setIsLoading(false);
      });
  }, []);

  const onSelectLocation = (newLocationId) => setSelectedLocationId(newLocationId);
  const onSetLocationInEdit = (newLocationInEdit) => setLoctionInEdit(newLocationInEdit);
  const onSetRoomInEdit = (newRoomInEdit) => setRoomInEdit(newRoomInEdit);

  const onCancelLocationInEdit = () => setLoctionInEdit(null);
  const onCancelRoomInEdit = () => setRoomInEdit(null);

  const onSaveLocationInEdit = async () => {
    const fields = ['address', 'name', 'description', 'email', 'phone', 'orderIndex', 'status', 'timeFrom', 'timeTo'];
    const objToSave = { id: locationInEdit.id };
    fields.forEach((field) => {
      const fieldName = `location-${field}`;
      if (fieldName === 'location-status') {
        objToSave[field] = document.getElementById(fieldName)?.checked ? '' : 'active';
      } else if (fieldName === 'location-orderIndex') {
        objToSave[field] = document.getElementById(fieldName)?.value || null;
        objToSave[field] = objToSave[field] ? Number(objToSave[field]) : null;
      } else {
        objToSave[field] = document.getElementById(fieldName)?.value || null;
      }
    });
    setIsLoading(true);
    const logoFile = document.getElementById('location-logo')?.files[0];
    const { logo } = locationInEdit;
    if (logoFile) {
      const form = new FormData();
      const headers = {
        'Content-Type': 'multipart/form-data',
      };
      form.append('file', logoFile);
      const logoUpload = await uploadFile(form, headers);
      logo.id = logoUpload.id;
      logo.urlLink = logoUpload.urlLink;
    }
    objToSave.logo_id = logo?.id;
    editLocation(objToSave)
      .then((resp) => {
        if (!objToSave.id) {
          setLocations([...locations, { ...objToSave, id: resp.id, rooms: [] }]);
          setSelectedLocationId(resp.id);
        } else {
          setLocations(locations.map((l) => (l.id === objToSave.id ? ({ ...l, ...objToSave }) : l)));
        }
        setLoctionInEdit(null);
        setIsLoading(false);
      });
  };

  const onSaveRoomInEdit = () => {
    const fields = ['name', 'description', 'orderIndex', 'area', 'people', 'status', 'type'];
    const objToSave = { id: roomInEdit.id, location_id: selectedLocationId };
    fields.forEach((field) => {
      const fieldName = `room-${field}`;
      if (fieldName === 'room-status') {
        objToSave[field] = document.getElementById(fieldName)?.checked ? '' : 'active';
      } else if (fieldName === 'room-type') {
        objToSave[field] = document.getElementById(fieldName)?.checked ? 'auditorium' : 'room';
      } else if (fieldName === 'room-orderIndex') {
        objToSave[field] = document.getElementById(fieldName)?.value || null;
        objToSave[field] = objToSave[field] ? Number(objToSave[field]) : null;
      } else {
        objToSave[field] = document.getElementById(fieldName)?.value || null;
      }
    });
    const roomCosts = [];
    weekDays.forEach((day) => {
      const fieldId17 = `17:00-id-${day.value}`;
      const fieldId18 = `18:00-id-${day.value}`;
      const id17 = document.getElementById(fieldId17)?.value || null;
      const id18 = document.getElementById(fieldId18)?.value || null;

      const field17 = `17:00-${day.value}`;
      const field18 = `18:00-${day.value}`;
      const cost17 = document.getElementById(field17)?.value || null;
      const cost18 = document.getElementById(field18)?.value || null;

      roomCosts.push({
        id: id17, time: '17:00', weekDay: day.value, cost: cost17,
      });
      roomCosts.push({
        id: id18, time: '18:00', weekDay: day.value, cost: cost18,
      });

      if (objToSave.type === 'auditorium') {
        const fieldId17isAuditoriumRoom = `17:00-id-isAuditoriumRoom-${day.value}`;
        const fieldId18isAuditoriumRoom = `18:00-id-isAuditoriumRoom-${day.value}`;
        const id17isAuditoriumRoom = document.getElementById(fieldId17isAuditoriumRoom)?.value || null;
        const id18isAuditoriumRoom = document.getElementById(fieldId18isAuditoriumRoom)?.value || null;

        const field17isAuditoriumRoom = `17:00-isAuditoriumRoom-${day.value}`;
        const field18isAuditoriumRoom = `18:00-isAuditoriumRoom-${day.value}`;
        const cost17isAuditoriumRoom = document.getElementById(field17isAuditoriumRoom)?.value || null;
        const cost18isAuditoriumRoom = document.getElementById(field18isAuditoriumRoom)?.value || null;

        roomCosts.push({
          id: id17isAuditoriumRoom, time: '17:00', weekDay: day.value, cost: cost17isAuditoriumRoom, isAuditoriumRoom: true,
        });
        roomCosts.push({
          id: id18isAuditoriumRoom, time: '18:00', weekDay: day.value, cost: cost18isAuditoriumRoom, isAuditoriumRoom: true,
        });
      }
    });
    setIsLoading(true);
    editRoom(objToSave)
      .then((resp) => {
        editRoomCost(roomCosts.map((r) => ({ ...r, room_id: resp.id })))
          .then((newRoomCosts) => {
            if (!objToSave.id) {
              setLocations(locations.map((l) => (l.id === selectedLocationId
                ? ({
                  ...l,
                  rooms: [...l.rooms, {
                    ...objToSave, id: resp.id, roomCosts: newRoomCosts, photos: [],
                  }],
                })
                : l)));
            } else {
              setLocations(locations.map((l) => (l.id === selectedLocationId
                ? ({
                  ...l,
                  rooms: l.rooms.map((r) => (r.id === objToSave.id ? ({
                    ...r, ...objToSave, roomCosts: newRoomCosts, photos: [],
                  }) : r)),
                })
                : l)));
            }
            setRoomInEdit(null);
            setIsLoading(false);
          });
      });
  };

  const onSelectRoomPhotos = (room) => setRoomPhotos(room);

  const onSaveRoomPhotos = (photos) => {
    setIsLoading(true);
    editRoom({ id: roomPhotos.id, photo_ids: photos.map((p) => p.id).join(',') })
      .then(() => {
        setLocations(locations.map((l) => (l.id === selectedLocationId
          ? ({
            ...l,
            rooms: l.rooms.map((r) => (r.id === roomPhotos.id
              ? ({ ...r, photos })
              : r)),
          })
          : l)));
        setRoomPhotos(null);
        setIsLoading(false);
      });
  };

  const onCancelRoomPhotos = () => setRoomPhotos(null);

  return (
    <>
      <LocationPage
        locations={locations}
        onSelectLocation={onSelectLocation}
        selectedLocationId={selectedLocationId}
        onSetLocationInEdit={onSetLocationInEdit}
        onSetRoomInEdit={onSetRoomInEdit}
        onSelectRoomPhotos={onSelectRoomPhotos}
      />
      {locationInEdit && (
      <LocationModal
        location={locationInEdit}
        onCancelLocationInEdit={onCancelLocationInEdit}
        onSaveLocationInEdit={onSaveLocationInEdit}
      />
      )}
      {roomInEdit && (
      <RoomModal
        room={roomInEdit}
        onCancelRoomInEdit={onCancelRoomInEdit}
        onSaveRoomInEdit={onSaveRoomInEdit}
        selectedLocation={locations.find((l) => l.id === selectedLocationId)}
      />
      )}
      {roomPhotos && (
      <RoomPhotosModal
        room={roomPhotos}
        onCancelRoomPhotos={onCancelRoomPhotos}
        onSaveRoomPhotos={onSaveRoomPhotos}
      />
      )}
      {isLoading && <Loader />}
    </>
  );
}


export default LocationModule;
