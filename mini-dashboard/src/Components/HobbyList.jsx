
const HobbyList = ({ hobbies, darkMode }) => {
  return (
    <div className={`p-6 rounded-lg shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <h3 className={`text-lg font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        Hobbies
      </h3>
      <ul className="space-y-2">
        {hobbies.map((hobby, index) => (
          <li 
            key={index}
            className={darkMode ? 'text-gray-300' : 'text-gray-600'}
          >
            • {hobby}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HobbyList;