import React from 'react'
import { assets } from '../assets/assets'
import { SiTelegram } from "react-icons/si";
import { BsLinkedin } from "react-icons/bs";
import {motion} from "motion/react"

const Footer = () => {
  return (
    
   

    <motion.div initial={{opacity:0,y:30}} 
      whileInView={{opacity:1,y:0}}
       transition={{duration:0.6}}  className='text-gray-500/80 pt-8 px-6 md:px-16 lg:px-24 xl:px-32'>
          <motion.div initial={{opacity:0,y:20}} 
      whileInView={{opacity:1,y:0}}
       transition={{delay:0.2,duration:0.6}} className='flex flex-wrap justify-between items-start gap-8  pb-6 border-borderColor border-b'>
                <div className='max-w-80'>
                    <motion.img initial={{opacity:0}} 
      whileInView={{opacity:1}}
       transition={{delay:0.3,duration:0.5}} src={assets.logo} alt="logo" className=' h-8 md:h-9' />
                    <motion.p  initial={{opacity:0}} 
      whileInView={{opacity:1}}
       transition={{delay:0.4,duration:0.5}}className='max-w-80 mt-3 '>
                      Premium car rental service with a wide selection of luxury and everyday vehicles for all your driving needs.
                    </motion.p>
                   <motion.div initial={{opacity:0}} 
      whileInView={{opacity:1}}
       transition={{delay:0.5,duration:0.5}}className='flex items-center gap-6 mt-6'>
                       <a href="https://t.me/ZMTewodros"><SiTelegram/></a> 
                       <a href="https://www.linkedin.com/in/tewodros-melkamu-32987436b"><BsLinkedin/></a>
                       
                       
            

                        
                    </motion.div>
              </div>
              
                <motion.div initial={{opacity:0,y:20}} 
      whileInView={{opacity:1,y:0}}
       transition={{duration:0.6,delay:0.4}}>
                    <h2 className='text-base font-medium text-gray-800'>Quick Links</h2>
                    <ul className='mt-3 flex flex-col gap-1.5 '>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Browse Cars</a></li>
                        <li><a href="#">List Your Cars</a></li>
                        <li><a href="#">About Us</a></li>
                        
                    </ul>
                </motion.div>

                <motion.div initial={{opacity:0,y:20}} 
      whileInView={{opacity:1,y:0}}
       transition={{duration:0.6,delay:0.4}}>
                    <h2 className='text-base font-medium text-gray-800'>Resources</h2>
                    <ul className='mt-3 flex flex-col gap-1.5 '>
                        <li><a href="#">Help Center</a></li>
                        <li><a href="#">Terms of Services</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Insurance</a></li>
                        
                    </ul>
                </motion.div>

                <motion.div  initial={{opacity:0,y:20}} 
      whileInView={{opacity:1,y:0}}
       transition={{duration:0.6,delay:0.4}}>
                    <h2 className='text-base font-medium text-gray-800'>Contact</h2>
                    <ul className='mt-3 flex flex-col gap-1.5 '>
                        <li>1234 Luxury Drive</li>
                        <li>Debre tabor,Ethiopia</li>
                        <li>+251 989150389</li>
                        <li>Group5@gmail.com</li>
                        
                    </ul>
                </motion.div>


                     
           </motion.div>
           
            <motion.div initial={{opacity:0,y:10}} 
      whileInView={{opacity:1,y:0}}
       transition={{duration:0.6,delay:0.6}}
       className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
               <p>© {new Date().getFullYear()} Brand. All rights reserved.</p>
               <ul className='flex items-center gap-4'>                    
                <li><a href="#">Privacy</a><span> |</span></li>
                    <li><a href="#">Terms</a><span> |</span></li>
                    <li><a href="#">Cookies</a></li>
                </ul>
            </motion.div>
        </motion.div>
        
  )
}

export default Footer