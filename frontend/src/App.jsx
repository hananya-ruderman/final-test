import './App.css'
import {Routes, Route, BrowserRouter} from 'react-router'
import { HomePage } from './pages/HomePage'
import { AddLaunncherPage } from './pages/AddLauncherPage'
import { LauncherDetailsPage } from './pages/LauncherDetailsPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPsge } from './pages/RegisterPage'

function App() {
  

  function AdminProtection({user_type}){

  }

  return (
   <BrowserRouter>
      

      <Routes>
          <Route path='/' element={<LoginPage/>}/>
          <Route path='/homePage' element={<HomePage/>}/>
          <Route path='/createUser' element={<RegisterPsge/>}/>
          <Route path='/addLauncher' element={<AddLaunncherPage/>}/>
          <Route path='/launcherDetails' element={<LauncherDetailsPage/>}/>
      </Routes>
   </BrowserRouter>
  )
}

export default App
