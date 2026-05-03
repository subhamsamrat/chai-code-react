import React from 'react'

function UserCard( { user } ) {
  return (
    <div className="w-56 max-w-[15rem] mx-auto bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-3xl shadow-2xl overflow-hidden text-white">
      <div className="relative">
        <img
          src={user.picture.medium}
          alt={user.name.first + ' ' + user.name.last}
          className="w-full h-36 object-cover opacity-95"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-sm px-4 py-3">
          <h2 className="text-xl font-semibold">{user.name.first} {user.name.last}</h2>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-200">{user.gender}</p>
        </div>
      </div>

      <div className="p-3 space-y-2 bg-white/10">
        <div className="rounded-2xl bg-white/15 p-2 backdrop-blur-sm">
          <p className="text-[11px] text-slate-200">Age</p>
          <p className="text-sm font-semibold">{user.dob.age}</p>
        </div>
        <div className="rounded-2xl bg-white/15 p-2 backdrop-blur-sm">
          <p className="text-[11px] text-slate-200">Email</p>
          <p className="text-sm font-semibold ">{user.email}</p>
        </div>
        <div className="rounded-2xl bg-white/15 p-2 backdrop-blur-sm">
          <p className="text-[11px] text-slate-200">City</p>
          <p className="text-sm font-semibold">{user.location.city}</p>
        </div>
      </div>
    </div>
  )
}

export default UserCard
