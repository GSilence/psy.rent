import React, { useState, useEffect } from 'react';
import { orderBy } from 'lodash';
import LocationPage from './LocationPage';
import RoomModal from './components/RoomModal';
import LocationModal from './components/LocationModal';
import { getLocations, editLocation, editRoom } from '../../utils/http';
import Loader from '../../components/Loader/Loader';


function LocationModule() {
  const [isLoading, setIsLoading] = useState(true);
  const [locations, setLocations] = useState([]);
  const [selectedLocationId, setSelectedLocationId] = useState(null);
  const [locationInEdit, setLoctionInEdit] = useState(null);
  const [roomInEdit, setRoomInEdit] = useState(null);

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

  const onSaveLocationInEdit = () => {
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
    editLocation(objToSave)
      .then((resp) => {
        if (!objToSave.id) {
          setLocations([...locations, { ...objToSave, id: resp.id, rooms: [] }]);
          setSelectedLocationId(resp.id);
        } else {
          setLocations(locations.map((l) => (l.id === objToSave.id ? ({ ...l, ...objToSave }) : l)));
        }
        setLoctionInEdit(null);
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
    editRoom(objToSave)
      .then((resp) => {
        if (!objToSave.id) {
          setLocations(locations.map((l) => (l.id === selectedLocationId
            ? ({ ...l, rooms: [...l.rooms, { ...objToSave, id: resp.id }] })
            : l)));
        } else {
          setLocations(locations.map((l) => (l.id === selectedLocationId
            ? ({ ...l, rooms: l.rooms.map((r) => (r.id === objToSave.id ? ({ ...r, ...objToSave }) : r)) })
            : l)));
        }
        setRoomInEdit(null);
      });
  };

  return (
    <>
      <LocationPage
        locations={locations}
        onSelectLocation={onSelectLocation}
        selectedLocationId={selectedLocationId}
        onSetLocationInEdit={onSetLocationInEdit}
        onSetRoomInEdit={onSetRoomInEdit}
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
      />
      )}
      {isLoading && <Loader />}
    </>
  );
}


export default LocationModule;
