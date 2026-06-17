// import React from 'react'
// import { Link, useLocation } from 'react-router-dom';
// import Button from './Button'

// const Navbar = () => {

//     const [menuOpen, setMenuOpen] = React.useState(false)
//     const [scrollY, setScrollY] = React.useState(0)
//     const [activeIndex, setActiveIndex] = React.useState(0)
//     const [indicatorStyle, setIndicatorStyle] = React.useState({ left: 0, width: 0 })
//     const navItemsRef = React.useRef([])
//     const scrollTimeoutRef = React.useRef(null)
//     const location = useLocation()
    
//     const navItems = [
//         { name: 'Products', path: '/products' },
//         { name: 'About', path: '/about' },
//         { name: 'Home', path: '/' },
//         { name: 'Profile', path: '/profile' },
//         { name: 'Contact', path: '/contact' }
//     ];

//     React.useEffect(() => {
//         const handleScroll = () => {
//             if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
//             scrollTimeoutRef.current = setTimeout(() => {
//                 setScrollY(window.scrollY)
//             }, 10)
//         }
//         window.addEventListener('scroll', handleScroll, { passive: true })
//         return () => {
//             window.removeEventListener('scroll', handleScroll)
//             if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
//         }
//     }, [])

//     React.useEffect(() => {
//         // Find active item based on current location
//         const currentIndex = navItems.findIndex(item => item.path === location.pathname)
//         const index = currentIndex !== -1 ? currentIndex : 0
//         setActiveIndex(index)
//         updateIndicator(index)
//     }, [location.pathname])

//     const updateIndicator = (index) => {
//         if (navItemsRef.current[index]) {
//             const activeElement = navItemsRef.current[index]
//             setIndicatorStyle({
//                 left: activeElement.offsetLeft,
//                 width: activeElement.offsetWidth
//             })
//         }
//     }

//     const handleLinkClick = (index) => {
//         setActiveIndex(index)
//         updateIndicator(index)
//     }

//     const logoOpacity = Math.max(0, 1 - scrollY / 120)
//     const logoTransform = `translateY(-${Math.min(60, scrollY * 0.5)}px)`
//     const buttonOpacity = Math.max(0, 1 - scrollY / 120)
//     const buttonTransform = `translateX(-${Math.min(60, scrollY * 0.5)}px)`
//     const isScrolled = scrollY > 120

//   return (
//     // <div className="bg-gray-800 text-white p-4 h-25 flex items-center justify-between">
//     //     <h1 className="text-3xl font-bold">Sportzy</h1>
//     //     <div className="space-x-4">
//     //         <ul className="flex justify-center items-center text-center space-x-4 text-2xl font-semibold px-5">
//     //             <li className='hover:text-gray-300'><Link to="/" >Home</Link></li>
//     //             <li className='hover:text-gray-300'><Link to="/products" >Products</Link></li>
//     //             <li className='hover:text-gray-300'><Link to="/cart" >Cart</Link></li>
//     //             <li className='hover:text-gray-300'><Link to="/profile" >Profile</Link></li>
//     //             <Button value="Login" />
//     //             <Button value="Sign Up" />
//     //         </ul>
//     //     </div>
//     // </div>

    
    
