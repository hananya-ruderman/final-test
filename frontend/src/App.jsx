import './App.css'
import {Routes, Route, BrowserRouter, useNavigate, Outlet, Navigate} from 'react-router'
import { HomePage } from './pages/HomePage'
import { AddLaunncherPage } from './pages/AddLauncherPage'
import { LauncherDetailsPage } from './pages/LauncherDetailsPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPsge } from './pages/RegisterPage'
import { useUsersStore } from './store/usersStore'
import { Navbar } from './components/Navbar'



function App() {
  const currentUser = useUsersStore(s=> s.currentUser)

  function ProtectIntelegentRoutes(){
    if (!currentUser) {<Navigate to='/'/>}
    if (currentUser?.user_type === "intelegent" ||
      currentUser?.user_type === "admin"){
        return <Outlet/>}
    return  <Navigate to='/homePage'/>
}
  function ProtectAdminRoutes(){
    if (!currentUser) {<Navigate to='/'/>}
    if (currentUser?.user_type === "admin")
    {return <Outlet/>}
    return <Navigate to='/homePage'/>
}

  return (
    <>

   <BrowserRouter>
      

      <Routes>
          <Route path='/' element={<LoginPage/>}/>
          <Route path='/homePage' element={<HomePage/>}/>
          
          <Route element={<ProtectIntelegentRoutes/>}>
            <Route path='/addLauncher' element={<AddLaunncherPage/>}/>
            <Route path='/launcherDetails' element={<LauncherDetailsPage/>}/>
          </Route>

          <Route element={<ProtectAdminRoutes />}>
            <Route path='/createUser' element={<RegisterPsge/>}/>
          </Route>
      </Routes>
   </BrowserRouter>
   </>
  )
}

export default App
