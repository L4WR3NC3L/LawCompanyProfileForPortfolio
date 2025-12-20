import { Link } from "react-router-dom"

import CompanyLogo from "./CompanyLogo"

interface NavBarProps {
  isLightMode?: boolean;
}

function NavBar({ isLightMode=true }: NavBarProps) {
  return (
    <nav className={`bg-neutral-primary absolute w-full z-20 top-0 start-0 ${isLightMode ? 'bg-white' : ''} border-b border-white`}>
      <div className="relative max-w-screen-xl flex flex-wrap items-center mx-auto p-4">
        <Link to="https://flowbite.com/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <CompanyLogo isLightMode={isLightMode} />
        </Link>
        <div className="flex ml-auto md:hidden space-x-3 md:space-x-0 rtl:space-x-reverse">
            <button data-collapse-toggle="navbar-sticky" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary" aria-controls="navbar-sticky" aria-expanded="false">
                <span className="sr-only">Open main menu</span>
                <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="white" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h14"/></svg>
            </button>
        </div>
        <div className="hidden w-full md:flex md:w-auto md:absolute md:left-1/2 md:-translate-x-1/2" id="navbar-sticky">
          <ul className={`flex flex-col gap-10 p-4 md:p-0 mt-4 font-yamatramanav ${isLightMode ? 'text-black' : 'text-white'} md:text-lg lg:text-xl border border-white rounded-base bg-neutral-secondary-soft md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-neutral-primary`}>
            <li>
              <Link to="/" className="block py-2 px-3 bg-brand rounded-sm md:bg-transparent md:text-fg-brand md:p-0" aria-current="page">Home</Link>
            </li>
            <li>
              <Link to="/practice-areas" className="block py-2 px-3 rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Practice Areas</Link>
            </li>
            <li>
              <Link to="/about" className="block py-2 px-3 rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">About</Link>
            </li>
            <li>
              <Link to="/contact" className="block py-2 px-3 rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>


  )
}

export default NavBar