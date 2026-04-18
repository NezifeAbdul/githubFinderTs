
import { SiGithub } from "react-icons/si";

import image1 from '../assets/images/ast.png'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { PiUserSwitchLight } from "react-icons/pi";
import { useEffect } from "react";

const Header = () => {
 useEffect(() => {
  AOS.init({
    duration: 1000,
    once: true
  });
}, []);
  return (
    <header className='header-con' >
      <SiGithub />
      <nav className="navbar navbar-expand-lg navbar-dark">
        <div className="container-fluid">

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <div className="navbar-nav mx-auto mb-2 mb-lg-0">
              <a title="Github" target="_blank" className="navbar-brand pb-5" href="https://github.com"><span className=' pe-3   '><PiUserSwitchLight className=' float-lg-none' /></span>
 User Finder</a>
            </div>

          </div>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <div className="navbar-nav mx-auto mb-2 mb-lg-0" data-aos="fade-left">
              <img src={image1} alt="ast" />
            </div>

          </div>
        </div>
      </nav>

    </header>
  )
}

export default Header