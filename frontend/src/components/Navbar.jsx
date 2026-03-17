import { Children } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { useUsersStore } from '../store/usersStore';

export function Navbar(){
    const navigate = useNavigate()
    const logOut = useUsersStore(s=> s.logOut)
    const getCurrentUser = useUsersStore(s=> s.getCurrentUser)
    const currentUser = useUsersStore(s=> s.currentUser)

    const admin = currentUser?.user_type === "admin"
    const intelegent = currentUser?.user_type === "intelegent"
    const airForce = currentUser?.user_type === "air-force"

    function handleLogout(){
        logOut()
        navigate('/')

    }

    function handleProfile(){
        if (!currentUser) navigate('/')
        else alert(currentUser?.username)
    }

     function handleAdd(){
        navigate('/addLauncher')
    }

    
    function handleDetails(e){
        navigate('/launcherDetails')
    }

    return (
        <nav className='nav'>
            <button type='link' disabled={!admin} onClick={()=> {navigate('/createUser')}}>new user</button>
            <button type='link' disabled={currentUser} onClick={()=> {navigate('/')}}>login</button>
            <button type='link' disabled={!currentUser} onClick={handleLogout}>logout</button>
            <button type='link' onClick={handleProfile}>profile</button>
            <button disabled={!admin || !intelegent} onClick={handleAdd}>add launcher</button>
            <button disabled={!currentUser} onClick={handleDetails}>details</button>
        </nav>
    )
}