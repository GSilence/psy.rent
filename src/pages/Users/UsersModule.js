import React, { useState, useEffect } from 'react';
import UsersPage from './UsersPage';
import Loader from '../../components/Loader/Loader';
import { getAllUsers, editBalance, editUser } from '../../utils/http';
import UserModal from './components/UserModal';


const pageSize = 20;
function UsersModule() {
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [paginationTotal, setPaginationTotal] = useState(1);
  const [paginationCurrent, setPaginationCurrent] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    getAllUsers({ pageSize })
      .then((res) => {
        setPaginationTotal(Number((res.tableSize / pageSize).toFixed(0)));
        setUsers(res.data || []);
        setIsLoading(false);
      });
    setIsLoading(false);
  }, []);

  const onPaginationClick = (paginationValue) => {
    let newPage = 1;
    if (paginationValue === 'left') {
      newPage = paginationCurrent - 1;
    } else
    if (paginationValue === 'right') {
      newPage = paginationCurrent + 1;
    } else {
      newPage = paginationValue;
    }
    setIsLoading(true);
    getAllUsers({
      pageSize, page: newPage - 1,
    })
      .then((res) => {
        setPaginationCurrent(newPage);
        setPaginationTotal(Number((res.tableSize / pageSize).toFixed(0)));
        setUsers(res.data || []);
        setIsLoading(false);
      });
  };

  const onSelectUser = (user) => setSelectedUser(user);

  const onSaveUser = () => {

  };

  const onCancelUser = () => setSelectedUser(null);

  const onChangeStatusUser = () => {

  };

  return (
    <>
      <UsersPage
        users={users}
        onPaginationClick={onPaginationClick}
        paginationTotal={paginationTotal}
        paginationCurrent={paginationCurrent}
        onSelectUser={onSelectUser}
      />
      {selectedUser && (
      <UserModal
        user={selectedUser}
        onSaveUser={onSaveUser}
        onCancelUser={onCancelUser}
        onChangeStatusUser={onChangeStatusUser}
      />
      )}
      {isLoading && <Loader />}
    </>
  );
}


export default UsersModule;
