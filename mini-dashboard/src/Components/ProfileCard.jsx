
import { useState } from 'react';

const ProfileCard = ({ name, role, email, profilePicture, darkMode }) => {
  const [followers, setFollowers] = useState(0);

  return (
    <div className={`p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="flex items-center space-x-4">
        <img
          src={profilePicture}
          alt={name}
          className="w-20 h-20 rounded-full"
        />
        <div>
          <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {name}
          </h2>
          <p className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
            {role}
          </p>
          <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
            {email}
          </p>
        </div>
      </div>
      
      {/* Followers Counter */}
      <div className="mt-4 flex items-center space-x-4">
        <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
          Followers: {followers}
        </span>
        <button
          onClick={() => setFollowers(followers + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Follow
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;