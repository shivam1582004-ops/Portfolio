import {motion } from "framer-motion";
import Spline from "@splinetool/react-spline";


const HeroSection = () => {
  return (
    <section className="h-screen bg-gradient-to-b
    from-violet-900 to-black flex xl:flex-row flex-col-reverse
    items-center justify-between lg:px-24 px-10 ">

    {/**left side  */}
    <div className="z-40 xl:mb-0 mb-[20%]">
        <motion.h1
        initial={{opacity:0,y:500}}
        animate={{opacity:1,y:0}}
        transition={{
            type:"spring",
            stiffness:100,
            damping:20,
            delay:0.4,
            duration:0.3,

        }}
        className="text-4xl md:text-5xl
        lg:text-6xl font-bold z-10 mb-6"> 
          I am Shivam Yadav
        </motion.h1>

        <motion.p
        initial={{opacity:0,y:500}}
        animate={{opacity:1,y:0}}
        transition={{
            type:"spring",
            stiffness:100,
            damping:20,
            delay:0.6,
            duration:0.3,

        }}
        className="text-2xl md:text-3xl text-purple-200 max-w-2xl">
         
        A Software Engineer.
         
        </motion.p>
        
    </div>
    {/**right side */}
        <Spline className="absolute xl:right-[-28%] right-0 top-[-20%]
        lg:top-0"
        scene="https://prod.spline.design/ZH0N0X5EF3nNQdC1/scene.splinecode" />
    </section>
  )
}

export default HeroSection
