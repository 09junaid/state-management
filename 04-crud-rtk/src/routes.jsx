import CreateForm from "./components/forms/CreateForm";
import EditForm from "./components/forms/EditForm";
import UserList from "./components/forms/UserList";

export const routes=[
  {
    path:'/',
    element:<h1>Home</h1>
  },
  {
    path:'/create',
    element:<CreateForm/>
  },
  {
    path:'/edit/:id',
    element:<EditForm/>
  },
  {
    path:'/posts',
    element:<UserList/>
  }
]