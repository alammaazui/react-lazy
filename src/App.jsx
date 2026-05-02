import React, { lazy, Suspense, useState } from 'react';
import { Link ,Routes ,Route } from 'react-router';
import Home from './components/Home'
// import About from './components/About' 
// import Services from './components/Services' 
import Contact from './components/Contact' 
// import Layout from './components/admin/Layout' 

// const About = lazy(()=>import('./components/About'))
// const Services = lazy(()=>import('./components/Services'))
// const Contact = lazy(()=>import('./components/Contact'))
// const Layout = lazy(()=>import('./components/admin/Layout'))


const App = () => {
  
  let [ismount,setismount] = useState(false)
  return (
    <>
      <button onClick={()=>{setismount(false)}}>UnMount Contact</button>
      <button onClick={()=>{setismount(true)}}>Mount Contact</button>
      {ismount && <Contact/>}
      {/* <nav>
        <Link to={'/'}>home</Link>
        <br />
        <Link to={'/about'}>about us</Link>
        <br />
        <Link to={'/services'}>our services</Link>
        <br />
        <Link to={'contact'}>contact us</Link>
        <br />
        <Link to={'admin'}>admin</Link>
        <br />
      </nav>

      <Routes>
          <Route path={'/'} element={<Home/>}></Route>

          <Route path={'about'} element={<Suspense fallback={<h1>Loading...</h1>} ><About/></Suspense> }></Route>
          <Route path={'services'} element={<Services/>}></Route>
          <Route path={'contact'} element={<Contact/>}></Route>
          <Route path={'admin'} element={<Layout/>}></Route>

          

      </Routes> */}
    
    </>
  );
}

export default App;
