import React, { useState, useEffect } from 'react';
import Cookies from 'universal-cookie';
import UsersPage from './UsersPage';
import Loader from '../../components/Loader/Loader';
import {
  getAllUsers, editBalance, editUser, getLocations,
} from '../../utils/http';
import UserModal from './components/UserModal';
import getNewId from '../../utils/getNewId';


const cookies = new Cookies();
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

  const onSelectUser = (user) => {
    if (user.isNew) {
      getLocations()
        .then((results) => {
          const newBalances = [];
          results.data.forEach((l) => {
            newBalances.push({
              id: getNewId(),
              sum: 0,
              discountPercent: 0,
              discountFixed: 0,
              location: {
                id: l.id,
                name: l.name,
              },
            });
          });
          setSelectedUser({ id: getNewId(), balances: newBalances, isNew: true });
        });
    } else {
      setSelectedUser(user);
    }
  };

  const onSaveUser = () => {
    setIsLoading(true);
    const firstName = document.getElementById('user-firstName')?.value || null;
    const lastName = document.getElementById('user-lastName')?.value || null;
    const email = document.getElementById('user-email')?.value || null;
    const phone = document.getElementById('user-phone')?.value || null;
    const comment = document.getElementById('user-comment')?.value || null;

    const userToSave = {
      id: selectedUser.id,
      firstName,
      lastName,
      email,
      phone,
      comment,
      role: selectedUser.role || '62608e08adc29a8d6dbc9754e659f125',
      isActive: selectedUser.isActive,
      isBlocked: selectedUser.isBlocked,
    };

    const balances = [];
    let totalBalance = 0;

    selectedUser.balances.forEach((balance) => {
      const discountFixedField = `user-discountFixed-${balance.id}`;
      const discountFixed = document.getElementById(discountFixedField)?.checked || null;
      const discountField = `user-discount-${balance.id}`;
      const discount = document.getElementById(discountField)?.value || null;
      const sumField = `user-sum-${balance.id}`;
      const sum = document.getElementById(sumField)?.value || null;

      totalBalance += parseFloat(sum);

      const balanceObj = {
        id: balance.id,
        sum,
        user_id: selectedUser.id,
        token: cookies.get('token'),
        location_id: balance.location.id,
      };

      if (discountFixed) {
        balanceObj.discountFixed = discount;
        balanceObj.discountPercent = null;
      } else {
        balanceObj.discountPercent = discount;
        balanceObj.discountFixed = null;
      }

      balances.push(balanceObj);
    });

    userToSave.balance_ids = balances.map((balance) => balance.id).join(',');

    Promise.all([editBalance(balances), editUser(userToSave)])
      .then(() => {
        const finalUser = {
          ...userToSave, balances, totalBalance,
        };
        if (selectedUser.isNew) {
          setUsers([...users, finalUser]);
        } else {
          setUsers(users.map((u) => (u.id === finalUser.id ? finalUser : u)));
        }
        setSelectedUser(null);
        setIsLoading(false);
      });
  };

  const onCancelUser = () => setSelectedUser(null);

  const onChangeStatusUser = (valueObj) => {
    setIsLoading(true);
    editUser(valueObj)
      .then(() => {
        if (valueObj.isDeleted) {
          setUsers(users.filter((u) => u.id !== valueObj.id));
        } else {
          setUsers(users.map((u) => (u.id === valueObj.id ? { ...u, ...valueObj } : u)));
        }
        setSelectedUser(null);
        setIsLoading(false);
      });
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
