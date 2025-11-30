import { useState } from "react";
import Sidebar from "./Components/Sidebar";
import ToggleThemeButton from "./Components/ToggleBtn";
import ProfileCard from "./Components/ProfileCard";
import HobbyList from "./Components/HobbyList";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const profileData = {
    name: "Shah Meer",
    role: "Frontend Developer",
    email: "shahmeer@gmail.com",
    profilePicture: "/img.jpg",
  };

  const hobbies = ["Coding", "Cricket", "Gaming", "Traveling"];

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="flex">
        <Sidebar darkMode={darkMode} />

        <div className="flex-1 p-6">
          <div className="text-right mb-6">
            <ToggleThemeButton darkMode={darkMode} toggleTheme={toggleTheme} />
          </div>

          <div className="max-w-4xl mx-auto">
            <ProfileCard {...profileData} darkMode={darkMode} />

            <div className="mt-6">
              <HobbyList hobbies={hobbies} darkMode={darkMode} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
