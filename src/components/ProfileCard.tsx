import React from "react";

interface ProfileCard {
  name: string;
  age: number;
  bio: string;
  imageUrl: string; // new prop
}

const ProfileCard: React.FC<ProfileCard> = ({ name, age, bio, imageUrl }) => {
  return (
    <div className="card mb-3 shadow">
      <img src={imageUrl} className="card-img-top" alt={name} />
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <h6 className="card-subtitle mb-2 text-muted">Age: {age}</h6>
        <p className="card-text">{bio}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
