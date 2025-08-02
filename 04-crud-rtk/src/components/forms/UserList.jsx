import { useDispatch, useSelector } from "react-redux";
import { deleteUser, readUser, updateUser } from "../../redux/slice/userSlice";
import { useEffect, useState } from "react";
import Modal from "../ui/Modal";
import { Link } from "react-router-dom";

export default function UserList() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleOpen = (user) => {
    setIsOpen(true);
    setSelectedUser(user);
  };

  const handleClose = () => {
    setSelectedUser(null);
    setIsOpen(false);
  };

  const dispatch = useDispatch();
  const { user, loading, searchUser } = useSelector((state) => state.app);
  useEffect(() => {
    dispatch(readUser());
  }, []);
  if (loading)
    return (
      <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        Loading..
      </h1>
    );
  return (
    <div className="max-w-6xl mx-auto px-4 mt-10">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        User Form Submissions
      </h2>

      <div className="overflow-x-auto shadow rounded-lg">
        <table className="min-w-full divide-y divide-gray-200 bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                ID
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Username
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Email
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Age
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">
                Gender
              </th>
              <th className="px-6 py-3 text-center text-sm font-medium text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {(searchUser.length > 0 ? searchUser : user).length > 0 ? (
              (searchUser.length > 0 ? searchUser : user).map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-800">{user.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-800">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800">
                    {user.age}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800">
                    {user.gender}
                  </td>
                  <td className="px-6 py-4 text-center space-x-2">
                    <button
                      className="px-3 py-1 cursor-pointer text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-md"
                      onClick={() => handleOpen(user)}
                    >
                      View
                    </button>
                    <Link
                      to={`/edit/${user.id}`}
                      className="px-3 py-1 cursor-pointer text-sm bg-yellow-500 hover:bg-yellow-600 text-white rounded-md"
                      onClick={() => dispatch(updateUser(user.id))}
                    >
                      Edit
                    </Link>
                    <button
                      className="px-3 py-1 cursor-pointer text-sm bg-red-500 hover:bg-red-600 text-white rounded-md"
                      onClick={() => dispatch(deleteUser(user.id))}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-gray-500 py-6">
                 {searchUser.length > 0 ? "No matching result found" : "No data found"}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Modal isOpen={isOpen} onClose={handleClose}>
        {selectedUser && (
          <div>
            <h2 className="text-xl font-semibold mb-4">User Details</h2>
            <p>
              <strong>ID:</strong> {selectedUser.id}
            </p>
            <p>
              <strong>Name:</strong> {selectedUser.name}
            </p>
            <p>
              <strong>Email:</strong> {selectedUser.email}
            </p>
            <p>
              <strong>Age:</strong> {selectedUser.age}
            </p>
            <p>
              <strong>Gender:</strong> {selectedUser.gender}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
