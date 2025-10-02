import React from "react";

interface ProfileCardProps {
  name: string;
  age: number;
  bio: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ name, age, bio }) => {
  return (
    <div className="card mb-3 shadow">
      <div className="card-body">
        <h5 className="card-title">{name}</h5>
        <h6 className="card-subtitle mb-2 text-muted">Age: {age}</h6>
        <p className="card-text">{bio}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
