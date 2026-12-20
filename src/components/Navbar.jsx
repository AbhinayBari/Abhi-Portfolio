import { FaArrowRight } from 'react-icons/fa'
import { navMenu } from '../assets/assets.js'
const Navbar = () => {
    return (
        <div className="fixed w-full py-4 z-50  bg-white/30 border-b border-white/30 Navbar">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between">
                     <div className="text-2xl font-bold text-black shadow-lg button-action py-2 rounded-full  border border-white logo animate-pulse flex items-center gap-2 cursor-pointer hover:scale-105 transition duration-300 ease-in-out">
                        {/*Logo*/}
                        <span className ="text-white" >MR ~ </span>
                        <span className="text-cyan-500 font-orbitron">ABHINAY BARI.</span>
                    </div>
                    {/*Navigation Menu*/}
                     <div className="hidden md:flex space-x-8 border border-white rounded-full px-12 py-4  shadow-xl text-cyan-500 cursor-pointer hover:scale-105 transition duration-300 ease-in-out navmenu">
                        {
                         navMenu.map((item, index) => (
                        <a className="navmenu" key={index} href={`#${item}`}>{item}</a>
                        ))}
                    </div>
                    {/*button*/}
                    <div>
                        <a href= "/Abhinay Bari cv.pdf" download>
                            <button className='px-10 button-action border border-white rounded-full text-white font-bold hover:bg-cyan-800 hover:text-white transition duration-300 flex items-center gap-2 cursor-pointer shadow-xl hover:scale-105'>
                                Click Resume
                                <FaArrowRight className="text-white text-sm " />
                            </button>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}   

export default Navbar