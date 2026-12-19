import React from "react";
import "./setting.css";
import SettingImg from "../../images/setting.png";
import chats from "../../images/user-icon.png";
import exitImg from "../../images/exit-ico.png";
import { useInfoContext } from "../../context/Context";
const serverUrl = process.env.REACT_APP_SERVER_URL;


const Setting = ({ modal, setModal, socket}) => {
  const { exit, setUserInfo, currentUser} = useInfoContext();
  return (
    <div>
      <div className="setting-list">
        <div className="setting-item">
          <div className="Link">
            <img src={chats} width={40} alt="" />
            <h3 className="text-link">Chats</h3>
          </div>
        </div>
        <div className="setting-item">
          <div className="Link" onClick={() => {
            setUserInfo(currentUser)
            setModal("settings")
          }}>
            <img src={SettingImg} width={40} alt="" />
            <h3 className="text-link">Settings</h3>
          </div>
        </div>
        <div className="setting-item">
          <button onClick={() => {
            exit()
            socket.emit("disconnect2")
            }} className="Link-btn">
            <img src={exitImg} width={40} alt="" />
            <h3 className="text-link">Exit</h3>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Setting;