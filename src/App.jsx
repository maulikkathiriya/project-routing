import { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { NavLink, Route, Routes } from 'react-router-dom';
import Home from './Components/Home';
import Shop from './Components/Shop';
import Blog from './Components/Blog';
import AbouteUs from './Components/AbouteUs';
import ContectUs from './Components/ContectUs';
import Demo from './assets/Componet1/Card';
import Navbar from './assets/Componet1/Navbar';

function App(props) {
  return (
     <div className="w-full min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex justify-center items-center gap-10 py-10 px-4">

        <Demo
          name="Maulik"
          img="https://th.bing.com/th/id/R.fa33376b075ce9fe622609a53a0087e8?rik=QiQvikDy69d7hQ&riu=http%3a%2f%2fimages.unsplash.com%2fphoto-1506038634487-60a69ae4b7b1%3fcrop%3dentropy%26cs%3dtinysrgb%26fit%3dmax%26fm%3djpg%26ixid%3dMnwxMjA3fDB8MXxzZWFyY2h8NHx8ZnJlZXx8MHx8fHwxNjIzOTU3NjIy%26ixlib%3drb-1.2.1%26q%3d80%26w%3d1080&ehk=hDMRZE4%2fC67PYSZ79Ke07tDgNbceNYlywOfhxtsFSXE%3d&risl=&pid=ImgRaw&r=0"
          title="The Wikimedia Foundation maintains the hardware that runs its projects and the MediaWiki platform."
          btn="Submit"
        />

        <Demo
          name="Hello"
          img="https://tse2.mm.bing.net/th/id/OIP.sl1cuYoXr7K43usjviH4GwHaE5?pid=ImgDet&w=474&h=313&rs=1&o=7&rm=3"
          title="The Wikimedia Foundation maintains the hardware that runs its projects and its software libraries."
          btn="Explore"
        />

        <Demo
          name="nckjdncj"
          img="https://tse1.mm.bing.net/th/id/OIP.G5CcD-HDx25NdRS3ukmRugHaQC?w=1125&h=2436&rs=1&pid=ImgDetMain&o=7&rm=3"
          title="The Wikimedia Foundation also maintains many other libraries that support its projects."
          btn="Add"
        />

      </div>
      {/* Navigation Bar
      <div className='flex justify-center gap-5 bg-amber-200 font-bold p-5'>
        <NavLink
          className='Home'
          to="/"
          style={({ isActive }) => ({ color: isActive ? "red" : "" })}
        >
          Home
        </NavLink>

        <NavLink
          className='Shop'
          to="/shop"
          style={({ isActive }) => ({ color: isActive ? "red" : "" })}
        >
          Shop
        </NavLink>

        <NavLink
          className='Blog'
          to="/blog"
          style={({ isActive }) => ({ color: isActive ? "red" : "" })}
        >
          Blog
        </NavLink>

        <NavLink
          className='AbouteUs'
          to="/abouteus"
          style={({ isActive }) => ({ color: isActive ? "red" : "" })}
        >
          About Us
        </NavLink>

        <NavLink
          className='ContectUs'
          to="/contectus"
          style={({ isActive }) => ({ color: isActive ? "red" : "" })}
        >
          Contact Us
        </NavLink>
      </div>
      {/* Page Routes */}
      {/* <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/abouteus" element={<AbouteUs />} />
          <Route path="/contectus" element={<ContectUs />} />
        </Routes>
      </div> */}
    </div>
  );
}

export default App;
