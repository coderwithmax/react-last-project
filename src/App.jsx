import React from "react";
import  {Link,Outlet} from 'react-router-dom'
const App = () => {

  return (
     <div className="min-h-screen bg-slate-100">
      <nav className="flex justify-center py-8">
        <ul className="flex gap-6 bg-white shadow-lg rounded-xl px-8 py-4">
          <li>
            <Link
              to="/UsersForm"
              className="px-5 py-2 rounded-lg font-medium text-gray-700 hover:bg-blue-600 hover:text-white transition duration-300"
            >
              Users Form
            </Link>
          </li>

          <li>
            <Link
              to="/UsersTable"
              className="px-5 py-2 rounded-lg font-medium text-gray-700 hover:bg-green-600 hover:text-white transition duration-300"
            >
              Users Table
            </Link>
          </li>
        </ul>
      </nav>

      <div className="max-w-6xl mx-auto px-4">
        <Outlet />
      </div>
    </div>
  );
};

export default App;
