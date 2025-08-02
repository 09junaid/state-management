import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAccounts } from '../redux/slice/apiSlice';

export default function UserData() {
  const dispatch = useDispatch();
  const { userInfo, loading, error } = useSelector((state) => state.account);

  const handleFetch = () => {
    dispatch(fetchAccounts(1));
  };

  return (
    <div>
      <button onClick={handleFetch}>Fetch Users</button>

      {loading === 'pending' && <p>Loading...</p>}
      {loading === 'failed' && <p>Error: {error}</p>}

      {loading === 'succeeded' && userInfo.length > 0 && (
        <ul>
          {userInfo.map((user, index) => (
            <li key={index}>
              <p>ID: {user.id}</p>
              <p>Name: {user.name}</p>
              <p>Balance: {user.email}</p>
            </li>
          ))}
        </ul>
      )}

      {loading === 'succeeded' && userInfo.length === 0 && <p>No users found.</p>}
    </div>
  );
}
