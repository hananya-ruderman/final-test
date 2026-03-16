import './App.css'
import {Routes, Route, BrowserRouter} from 'react-router'
import { HomePage } from './pages/HomePage'
import { AddLaunncherPage } from './pages/AddLauncherPage'
import { LauncherDetailsPage } from './pages/LauncherDetailsPage'

function App() {

  return (
   <BrowserRouter>
      <Routes>
          <Route index element={<HomePage/>}/>
          <Route path='/addLauncher' element={<AddLaunncherPage/>}/>
          <Route path='/launcherDetails' element={<LauncherDetailsPage/>}/>
      </Routes>
   </BrowserRouter>
  )
}

export default App
