import React, { useState, useEffect } from 'react';
import LocationPage from './LocationPage';
import RoomModal from './components/RoomModal';
import LocationModal from './components/LocationModal';
import { getLocations, editLocation, editRoom } from '../../utils/http';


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
        setLocations(results.data);
        setIsLoading(false);
      });
  }, []);

  const onSelectLocation = (newLocationId) => setSelectedLocationId(newLocationId);
  const onSetLocationInEdit = (newLocationInEdit) => setLoctionInEdit(newLocationInEdit);
  const onSetRoomInEdit = (newRoomInEdit) => setRoomInEdit(newRoomInEdit);

  const onCancelLocationInEdit = () => setLoctionInEdit(null);
  const onCancelRoomInEdit = () => setRoomInEdit(null);

  const onSaveLocationInEdit = () => {
    const fields = ['address', 'name', 'description', 'email', 'phone', 'orderIndex'];
    const objToSave = { id: locationInEdit.id };
    fields.forEach((field) => {
      const fieldName = `location-${field}`;
      objToSave[field] = document.getElementById(fieldName)?.value || null;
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
    const fields = ['name', 'description', 'orderIndex', 'area', 'people'];
    const objToSave = { id: roomInEdit.id, location_id: selectedLocationId };
    fields.forEach((field) => {
      const fieldName = `room-${field}`;
      objToSave[field] = document.getElementById(fieldName)?.value || null;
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
    </>
  );
}


export default LocationModule;
