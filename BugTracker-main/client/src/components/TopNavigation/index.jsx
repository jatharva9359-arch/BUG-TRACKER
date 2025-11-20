import {
  FaSearch,
  FaMoon,
  FaSun,
} from 'react-icons/fa';
import {RiLogoutBoxLine} from 'react-icons/ri'
import { useAuth0 } from '@auth0/auth0-react';
import useDarkMode from '../../hooks/useDarkMode';

const TopNavigation = () => {
  return (
    <div className='fixed top-0 left-0 right-0 z-50 bg-white dark:bg-slate-950 border-b border-gray-100 dark:border-gray-800 shadow-md backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95'>
      <div className='px-8 py-4 flex items-center justify-between'>
        <div className='flex items-center gap-8'>
          <div className='group cursor-pointer'>
            <h1 className='text-3xl font-bold bg-gradient-orange bg-clip-text text-transparent hover:opacity-80 transition-opacity duration-300'>
              🐛 BugTracker
            </h1>
            <div className='h-1 bg-gradient-orange rounded-full w-0 group-hover:w-full transition-all duration-500'></div>
          </div>
        </div>
        
        <div className='flex items-center gap-6'>
          <ThemeIcon />
          <div className='h-6 w-px bg-gray-200 dark:bg-gray-700'></div>
          <UserCircle />
        </div>
      </div>
    </div>
  );
};

const ThemeIcon = () => {
  const [darkTheme, setDarkTheme] = useDarkMode();
  const handleMode = () => setDarkTheme(!darkTheme);
  return (
    <button 
      onClick={handleMode} 
      className='p-2.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-all duration-300 hover:scale-110'
      title={darkTheme ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {darkTheme ? (
        <FaSun size='18' className='text-yellow-500' />
      ) : (
        <FaMoon size='18' className='text-indigo-600' />
      )}
    </button>
  );
};

const UserCircle = () => {
  const { logout } = useAuth0();
  return(
    <button 
      onClick={()=>logout()} 
      className='p-2.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-xl transition-all duration-300 hover:scale-110 group'
      title='Logout'
    >
      <RiLogoutBoxLine size='18' className='text-gray-600 dark:text-gray-400 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors' />
    </button>
  );
};

export default TopNavigation;
