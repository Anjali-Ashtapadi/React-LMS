import React from 'react'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import Navbar from './components/navbar/navbar'
// import Practice from './components/practice/swiper'
import About from './pages/about/about'
import Contact from './pages/contact/contact'
import Home from './pages/home/home'
// import PracticeComponent from './components/practice/swiper'
// import Footer from './components/footer/footer'
// import Practice from './components/hero/practice'
const App = () => {
  // const router = createBrowserRouter([
  //   {path:'/',
  //     element: <Applayout/>,
  //     children:[
  //       {
  //         path:'/',
  //         element: <Home/>
  //       },
  //       {
  //         path:'/about',
  //         element: <About/>
  //       },
  //       {
  //         path:'/portfolio',
  //         element: <Portfolio/>
  //       },
  //       {
  //         path:'/contact',
  //         element: <Contact/>
  //       },
  //     ]
  //   }
  // ])
  // return < RouterProvider router = {router} />
  return(
  <div>
    <BrowserRouter>

     <Navbar/>

      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element = {<About/>}></Route>
        <Route path='/contact' element = {<Contact/>}></Route> 
      </Routes>
    {/* <Footer/> */}
    </BrowserRouter>
    {/* <PracticeComponent/> */}
   
  </div>
    
  )
}

export default App
