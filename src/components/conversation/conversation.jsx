import React, { useEffect, useState } from "react";
import "./conversation.css";
import { useInfoContext } from "../../context/Context";
import { getUser } from "../../api/userRequests";
import avatar from "../../images/accountIcon.png";
const serverUrl = process.env.REACT_APP_SERVER_URL;

const Conversation = ({ chat }) => {
  const { currentUser, exit, onlineUsers, setUserInfo, setModal } = useInfoContext();

  const [user, setUser] = useState(null);
  const userId = chat?.members.find((id) => id !== currentUser._id);

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await getUser(userId);
        setUser(res.data.user);
      } catch (error) {
        if (error.response?.data?.message === "jwt expired") {
          exit();
        }
      }
    };

    if (userId) {
      getData();
    }
  }, [userId]);

  const isOnline = (id) => {
    return onlineUsers.some((user) => user.userId === id);
  };

  return (
    <>
      <div className="user-info-box">
        {isOnline(user?._id) && <div className="dot-online"></div>}
        <div className="image-avatar">
          <img
            className="profile-user"
            src={user?.profilePicture ? `${serverUrl}/${user?.profilePicture}` : avatar}
            alt="User Avatar"
            />
        </div>
        <div className="user-info">
          <h3 className="user-name">{user?.firstName || "No Name"}</h3>
          <span className={isOnline(user?._id) ? "status" : "status-off"}>
            {isOnline(user?._id) ? "online" : "offline"}
          </span>
        </div>
      </div>
          </>
  );
};

export default Conversation;
