import React, { useEffect, useState } from "react";
import { toast,ToastContainer } from "react-toastify";

const UsersForm = () => {
    const notify = ()=> toast.success("User Added Successfully!");
    const [username,setUsername] = useState("")
  const [email,setEmail] = useState("")
  const [description,setDescription] = useState("")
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
    <div>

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
    </div>
  )
}

export default UsersForm