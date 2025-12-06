import React from 'react'
import { Link,NavLink } from 'react-router-dom'
import { FaBagShopping } from "react-icons/fa6";
import { FaBars } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";


const navitems = [
    {path : '/', label: 'Furniture' },
    {path : '/shop', label: 'Shop'},
    {path : '/about', label: 'About Us'},
    {path : '/contact', label: 'Contact'}

]


const Navitems = ({toggleMenu}) => {
    return(
        <ul className='flex  flex-col md:flex-row items-center md:space-x-4 gap-8'>
            {navitems.map((item, index) =>  (
                    <li key={index} onClick={toggleMenu}>
                        <NavLink to={item.path}
                        className={({ isActive }) =>
                            isActive
                              ? "text-[#E58411]  font-bold"
                              : "hover:text-amber-400"
                          }
                        >{item.label}</NavLink>
                    </li>
                )
            )}
        </ul>

    )




}

const Navbar = () => {
    const [isMenuOpen,setIsMenuOpen]=React.useState(false)
    const [isScrolled,setIsScrolled]=React.useState(false)

    function toggleMenu ()
    {
        setIsMenuOpen(prevState=>!prevState)
    }
    React.useEffect(()=>{
        const handleScroll = ()=>
        {
           if(window.scrollY>50)
           {
            setIsScrolled(true);
           }
           else{
           setIsScrolled(false);
           }
        }
        window.addEventListener('scroll',handleScroll);
        return ()=>{
        window.addEventListener('scroll',handleScroll);
           
        }
    },[])


    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition duration-300 ease-in-out ${isScrolled?"bg-white shadow-md":"bg-transparent text-white"}`}>
            <nav className='max-w-screen-2xl container mx-auto flex justify-between items-center py-6 px-4'>
               <Link to='/' className='font-bold'>Panto</Link>

            <div onClick={toggleMenu}className='md:hidden cursor-pointer text-xl hover:text-amber-500'>
                {isMenuOpen? null :<FaBars />}
            </div>

            <div className='hidden md:flex'>
                <Navitems />
            </div>

            <div className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-80 flex flex-col items-center justify-center space-y-8 text-white transition-transform transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden `}>
                <div className='cursor-pointer absolute top-4 right-4 text-xl' onClick={toggleMenu}>
                <FaTimes />
                </div>
                <Navitems toggleMenu={toggleMenu}/>

            </div>

            <div className='hidden md:block cursor-pointer relative ' >
                <FaBagShopping className='text-xl'/>
                <sup className=' absolute top-0 -right-3 bg-amber-500 text-white w-5 h-5 rounded-full flex items-center justify-center'>0</sup>
            </div>
            </nav>
        </header>
    )
}

export default Navbar