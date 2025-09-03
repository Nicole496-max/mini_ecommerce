import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  function logout(){
    navigate("/");
  }



  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);


  return (
    <nav>
      <div  className="bg-teal-800 p-4">
        <div className="container mx-auto flex justify-between items-center">
            <a href="#" className="text-white text-lg font-semibold"></a>
        <div className="flex" ref={dropdownRef}>
            <button onClick={logout} type="button" className="text-white bg-amber-600 hover:bg-amber-800 font-medium rounded-lg text-sm px-5 py-2.5 mt-2 me-3 dark:bg-amber-600 dark:hover:bg-amber-700">Déconnexion</button>
            <button onClick={toggleDropdown} className="focus:outline-none">
            <img
              src="profile-picture-5.jpg" 
              alt="Avatar"
              className="w-10 h-10 rounded-full"
            />
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-15 w-40 bg-white rounded-md shadow-xl z-10">
                <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                    Mon Profil
                </a>
                <a
                    href="/"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                    Déconnexion
                </a>
                </div>
            )}
            </div>
        </div>
      </div>
      
    </nav>
    
  );
}

export default NavBar;