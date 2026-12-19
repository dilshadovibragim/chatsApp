import React from "react";
import avatar from "../../images/accountIcon.png";
import "./user.css";
import { useEffect, useState } from "react";
import { getAllUsers } from "../../api/userRequests";
import { findChat } from "../../api/chatRequests";
import { useInfoContext } from "../../context/Context";
import { toast } from "react-toastify";
import Search from "../search/search";
const Users = ({ modal, setModal }) => {
  const { currentUser, setUserInfo, onlineUsers, exit, chats, setChats, setCurrentChat, currentChat } = useInfoContext();
  const serverUrl = process.env.REACT_APP_SERVER_URL;
  const [users, setUsers] = useState([]);

  const isOnline = (id) => {
    const online = onlineUsers.find((user) => user.userId === id);
    return online ? true : false
  };

  useEffect(() => {
    const getUsers = async () => {
      try {
        toast.loading("please wait...");
        const res = await getAllUsers();
        
        setUsers(res.data.users);
        toast.dismiss();
      } catch (error) {
        console.log(error);
        toast.dismiss();
        toast.error(error.response.data.message);
      }
    };
    getUsers();
  }, []);

  const createChat = async (firstId, secondId) => {
    try {
      const res = await findChat(firstId, secondId)
      console.log(res);
      if (chats.some(chat => chat._id === res.data.chat._id)) {
        setChats([...chats, res.data.chat])

      }
      setCurrentChat(res.data.chat)

    } catch (error) {
      console.log(error);
      if (error.response.data.message === "jwt expired") {
        exit();
      }

    }
  }

  return (
    <div>
      <div className="left-users-sidebar">
        <Search modal={modal} setModal={setModal} />

        <div className="users">
          <ul className="users-list">
            <div className="users">
              {users.map((user) => {
                if (user._id !== currentUser._id) {
                  return (
                    <li className="user-item" key={user?._id} onClick={() => createChat(user._id, currentUser._id)}>
                      {
                        isOnline(user._id) && <div className="dot-online"></div>
                      }


                      <div className="image-avatar">
                        <img
                          className="profile-user"
                          onClick={() => {
                            setUserInfo(user);
                            setModal("info");
                          }}
                          src={
                            user?.profilePicture
                              ? `${serverUrl}/${user.profilePicture}`
                              : avatar
                          }
                          alt=""
                        />
                      </div>
                      <div className="user-info">
                        <h3 className="user-name">{user.firstName} </h3>
                        <span className={isOnline(user._id) ? "status" : "status-off"}>{isOnline(user._id) ? "online" : "offline"}</span>
                      </div>
                    </li>
                  );
                }
              })}
            </div>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Users;