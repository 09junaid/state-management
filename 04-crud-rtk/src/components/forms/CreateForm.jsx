import { useState } from "react";
import { useDispatch } from "react-redux";
import { createUser } from "../../redux/slice/userSlice";
import { useNavigate } from "react-router-dom";

export default function CreateForm() {

  const [isInput, setInput] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
  });

  const dispatch = useDispatch();
  const navigate=useNavigate();
  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput({ ...isInput, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(isInput);
    dispatch(createUser(isInput));
    navigate("/posts");
    setInput({
      name: "",
      email: "",
      age: "",
      gender: "",
    });
  };
  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        User Information
      </h2>
      <form className="space-y-5" onSubmit={handleSubmit}>
        {/* Username */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Username
          </label>
          <input
            type="text"
            placeholder="Enter your username"
            name="name"
            value={isInput.name}
            onChange={handleInput}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            value={isInput.email}
            onChange={handleInput}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Age */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Age
          </label>
          <input
            type="number"
            placeholder="Enter your age"
            name="age"
            value={isInput.age}
            onChange={handleInput}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Gender */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gender
          </label>
          <select
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            name="gender"
            value={isInput.gender}
            onChange={handleInput}
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Submit */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 cursor-pointer rounded-md hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
