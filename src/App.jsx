
import { Route , Routes} from 'react-router-dom'
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import Dashboard from './Pages/Dashboard'
import Auth from './Components/Auth'
import ViewBlog from './Pages/ViewBlog'



function App() {
  
  

  return (
    <>
    <Header/>

    <Routes>
        <Route path='/' element={<Home/>}  />
        <Route path='/dashboard' element={<Dashboard/>}   />
        <Route path='/login'  element={<Auth/>}/>
        <Route path='/register'  element={<Auth register/>}/>
        <Route path='/viewblog' element={<ViewBlog/>}/>
       

    </Routes>
    
    <Footer/>
    </>
  )
}

export default App
