import { useEffect, useState } from "react";
import SearchBar from "../ui/SearchBar";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { searchUser } from "../../redux/slice/userSlice";

export default function Navbar() {
   const [searchTerm, setSearchTerm] = useState("");
   const {user} =useSelector((state) => state.app);
   const dispatch=useDispatch();

   useEffect(()=>{
    dispatch(searchUser(searchTerm));
   },[searchTerm])

  return (
      <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        <div className="text-xl font-bold text-blue-600">MyCrud</div>

        <div className="hidden md:block w-1/2">
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search something..."
          />
        </div>

        <div className="hidden md:flex gap-6">
          <Link to={"/create"} className="text-gray-700 hover:text-blue-600">Create Post</Link>
          <Link to={"/posts"} className="text-gray-700 hover:text-blue-600">All Posts <span className="text-red-600">({user.length})</span></Link>
        </div>
      </div>
    </nav>
  )
}