//         <>
//             <style>
//                 {`
//                     @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
//                     *{
//                         font-family: "Geist", sans-serif;
//                     }
//                     @keyframes fadeIn {
//                         from {
//                             opacity: 0;
//                             transform: translateY(-10px);
//                         }
//                         to {
//                             opacity: 1;
//                             transform: translateY(0);
//                         }
//                     }
//                     .animate-in {
//                         animation: fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
//                     }
//                 `}
//             </style>
//             <nav className={`sticky top-0 z-40 px-6 md:px-12 lg:px-24 xl:px-40 py-4 flex items-center justify-between gap-4 transition-all duration-500 ease-in-out ${
//                 isScrolled 
//                     ? 'bg-transparent border-transparent' 
//                     : 'bg-white/80 backdrop-blur-md border-b border-zinc-200/50'
//             }`}>
//                 <div 
//                     className="flex-shrink-0 overflow-hidden transition-all duration-500 ease-in-out"
//                     style={{ 
//                         width: isScrolled ? '0px' : '160px',
//                         opacity: isScrolled ? 0 : 1
//                     }}
//                 >
//                     <Link to="https://prebuiltui.com" className="hover:scale-105 transition-transform duration-300 ease-out inline-block" style={{ opacity: logoOpacity, transform: logoTransform }}>
//                         <svg width="151" height="36" viewBox="0 0 151 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M38.786 14.72q.696-.912 1.896-1.536t2.712-.624q1.728 0 3.144.864 1.44.84 2.256 2.376t.816 3.528-.816 3.576q-.816 1.56-2.256 2.448-1.416.864-3.144.864-1.512 0-2.688-.6-1.176-.624-1.92-1.536v8.208H36.05V12.776h2.736zm8.04 4.608q0-1.368-.576-2.352-.552-1.008-1.488-1.512a3.86 3.86 0 0 0-1.968-.528q-1.032 0-1.968.528-.912.528-1.488 1.536-.552 1.008-.552 2.376t.552 2.4q.576 1.008 1.488 1.536.936.528 1.968.528 1.056 0 1.968-.528.936-.552 1.488-1.584.576-1.032.576-2.4m8.226-4.632q.6-1.008 1.584-1.56 1.008-.576 2.376-.576v2.832h-.696q-1.608 0-2.448.816-.816.816-.816 2.832V26h-2.736V12.776h2.736zm18.595 4.368q0 .744-.096 1.344H63.447q.12 1.584 1.176 2.544t2.592.96q2.208 0 3.12-1.848h2.952q-.6 1.824-2.184 3-1.56 1.152-3.888 1.152-1.896 0-3.408-.84a6.3 6.3 0 0 1-2.352-2.4q-.84-1.56-.84-3.6t.816-3.576q.84-1.56 2.328-2.4 1.512-.84 3.456-.84 1.872 0 3.336.816a5.75 5.75 0 0 1 2.28 2.304q.816 1.464.816 3.384M70.79 18.2q-.024-1.512-1.08-2.424t-2.616-.912q-1.416 0-2.424.912-1.008.888-1.2 2.424zm8.284-3.456q.696-.96 1.896-1.56 1.224-.624 2.712-.624 1.752 0 3.168.84t2.232 2.4q.816 1.536.816 3.528t-.816 3.576q-.816 1.56-2.256 2.448-1.416.864-3.144.864-1.536 0-2.736-.6-1.176-.6-1.872-1.536V26H76.34V8.24h2.736zm8.04 4.584q0-1.368-.576-2.352-.552-1.008-1.488-1.512a3.86 3.86 0 0 0-1.968-.528q-1.032 0-1.968.528-.912.528-1.488 1.536-.552 1.008-.552 2.376t.552 2.4q.576 1.008 1.488 1.536.936.528 1.968.528 1.056 0 1.968-.528.936-.552 1.488-1.584.576-1.032.576-2.4m17.466-6.552V26h-2.736v-1.56q-.648.816-1.704 1.296a5.4 5.4 0 0 1-2.208.456q-1.56 0-2.808-.648-1.224-.648-1.944-1.92-.696-1.272-.696-3.072v-7.776h2.712v7.368q0 1.776.888 2.736.888.936 2.424.936t2.424-.936q.912-.96.912-2.736v-7.368zm5.002-1.752q-.744 0-1.248-.504a1.7 1.7 0 0 1-.504-1.248q0-.744.504-1.248a1.7 1.7 0 0 1 1.248-.504q.72 0 1.224.504t.504 1.248-.504 1.248a1.67 1.67 0 0 1-1.224.504m1.344 1.752V26h-2.736V12.776zm6.328-4.536V26h-2.736V8.24zm6.784 6.768v7.32q0 .744.336 1.08.36.312 1.2.312h1.68V26h-2.16q-1.848 0-2.832-.864t-.984-2.808v-7.32h-1.56v-2.232h1.56V9.488h2.76v3.288h3.216v2.232zm17.714-2.232V26h-2.736v-1.56q-.648.816-1.704 1.296a5.4 5.4 0 0 1-2.208.456q-1.56 0-2.808-.648-1.224-.648-1.944-1.92-.696-1.272-.696-3.072v-7.776h2.712v7.368q0 1.776.888 2.736.888.936 2.424.936t2.424-.936q.912-.96.912-2.736v-7.368zm5.002-1.752q-.744 0-1.248-.504a1.7 1.7 0 0 1-.504-1.248q0-.744.504-1.248a1.7 1.7 0 0 1 1.248-.504q.72 0 1.224.504t.504 1.248-.504 1.248a1.67 1.67 0 0 1-1.224.504m1.344 1.752V26h-2.736V12.776z" fill="#000" /><path d="m7.25 10.86 6 3.366 6-3.367m-12 20.176v-6.721l-6-3.367m24 0-6 3.367v6.72M1.61 14.42l11.64 6.54 11.64-6.54M13.25 34V20.947m12 5.18v-10.36c0-.454-.124-.9-.358-1.293a2.63 2.63 0 0 0-.975-.947l-9.333-5.18a2.73 2.73 0 0 0-2.667 0l-9.333 5.18a2.63 2.63 0 0 0-.976.947 2.54 2.54 0 0 0-.358 1.293v10.36c0 .454.124.9.358 1.293s.57.72.976.947l9.333 5.18a2.73 2.73 0 0 0 2.667 0l9.333-5.18a2.63 2.63 0 0 0 .975-.947 2.53 2.53 0 0 0 .358-1.293" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
//                     </Link>
//                 </div>

