
const Sidebar = ({ darkMode }) => {
  return (
    <div className={`w-64 min-h-screen p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md`}>
      <h2 className={`text-xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
        Dashboard
      </h2>
      
      <nav>
        <ul className="space-y-2">
          <li>
            <a href="#" className={`block p-2 rounded ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-200 text-gray-800'}`}>
              Profile
            </a>
          </li>
          <li>
            <a href="#" className={`block p-2 rounded ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'}`}>
              Analytics
            </a>
          </li>
          <li>
            <a href="#" className={`block p-2 rounded ${darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'}`}>
              Settings
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;