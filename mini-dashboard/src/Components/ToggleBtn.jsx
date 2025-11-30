
const ToggleThemeButton = ({ darkMode, toggleTheme }) => {
  return (
    <button
      onClick={toggleTheme}
      className={`px-4 py-2 rounded ${
        darkMode ? 'bg-gray-700 text-white' : 'bg-gray-300 text-gray-800'
      }`}
    >
      {darkMode ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
};

export default ToggleThemeButton;