//                 {/* <div className="hidden md:flex items-center bg-zinc-50 border border-zinc-200 rounded-full px-1 py-1 gap-2">
//                     {navItems.map((item) => (
//                         <a key={item} href="#" className={`px-4 py-1.5 rounded-full text-sm transition-colors ${item === 'Products' ? 'bg-white border border-zinc-200 font-medium text-zinc-800 hover:text-zinc-600' : 'text-zinc-500 hover:text-zinc-400' }`} >
//                             {item}
//                         </a>
//                     ))}
//                 </div> */}
//                 <div className="hidden md:flex items-center justify-center transition-all duration-500 ease-in-out" style={{ flex: 1 }}>
//                     <div 
//                         className={`relative flex items-center rounded-full px-2 py-1.5 gap-2 transition-all duration-500 ease-out border ${
//                             isScrolled 
//                                 ? 'bg-white border-zinc-300/80 shadow-lg shadow-black/5' 
//                                 : 'bg-zinc-50 border-zinc-200'
//                         }`}
//                         style={{ 
//                             transform: isScrolled ? 'scale(1.08)' : 'scale(1)'
//                         }}
//                     >
//                         {/* Animated sliding indicator */}
//                         <div
//                             className="absolute rounded-full bg-white border border-zinc-200 transition-all duration-500 ease-out"
//                             style={{
//                                 left: `${indicatorStyle.left}px`,
//                                 width: `${indicatorStyle.width}px`,
//                                 height: '32px',
//                                 zIndex: 0,
//                                 top: '50%',
//                                 transform: 'translateY(-50%)',
//                                 pointerEvents: 'none'
//                             }}
//                         />

