import React from "react";
import {
  useGetAdminAccountQuery,
  useAddAccountMutation,
  useDeleteAccountMutation,
} from "../redux/slice/adminSlice";
export default function Admin() {
  const { data, error, isLoading } = useGetAdminAccountQuery();
  const [addAccount] = useAddAccountMutation();
  const [deleteAccount] = useDeleteAccountMutation();
  const handleAddAccount = () => {
    addAccount({
      id: 4,
      name: "account 4",
      balance: 100,
    });
  };
  return (
    <div>
      <h1>Admin Dashboard</h1>
      {isLoading && <p>Loading...</p>}
      {data && (
        <ul>
          {data.map((user, index) => (
            <li key={index}>
              <p>ID: {user.id}</p>
              <p>Name: {user.name}</p>
              <p>Balance: {user.email}</p>
              <button
                onClick={async () => {
                  await deleteAccount(user.id).unwrap(); // handle result/errors if needed
                }}
              >
                Delete Account
              </button>
            </li>
          ))}
        </ul>
      )}
      <button onClick={handleAddAccount}>Add Account</button>
    </div>
  );
}
