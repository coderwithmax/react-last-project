import React, { useEffect, useState } from "react";
import { FaUser } from "react-icons/fa";
import { GrUpdate } from "react-icons/gr";
import { MdDeleteForever } from "react-icons/md";
  import { ToastContainer, toast } from 'react-toastify';
const Users = () => {
  const notify = () => toast.success("User Added Successfully!");
  const [users,setUsers] = useState([])
  const [username,setUsername] = useState("")
  const [email,setEmail] = useState("")
  const [description,setDescription] = useState("")

useEffect(()=>{
  const fetchUsers = async()=>{
    const res = await fetch("http://localhost:3000/users")
    const data = await res.json();
    setUsers(data)
  }
  fetchUsers()
},[])


const handleSubmit = async(e)=>{
  e.preventDefault()
  const newUser = {
    username,
    email,
    description
  }
  try {
    const res = await fetch("http://localhost:3000/users",{
      method: "POST",
      headers:{
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newUser)
    })
    if(res.ok){
      fetchUsers()
    }
  } catch (error) {
    console.log(error.message)
  }
}

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Form */}
        <div className="w-full bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Contact Form
          </h2>

          <p className="text-center text-gray-500 mt-2 mb-8">
            Please fill out the form below.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Username
                </label>

                <input
                  type="text"
                  placeholder="Enter your username"
                  className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={username}
                  onChange={(e)=> setUsername(e.target.value)}
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                value={email}
                  onChange={(e)=> setEmail(e.target.value)}
                />
              </div>

            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">
                Description
              </label>

              <textarea
                rows={5}
                placeholder="Write your description..."
                className="w-full px-4 py-3 border rounded-xl resize-none focus:ring-2 focus:ring-indigo-500 outline-none"
              value={description}
                  onChange={(e)=> setDescription(e.target.value)}
              />
            </div>

            <div>
              <button
              className="bg-green-600 w-full hover:bg-indigo-700 text-white px-8 py-3 rounded-xl transition"
            onClick={notify}
           >
              Submit
              <ToastContainer />
            </button>
            </div>
          </form>
        </div>

        {/* Table */}
        <div className="w-full bg-white rounded-2xl shadow-xl overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-6 py-4 text-left">Username</th>
                <th className="px-6 py-4 text-left">Email</th>
                <th className="px-6 py-4 text-left">Description</th>
                <th className="px-6 py-4 text-left">Image</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>

            <tbody>
             {
               users.map((user)=>(
                 <tr key={user.id} className="border-b capitalize hover:bg-gray-50">
                <td className="px-6 py-4">{user.username}</td>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">{user.description}</td>
                <td className="px-6 py-4">
                    <img src={user.image} alt="" className="w-16 h-16 object-cover rounded-lg" />
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-3">
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
                      <GrUpdate className="text-white" />
                    </button>

                    <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">
                      <MdDeleteForever className="text-white" size="20" />
                    </button>
                  </div>
                </td>
              </tr>
              ))
             } 

            </tbody>
          </table>
          <p className="bg-white p-2 text-left font-normal text-md flex items-center gap-2">total <FaUser size="16" className="text-orange-600" /> :<span className="font-bold">{users.length}</span></p>
        </div>

      </div>
    </div>
  );
};

export default Users;