//                         {navItems.map((item, index) => (
//                             <Link 
//                                 key={item.name} 
//                                 ref={(el) => navItemsRef.current[index] = el}
//                                 to={item.path} 
//                                 onClick={() => handleLinkClick(index)}
//                                 className={`relative px-4 py-1.5 rounded-full text-sm transition-all duration-300 ease-out z-10 cursor-pointer hover:scale-105 transition-transform duration-300 ease-out ${
//                                     activeIndex === index 
//                                         ? 'font-medium text-zinc-800' 
//                                         : 'text-zinc-500 hover:text-zinc-600' 
//                                 }`}
//                             >
//                                 {item.name}
//                             </Link>
//                         ))}
//                     </div>
//                 </div>
//                 <div 
//                     className="flex-shrink-0 flex justify-end overflow-hidden transition-all duration-500 ease-in-out"
//                     style={{ 
//                         width: isScrolled ? '0px' : '160px',
//                         opacity: isScrolled ? 0 : 1
//                     }}
//                 >
//                     <div style={{ 
//                         opacity: buttonOpacity, 
//                         transform: buttonTransform,
//                         transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
//                     }}>
//                         <Button value="Get started" target="/products" />
//                     </div>
//                 </div>
//                 {/* <button className="hidden md:flex items-center gap-2.5 bg-linear-to-r from-zinc-950 to-zinc-500 text-zinc-50 hover:text-zinc-200 text-sm font-medium pl-5 pr-2 py-2 rounded-full cursor-pointer border-0">
//                     Get started
//                     <span className="size-7 rounded-full bg-white flex items-center justify-center">
//                         <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M.6 4.602h10m-4-4 4 4-4 4" stroke="#3f3f47" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
//                     </span>
//                 </button> */}

//                 <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1">
//                     <span className={`block w-6 h-0.5 bg-zinc-800 transition-transform duration-300 ease-out ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
//                     <span className={`block w-6 h-0.5 bg-zinc-800 transition-opacity duration-300 ease-out ${menuOpen ? 'opacity-0' : ''}`}></span>
//                     <span className={`block w-6 h-0.5 bg-zinc-800 transition-transform duration-300 ease-out ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
//                 </button>

//                 {menuOpen && (
//                     <div className="absolute top-full left-0 w-full bg-white border-t border-zinc-200 flex flex-col p-5 gap-1 md:hidden z-50 animate-in fade-in duration-300">
//                         {navItems.map((item) => (
//                             <Link key={item.name} to={item.path} onClick={() => setMenuOpen(false)} className={`px-4 py-2.5 rounded-lg text-sm block transition-colors duration-200 ease-out ${item.name === 'Products' ? 'bg-zinc-50 font-medium text-zinc-800' : 'text-zinc-500 hover:bg-zinc-50' }`} >
//                                 {item.name}
//                             </Link>
//                         ))}
//                         <button className="flex items-center justify-center gap-2.5 bg-linear-to-r from-zinc-950 to-zinc-500 text-zinc-50 text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer border-0 mt-3 w-fit transition-transform duration-200 ease-out hover:scale-105">
//                             Get started
//                             <span className="size-7 rounded-full bg-white flex items-center justify-center">
//                                 <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M.6 4.602h10m-4-4 4 4-4 4" stroke="#3f3f47" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
//                             </span>
//                         </button>
//                     </div>
//                 )}
//             </nav>
//         </>
    

//   )
// }

// export default Navbar



import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from './Button'
import { useAuth } from "../context/AuthContext";
import { FiUser, FiShoppingCart } from 'react-icons/fi';


