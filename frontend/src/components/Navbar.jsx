import React from 'react'
import useAuthUser from '../hooks/useAuthUser'
import { Link, useLocation } from 'react-router';
import { BellIcon, LogOutIcon, ShipWheelIcon } from 'lucide-react';
import ThemeSelector from './ThemeSelector';
import useLogout from '../hooks/useLogout';

const Navbar = () => {

  const {authUser} = useAuthUser();
  const  location= useLocation();
  const isChatPage= location.pathname?.startsWith("/chat");

  const {logoutMutation} = useLogout();

  return (
    <nav className='bg-base-200 border-b border-base-300 sticky top-0 z-30 h-16 flex items-center'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-end w-full'>

          {/* LOGO ONLY IN THE CHAT PAGE */}

          {isChatPage && (
            <div className='pl-5'>
              <Link to='/' className='flex items-center gap-2.5'>
                <ShipWheelIcon className='size-9 text-primary'/>
                <span className='text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider'>
                  VisioNet
                </span>
              </Link>
            </div>

          )}

          <div className='flex items-center gap-3 sm:gap-4 ml-auto'>
            <Link to={"/notifications"}>
              <button className='btn btn-ghost btn-circle'>
                <BellIcon className='j-6 w-6 text-base-content opacity-70' />
              </button>
            </Link>
          </div>

          <ThemeSelector />
            
          <div className='avatar'>
            <div className='w-9 rounded-full'>
              <img src= {authUser?.profilePic} alt= "User Avatar" rel="noreferrer"/>
            </div>    
          </div>

          {/* LOGOUT BUTTON */}
          <button className='btn btn-ghost btn-circle' onClick={logoutMutation}>
            <LogOutIcon className='h-6 w-6 text-base-content opacity-70'/>
          </button>
      
        </div>
      </div>

    </nav>
  );
}

export default Navbar;

/*

  LOGOUT WORKING

logout button is clicked.

logoutMutation gets invoked.

it contains the logout function that hits backend to logout the current user.

user gets logged out.

next line , Onsuccess executes and since user is logged out, it invalidates all the data related to this user via queryKey.

useAuthUser detects changes in data. so it refetches the data. but because the user is logged out, it recieves NULL, i.e. unauthenticated user.

so everywhere where useAuthUser was used, it returns NULL.

App.js recieves user data as NULL meaning UNAUTHENTICATED.

route to home page "/" is determined by checking whether isAuthenticated && isOnboarded.

*/