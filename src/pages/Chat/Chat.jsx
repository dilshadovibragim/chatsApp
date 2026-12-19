import React, { useEffect, useState } from "react";
import "./Chat.css";
import Setting from "../settings/setting";
import Users from "../../components/users/users";
import Modal from "../../components/Modal/modal";
import { io } from "socket.io-client";
import { useInfoContext } from "../../context/Context";
import Conversation from "../../components/conversation/conversation";
import Chatbox from "../../components/chatBox/chatBox";
import { getUsersChat } from "../../api/chatRequests";
const serverUrl = process.env.REACT_APP_SERVER_URL;

const socket = io(serverUrl);
const Chat = () => {
  const [modal, setModal] = useState(false);
  const { exit, setUserInfo, currentUser, setOnlineUsers, chats, setChats } =
    useInfoContext();

  useEffect(() => {
    socket.emit("new-user-add", currentUser._id);

    socket.on("get-users", (user) => {
      setOnlineUsers(user);
    });
  }, [currentUser._id]);

  useEffect(() => {
    const getChats = async () => {
      try {
        
        const res = await getUsersChat();
        console.log('ok');
        console.log(res);
        setChats(res.data.chats);
      } catch (error) { 
        if (error.response?.data?.message === "jwt expired") {
          exit();
        }
      }
    };
  
    getChats();
  }, []);
  
  return (
    <>
      <div className="side">
        <div className="CHAT-Left">
          <Setting modal={modal} setModal={setModal} socket={socket}/>
          <Users modal={modal} setModal={setModal} />
        </div>
        <div className="chat-box-page">
          <Chatbox/>
        </div>
        {modal && <Modal modal={modal} setModal={setModal} />}
        <div className="chats__list">
          <h2 className="chat__title">Chat list</h2>
          {
            chats.length > 0 ? chats.map(chat => {
              return (
                <div key={chat._id} className="chat__item">
                  <Conversation chat={chat}/>
              </div>)
            })
            : <h2>Chats not found</h2>
          }
    
        </div>
      </div>

   
    </>
  );
};

export default Chat;