const Navbar = () => {
  const { isLoggedIn, loading, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = React.useState(false)
  const [scrollY, setScrollY] = React.useState(0)
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [indicatorStyle, setIndicatorStyle] = React.useState({ left: 0, width: 0 })
  const navItemsRef = React.useRef([])
  const scrollTimeoutRef = React.useRef(null)
  const location = useLocation()

  const baseNavItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const navItems = baseNavItems;

  React.useEffect(() => {
    const handleScroll = () => {
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
      scrollTimeoutRef.current = setTimeout(() => {
        setScrollY(window.scrollY)
      }, 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current)
    }
  }, [])

  React.useEffect(() => {
    // Find active item based on current location
    const currentIndex = navItems.findIndex(item => item.path === location.pathname)
    const index = currentIndex !== -1 ? currentIndex : 0
    setActiveIndex(index)
    updateIndicator(index)
  }, [location.pathname])

  React.useEffect(() => {
    updateIndicator(activeIndex)
  }, [activeIndex])

  const updateIndicator = (index) => {
    if (navItemsRef.current[index]) {
      const activeElement = navItemsRef.current[index]
      setIndicatorStyle({
        left: activeElement.offsetLeft,
        width: activeElement.offsetWidth
      })
    }
  }

  const handleLinkClick = (index) => {
    setActiveIndex(index)
    updateIndicator(index)
  }

  const logoOpacity = Math.max(0, 1 - scrollY / 120)
  const logoTransform = `translateY(-${Math.min(60, scrollY * 0.5)}px)`
  const buttonOpacity = Math.max(0, 1 - scrollY / 120)
  const buttonTransform = `translateX(-${Math.min(60, scrollY * 0.5)}px)`
  const isScrolled = scrollY > 120

  return (
    <>
      <style>
        {`
                    @import url('https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap');
                    *{
                        font-family: "Geist", sans-serif;
                    }
                    @keyframes fadeIn {
                        from {
                            opacity: 0;
                            transform: translateY(-10px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                    .animate-in {
                        animation: fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                    }
                `}
      </style>
      <nav className={`sticky top-0 z-40 px-6 md:px-12 lg:px-24 xl:px-40 py-4 flex items-center justify-between gap-4 transition-all duration-500 ease-in-out ${
        isScrolled
          ? 'bg-transparent border-transparent'
          : 'bg-white/80 backdrop-blur-md border-b border-zinc-200/50'
      }`}>
        <div
          className="flex-shrink-0 overflow-hidden transition-all duration-500 ease-in-out"
          style={{
            width: isScrolled ? '0px' : '160px',
            opacity: isScrolled ? 0 : 1
          }}
        >
          <Link to="https://prebuiltui.com" className="hover:scale-105 transition-transform duration-300 ease-out inline-block" style={{ opacity: logoOpacity, transform: logoTransform }}>
            <svg width="151" height="36" viewBox="0 0 151 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M38.786 14.72q.696-.912 1.896-1.536t2.712-.624q1.728 0 3.144.864 1.44.84 2.256 2.376t.816 3.528-.816 3.576q-.816 1.56-2.256 2.448-1.416.864-3.144.864-1.512 0-2.688-.6-1.176-.624-1.92-1.536v8.208H36.05V12.776h2.736zm8.04 4.608q0-1.368-.576-2.352-.552-1.008-1.488-1.512a3.86 3.86 0 0 0-1.968-.528q-1.032 0-1.968.528-.912.528-1.488 1.536-.552 1.008-.552 2.376t.552 2.4q.576 1.008 1.488 1.536.936.528 1.968.528 1.056 0 1.968-.528.936-.552 1.488-1.584.576-1.032.576-2.4m8.226-4.632q.6-1.008 1.584-1.56 1.008-.576 2.376-.576v2.832h-.696q-1.608 0-2.448.816-.816.816-.816 2.832V26h-2.736V12.776h2.736zm18.595 4.368q0 .744-.096 1.344H63.447q.12 1.584 1.176 2.544t2.592.96q2.208 0 3.12-1.848h2.952q-.6 1.824-2.184 3-1.56 1.152-3.888 1.152-1.896 0-3.408-.84a6.3 6.3 0 0 1-2.352-2.4q-.84-1.56-.84-3.6t.816-3.576q.84-1.56 2.328-2.4 1.512-.84 3.456-.84 1.872 0 3.336.816a5.75 5.75 0 0 1 2.28 2.304q.816 1.464.816 3.384M70.79 18.2q-.024-1.512-1.08-2.424t-2.616-.912q-1.416 0-2.424.912-1.008.888-1.2 2.424zm8.284-3.456q.696-.96 1.896-1.56 1.224-.624 2.712-.624 1.752 0 3.168.84t2.232 2.4q.816 1.536.816 3.528t-.816 3.576q-.816 1.56-2.256 2.448-1.416.864-3.144.864-1.536 0-2.736-.6-1.176-.6-1.872-1.536V26H76.34V8.24h2.736zm8.04 4.584q0-1.368-.576-2.352-.552-1.008-1.488-1.512a3.86 3.86 0 0 0-1.968-.528q-1.032 0-1.968.528-.912.528-1.488 1.536-.552 1.008-.552 2.376t.552 2.4q.576 1.008 1.488 1.536.936.528 1.968.528 1.056 0 1.968-.528.936-.552 1.488-1.584.576-1.032.576-2.4m17.466-6.552V26h-2.736v-1.56q-.648.816-1.704 1.296a5.4 5.4 0 0 1-2.208.456q-1.56 0-2.808-.648-1.224-.648-1.944-1.92-.696-1.272-.696-3.072v-7.776h2.712v7.368q0 1.776.888 2.736.888.936 2.424.936t2.424-.936q.912-.96.912-2.736v-7.368zm5.002-1.752q-.744 0-1.248-.504a1.7 1.7 0 0 1-.504-1.248q0-.744.504-1.248a1.7 1.7 0 0 1 1.248-.504q.72 0 1.224.504t.504 1.248-.504 1.248a1.67 1.67 0 0 1-1.224.504m1.344 1.752V26h-2.736V12.776zm6.328-4.536V26h-2.736V8.24zm6.784 6.768v7.32q0 .744.336 1.08.36.312 1.2.312h1.68V26h-2.16q-1.848 0-2.832-.864t-.984-2.808v-7.32h-1.56v-2.232h1.56V9.488h2.76v3.288h3.216v2.232zm17.714-2.232V26h-2.736v-1.56q-.648.816-1.704 1.296a5.4 5.4 0 0 1-2.208.456q-1.56 0-2.808-.648-1.224-.648-1.944-1.92-.696-1.272-.696-3.072v-7.776h2.712v7.368q0 1.776.888 2.736.888.936 2.424.936t2.424-.936q.912-.96.912-2.736v-7.368zm5.002-1.752q-.744 0-1.248-.504a1.7 1.7 0 0 1-.504-1.248q0-.744.504-1.248a1.7 1.7 0 0 1 1.248-.504q.72 0 1.224.504t.504 1.248-.504 1.248a1.67 1.67 0 0 1-1.224.504m1.344 1.752V26h-2.736V12.776z" fill="#000" /><path d="m7.25 10.86 6 3.366 6-3.367m-12 20.176v-6.721l-6-3.367m24 0-6 3.367v6.72M1.61 14.42l11.64 6.54 11.64-6.54M13.25 34V20.947m12 5.18v-10.36c0-.454-.124-.9-.358-1.293a2.63 2.63 0 0 0-.975-.947l-9.333-5.18a2.73 2.73 0 0 0-2.667 0l-9.333 5.18a2.63 2.63 0 0 0-.976.947 2.54 2.54 0 0 0-.358 1.293v10.36c0 .454.124.9.358 1.293s.57.72.976.947l9.333 5.18a2.73 2.73 0 0 0 2.667 0l9.333-5.18a2.63 2.63 0 0 0 .975-.947 2.53 2.53 0 0 0 .358-1.293" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
        </div>

        <div className="hidden md:flex items-center justify-center transition-all duration-500 ease-in-out" style={{ flex: 1 }}>
          <div
            className={`relative flex items-center rounded-full px-2 py-1.5 gap-2 transition-all duration-500 ease-out border ${
              isScrolled
                ? 'bg-white border-zinc-300/80 shadow-lg shadow-black/5'
                : 'bg-zinc-50 border-zinc-200'
            }`}
            style={{
              transform: isScrolled ? 'scale(1.08)' : 'scale(1)'
            }}
          >
            {/* Animated sliding indicator */}
            <div
              className="absolute rounded-full bg-white border border-zinc-200 transition-all duration-500 ease-out"
              style={{
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`,
                height: '32px',
                zIndex: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                pointerEvents: 'none'
              }}
            />

            {navItems.map((item, index) => (
              <Link
                key={item.name}
                ref={(el) => navItemsRef.current[index] = el}
                to={item.path}
                onClick={() => handleLinkClick(index)}
                className={`relative px-4 py-1.5 rounded-full text-sm transition-all duration-300 ease-out z-10 cursor-pointer hover:scale-105 transition-transform duration-300 ease-out ${
                  activeIndex === index
                    ? 'font-medium text-zinc-800'
                    : 'text-zinc-500 hover:text-zinc-600'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <button
              onClick={() => navigate('/cart')}
              className="relative w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center z-10 hover:bg-zinc-200 transition-colors duration-200 ease-out ml-2"
              title="Shopping Cart"
            >
              <FiShoppingCart className="w-5 h-5 text-zinc-700" />
            </button>
            {isLoggedIn && !loading && (
              <button
                onClick={() => navigate('/profile')}
                className="relative w-10 h-10 rounded-full bg-zinc-200 flex items-center justify-center z-10 hover:bg-zinc-300 transition-colors duration-200 ease-out ml-2"
                title="Profile"
              >
                <FiUser className="w-5 h-5 text-zinc-700" />
              </button>
            )}
          </div>
        </div>
        <div
          className="flex-shrink-0 flex justify-end overflow-hidden transition-all duration-500 ease-in-out"
          style={{
            width: isScrolled ? '0px' : '160px',
            opacity: isScrolled ? 0 : 1
          }}
        >
          <div style={{
            opacity: buttonOpacity,
            transform: buttonTransform,
            transition: 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
          }}>
            {isLoggedIn && !loading ? (
              <button
                onClick={() => logout()}
                className="bg-linear-to-r from-red-600 to-red-500 text-white text-sm font-medium px-6 py-2 rounded-full cursor-pointer border-0 transition-all duration-200 ease-out hover:scale-105"
              >
                Logout
              </button>
            ) : (
              <Button value="Get started" target="/login" />
            )}
          </div>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1">
          <span className={`block w-6 h-0.5 bg-zinc-800 transition-transform duration-300 ease-out ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-zinc-800 transition-opacity duration-300 ease-out ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-0.5 bg-zinc-800 transition-transform duration-300 ease-out ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-t border-zinc-200 flex flex-col p-5 gap-1 md:hidden z-50 animate-in fade-in duration-300">
            {navItems.map((item) => (
              <Link key={item.name} to={item.path} onClick={() => setMenuOpen(false)} className={`px-4 py-2.5 rounded-lg text-sm block transition-colors duration-200 ease-out ${item.path === location.pathname ? 'bg-zinc-50 font-medium text-zinc-800' : 'text-zinc-500 hover:bg-zinc-50' }`} >
                {item.name}
              </Link>
            ))}
            <button
              onClick={() => {
                navigate('/cart');
                setMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2.5 bg-zinc-100 text-zinc-700 text-sm font-medium px-4 py-2.5 rounded-lg cursor-pointer border-0 mt-2 transition-colors duration-200 ease-out hover:bg-zinc-200"
            >
              <FiShoppingCart className="w-5 h-5" />
              Cart
            </button>
            {isLoggedIn && !loading ? (
              <button
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2.5 bg-linear-to-r from-red-600 to-red-500 text-white text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer border-0 mt-3 w-fit transition-transform duration-200 ease-out hover:scale-105"
              >
                Logout
              </button>
            ) : (
              <button className="flex items-center justify-center gap-2.5 bg-linear-to-r from-zinc-950 to-zinc-500 text-zinc-50 text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer border-0 mt-3 w-fit transition-transform duration-200 ease-out hover:scale-105">
                Get started
                <span className="size-7 rounded-full bg-white flex items-center justify-center">
                  <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M.6 4.602h10m-4-4 4 4-4 4" stroke="#3f3f47" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </span>
              </button>
            )}
            
          </div>
        )}
      </nav>
    </>
  )
}

export default Navbar