import React, { useEffect, useState } from "react"
import "./chatBox.css"
import { useInfoContext } from "../../context/Context"
import { toast } from 'react-toastify'
import { getUser } from "../../api/userRequests"
import avatar from "../../images/accountIcon.png";
const serverUrl = process.env.REACT_APP_SERVER_URL; 


const chatBox = () => {
  const { currentChat, currentUser, exit, setUserInfo, onlineUsers } = useInfoContext()

  const [user, setUser] = useState(null);
  const id = currentChat?.members.find((id) => id !== currentUser._id);

  const isOnline = (id) => {
    const online = onlineUsers.find((user) => user.userId === id);
    return online ? true : false
  };

  useEffect(() => {
    const getUserData = async () => {
      try {
        toast.loading("please wait...");
        const res = await getUser(id);
        console.log(res);
        

        setUser(res.data.user);
        toast.dismiss();
      } catch (error) {
        console.log(error);
        toast.dismiss();
        toast.error(error.response.data.message);
      }
    };
      currentChat && getUserData();
  }, []);

  return (
    <div className="chat__box">
      {
        currentChat ?
          <>
            <div className="user-info-box">
              {
                isOnline(user?._id) && <div className="dot-online"></div>
              }
              <div className="image-avatar">
               <img width={50} src={user?.profilePicture ? `${serverUrl}/${user.profilePicture}` : avatar} alt="profile-img" />
              </div>
              <div className="user-info">
                <h3 className="user-name">{user?.firstName || "No Name"}</h3>
                <span className={isOnline(user?._id) ? "status" : "status-off"}>
                  {isOnline(user?._id) ? "online" : "offline"}
                </span>ibrohim bot
              </div>
            </div>
          </> :
          <>
            <h2 className="chatbox__title">Tap on a chat to start conversation...</h2>
          </>
      }
    </div>
  )
}

export default chatBox;