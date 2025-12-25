import React from "react";
import { dummyConnectionsData } from "../assets/assets";
import { Eye, MessagesSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Messages = () => {


  const navigate = useNavigate();
  return (<div className="min-h-screen relative bg-slate-50">
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1>Messages</h1>
        <h1>Talk to your friends and family</h1>
      </div>
      {/* connect users */}
      <div className="flex flex-col gap-3">
        {dummyConnectionsData.map((user) => (
          <div key={user._id} className="max-w-xl flex flex-warp gap-5 gap-6 bg-white shadow rounded-md p-4">
            <img src={user.profile_picture} alt="" className="rounded-full size-12 mx-auto" />
            <div className="flex-1">
              <p className="font-medium text-slate-700">{user.full_name}</p>
              <p className="text-slate-500">{user.username}</p>
              <p className="text-sm text-gray-600">{user.bio}</p>
            </div>


            <div className="flex flex-col gap-2 mt-4">
              <button onClick={() => navigate(`/messages/${user._id}`)} className="size-10 flex items-center justify-center text-sm rounded bg-slate-100 hover:bg-slate-200 text-slate-800 active:scale-95 transition cursor-pointer gap-1">
                <MessagesSquare className="w-4 h-4" />

              </button>
              <button onClick={() => navigate(`/messages/${user._id}`)} className="size-10 flex items-center justify-center text-sm rounded bg-slate-100 hover:bg-slate-200 text-slate-800 active:scale-95 transition cursor-pointer gap-1">

                <Eye className="w-4 h-4 " />
              </button>

            </div>
          </div>
        ))}

      </div>
    </div>


  </div>);
};

export default Messages;
