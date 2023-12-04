import React, { useState, useEffect } from 'react';
import Cookies from 'universal-cookie';
import md5 from 'md5';
import UsersPage from './UsersPage';
import Loader from '../../components/Loader/Loader';
import {
  getAllUsers, editBalance, editUser, getLocations,
} from '../../utils/http';
import UserModal from './components/UserModal';
import UserLogsModal from './components/UserLogsModal';
import getNewId from '../../utils/getNewId';
import roles from '../../utils/roleOptions';


const cookies = new Cookies();
const pageSize = 30;
function UsersModule() {
  const [isLoading, setIsLoading] = useState(true);
  const [users, setUsers] = useState([]);
  const [paginationTotal, setPaginationTotal] = useState(1);
  const [paginationCurrent, setPaginationCurrent] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [selectedRole, setSelectedRole] = useState(roles[0].id);
  const [isShowUserLogs, setIsShowUserLogs] = useState(null);

  useEffect(() => {
    getAllUsers({
      pageSize, searchText, page: 0, role: selectedRole,
    })
      .then((res) => {
        setPaginationTotal(Math.ceil(res.tableSize / pageSize));
        setUsers(res.data || []);
        setIsLoading(false);
      });
    setIsLoading(false);
  }, []);


  const onSearchByText = () => {
    const search = document.getElementById('user-search')?.value || null;
    setIsLoading(true);
    getAllUsers({
      pageSize, page: 0, searchText: search, role: selectedRole,
    })
      .then((res) => {
        setPaginationCurrent(1);
        setPaginationTotal(Math.ceil(res.tableSize / pageSize));
        setUsers(res.data || []);
        setIsLoading(false);
        setSearchText(search);
      });
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      onSearchByText();
    }
  };

  const onSelectRole = (newRole) => {
    setIsLoading(true);
    getAllUsers({
      pageSize, page: 0, searchText, role: newRole,
    })
      .then((res) => {
        setPaginationCurrent(1);
        setPaginationTotal(Math.ceil(res.tableSize / pageSize));
        setUsers(res.data || []);
        setIsLoading(false);
        setSelectedRole(newRole);
      });
  };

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
      pageSize, page: newPage - 1, searchText, role: selectedRole,
    })
      .then((res) => {
        setPaginationCurrent(newPage);
        setPaginationTotal(Math.ceil(res.tableSize / pageSize));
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
              minSum: -3000,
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
    const role = document.getElementById('user-role')?.value || null;
    const password = document.getElementById('user-password')?.value || null;

    const userToSave = {
      id: selectedUser.id,
      firstName,
      lastName,
      email,
      phone,
      comment,
      role,
      isActive: selectedUser.isNew ? true : selectedUser.isActive,
      isBlocked: selectedUser.isBlocked,
      token: cookies.get('token'),
      password: md5(password),
      passwordView: password,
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
      const minSumField = `user-minSum-${balance.id}`;
      const minSum = document.getElementById(minSumField)?.value || null;

      totalBalance += parseFloat(sum);

      const balanceObj = {
        id: balance.id,
        sum,
        minSum,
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
          ...userToSave,
          balances: balances.map((b) => ({ ...b, location: selectedUser.balances.find((l) => l.location.id === b.location_id).location })),
          totalBalance,
        };
        if (selectedUser.isNew) {
          setUsers([finalUser, ...users]);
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

  const onTopUp = (obj) => {
    setUsers(users.map((u) => (u.id === obj.user_id
      ? {
        ...u,
        balances: u.balances.map((b) => (b.location.id === obj.location_id
          ? { ...b, sum: parseFloat((b.sum + parseFloat(obj.sum)).toFixed(2)) }
          : b)),
      }
      : u)));
  };

  return (
    <>
      <UsersPage
        users={users}
        onPaginationClick={onPaginationClick}
        paginationTotal={paginationTotal}
        paginationCurrent={paginationCurrent}
        onSelectUser={onSelectUser}
        onSearchByText={onSearchByText}
        selectedRole={selectedRole}
        onSelectRole={onSelectRole}
        handleKeyDown={handleKeyDown}
        onShowUserLogs={setIsShowUserLogs}
        onTopUp={onTopUp}
      />
      {selectedUser && (
      <UserModal
        user={selectedUser}
        onSaveUser={onSaveUser}
        onCancelUser={onCancelUser}
        onChangeStatusUser={onChangeStatusUser}
        selectedRole={selectedRole}
      />
      )}
      {isShowUserLogs && (
      <UserLogsModal
        user={isShowUserLogs}
        onCancelUserLogs={() => setIsShowUserLogs(null)}
      />
      )}
      {isLoading && <Loader />}
    </>
  );
}


export default UsersModule;
