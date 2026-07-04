import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {RouterProvider,createBrowserRouter} from 'react-router-dom'
import UsersForm from './Components/UsersForm.jsx'
import UsersTable from './Components/UsersTable.jsx'
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children:[
      {
        path: "UsersForm",
        element: <UsersForm />
      },
      {
        path: "UsersTable",
        element: <UsersTable />
      }
    ]
  }
  
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}>
    <App />
    </RouterProvider>
  </StrictMode>,
)
