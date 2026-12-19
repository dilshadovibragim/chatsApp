import React, { useState } from "react";
import "./modal.css";
import { useInfoContext } from "../../context/Context";
import { updateUser } from "../../api/userRequests";
import cover from "../../images/cover-image.webp";
import userDf from "../../images/accountIcon.png";

const serverUrl = process.env.REACT_APP_SERVER_URL;
const Modal = ({ modal, setModal }) => {
  const { userInfo, setUserInfo, currentUser, setCurrentUser, exit } =
    useInfoContext();
  const [update, setUpdate] = useState(false);

  const handleEditForm = async (e) => {
    e.preventDefault();

    try {
      setUpdate(true);
      const formData = new FormData(e.target);
      const res = await updateUser(currentUser._id, formData);
      setCurrentUser(res.data.user);
      setUserInfo(res.data.user)
      localStorage.setItem("profile", JSON.stringify(res.data.user));

      setUpdate(false);
    } catch (error) {
      setUpdate(false);
      if (error.response.data.message === "jwt expired") {
        exit();
      }
      console.log(error);
    }
  };

  return (
    <div className="info-modal">
      <button
        onClick={() => setModal(false)}
        className="btn btn-danger close-btn "
      >
        X
      </button>
      <div className="info-card">
        <div className="profile-image">
          <img
            className="cover-img"
            src={
              userInfo?.coverPicture
                ? `${serverUrl}/${userInfo.coverPicture}`
                : cover
            }
            alt="Cover"
          />
          <img
            className="pro-img"
            src={
              userInfo?.profilePicture
                ? `${serverUrl}/${userInfo.profilePicture}`
                : userDf
            }
            alt="Profile"
          />
        </div>
        {modal === "info" ? (
          <>
            <div className="texts">
              <h3 className="name-user">Name: {userInfo.firstName}</h3>
              <h3 className="name-user">Lastname: {userInfo.lastName}</h3>
              <h3 className="name-user">Email: {userInfo.email}</h3>
              <h3 className="name-user">
                Relationship: {userInfo.relationship}
              </h3>
              <h3 className="name-user">About: {userInfo.about}</h3>
              <h3 className="name-user">Country: {userInfo.country}</h3>
              <h3 className="name-user">Works: {userInfo.works}</h3>
              <h3 className="name-user">LiveIn: {userInfo.liveIn}</h3>
            </div>
          </>
        ) : (
          <>
            <form
              onSubmit={handleEditForm}
              action=""
              className="edit-form info-form"
            >
              <input
                type="text"
                className="form-control"
                name="firstName"
                required
                defaultValue={currentUser.firstName}
              />
              <input
                type="text"
                className="form-control"
                name="lastName"
                required
                defaultValue={currentUser.lastName}
              />
              <input
                type="email"
                className="form-control"
                name="email"
                required
                defaultValue={currentUser.email}
              />
              <input
                type="text"
                className="form-control"
                name="about"
                required
                defaultValue={currentUser.about}
                placeholder="About..."
              />
              <input
                type="text"
                className="form-control"
                name="country"
                required
                defaultValue={currentUser.country}
                placeholder="Country..."
              />
              <input
                type="text"
                className="form-control"
                name="works"
                required
                defaultValue={currentUser.works}
                placeholder="Works..."
              />

<input
                type="text"
                className="form-control"
                name="livesIn"
                required
                defaultValue={currentUser.livesIn}
                placeholder="LivesIn..."
              />
              <input
                type="text"
                className="form-control"
                name="relationShip"
                defaultValue={currentUser.relationship}
                placeholder="relationship..."
              />
              <div className="img-cover-edit">
                <label className="label-inp" htmlFor="edit-cover">
                  Cover Picture
                </label>
                <input className="edit" type="file" id="edit-cover" name="coverPicture" />
              </div>
              <div className="img-profile-edit">
                <label className="label-inp" htmlFor="edit-profile">
                  Profile Picture
                </label>
                <input className="edit" type="file" id="edit-profile" name="profilePicture" />
              </div>
              <button disabled={update} className="update-btn">
                {update ? "Updating..." : "Update"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Modal;