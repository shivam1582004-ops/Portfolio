import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FiGithub, FiInstagram, FiLinkedin, FiTwitter, FiX, FiMenu } from "react-icons/fi";
const Header = () => {
  //toggle menu
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);
  // contact form usestate
  const [contactFormOpen, setContactFormOpen] = useState(false);
  const openContactForm = () => setContactFormOpen(true)
  const closeContactForm = () => setContactFormOpen(false)
  return (
    <header className="absolute w-full z-50 
    transition-all duration-300">
      <div className="container mx-auto px-4 sm:px-6 
        lg:px-8 flex items-center justify-between h-16
        md:h-20">
        {/*logo/Name*/}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            delay: 0,
            duration: 1.5,
          }}

          className="flex items-center">

          <div className="h-10 w-10 rounded-xl 
            bg-gradient-to-r from-gray-500 to-gray-100 
            flex items-center justify-center
            text-purple-600 font-bold text-xl mr-3">
            &
          </div>

          <span className="text-xl font-bold
            bg-gradient-to-r from-gray-300 to-gray-100
            bg-clip-text text-transparent">
            PORTFOLIO
          </span>
        </motion.div>

        {/*desktop navi */}
        <nav className="lg:flex hidden space-x-8">
          {["Home", "About", "Projects", "Experience", "Contact"].map((item,
            index) => (
            <motion.a
              key={item}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20,
                delay: 0 + index * 0.1,
              }}
              className="relative text-gray-800 dark:text-gray-200
            hover:violet-600 dark:hover:text-violet-400 font-medium 
            transition-colors duration-300 group"
              href={`#${item.toLowerCase()}`}>
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-0.5
              bg-violet-600 group-hover:w-full transition-all
              duration-200"></span>
            </motion.a>
          ))}
        </nav>

        <div className="md:flex hidden items-center space-x-4">
          <motion.a
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.2 }}
            className="text-gray-700 dark:text-gray-300 hover:text-violet-600
          dark:hover:text-violet-400 
          transition-colors duration-200" href="https://github.com/shivam1582004-ops">
            <FiGithub className="w-5 h-5" />
          </motion.a>

          <motion.a
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.42, duration: 0.2 }}
            className="text-gray-700 dark:text-gray-300 hover:text-violet-600
          dark:hover:text-violet-400 
          transition-colors duration-200" href="https://www.linkedin.com/in/shivam-yadav-b015ab2a0/">
            <FiLinkedin className="w-5 h-5" />
          </motion.a>

          <motion.a
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.44, duration: 0.2 }}
            className="text-gray-700 dark:text-gray-300 hover:text-violet-600
          dark:hover:text-violet-400 
          transition-colors duration-200" href="https://instagram.com/shivam1582004">
            <FiInstagram className="w-5 h-5" />
          </motion.a>

          <motion.a
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.46, duration: 0.2 }}
            className="text-gray-700 dark:text-gray-300 hover:text-violet-600
          dark:hover:text-violet-400 
          transition-colors duration-200" href="https://x.com/ShivamY31908360">
            <FiTwitter className="w-5 h-5" />
          </motion.a>
        </div>

        <motion.button
          onClick={openContactForm}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.44,
            duration: 0.1,
            damping: 15,
            stiffness: 100,
            type: "spring"
          }}
          className="ml-4 px-4 py-2 rounded-xl bg-gradient-to-r
        from-purple-500 to-gray-100 text-violet-700 font-bold
        hover:from-violet-100 hover:to-slate-500 hover:text-violet
        transition-all duration-0">
          Hire Me..
        </motion.button>

        {/**Moblie menu button */}
        <div className="md:hidden flex items-center">
          <motion.button
            whileTap={{ scale: 0.5 }}
            onClick={toggleMenu}
            className="text-gray-300">
            {isOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </motion.button>
        </div>

      </div>

      {/**mobile menu */}
      <motion.div
    initial={{ opacity: 0, height: 0 }}
    animate={{
        opacity: isOpen ? 1 : 0,
        height: isOpen ? "auto" : 0,
    }}
    transition={{ duration: 0.2 }}
    className="md:hidden overflow-hidden bg-white
    dark:bg-gray-900 shadow-lg px-4 py-5 space-y-5">
    <nav className="flex flex-col space-y-3">
        {["Home", "About", "Projects", "Experience", "Contact"].map((item) =>
        (
            <a 
                onClick={toggleMenu} 
                className="relative text-gray-800 dark:text-gray-200
                           hover:text-violet-600 dark:hover:text-violet-400
                           font-medium transition-colors duration-300
                           group"
                key={item} 
                href={`#${item.toLowerCase()}`}>
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5
                                 bg-violet-600 group-hover:w-full
                                 transition-all duration-200"></span>
            </a>
        ))}
    </nav>

    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex space-x-5">
            <a href="https://github.com/shivam1582004-ops">
                <FiGithub className="h-5 w-5 text-gray-300" />
            </a>

            <a href="https://www.linkedin.com/in/shivam-yadav-b015ab2a0/">
                <FiLinkedin className="h-5 w-5 text-gray-300" />
            </a>

            <a href="https://instagram.com/shivam1582004">
                <FiInstagram className="h-5 w-5 text-gray-300" />
            </a>

            <a href="https://x.com/ShivamY31908360">
                <FiTwitter className="h-5 w-5 text-gray-300" />
            </a>
        </div>

        <button
            onClick={() => {
                toggleMenu()
                openContactForm()
            }}
            className="mt-4 block w-full px-4 py-2 rounded-lg
            bg-gradient-to-r from-violet-600 to-violet-300 font-bold">
            Contact Me
        </button>
    </div>
</motion.div>


      {/**contact */}
      <AnimatePresence>
        {contactFormOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 background-blur-sm z-50
            flex items-center justify-center p-4"

          >

            <motion.div
              initial={{ scale: 2, opacity: 0, y: 500 }}
              animate={{ scale: 0.9, opacity: 1, y: 10 }}
              exit={{ scale: 2, opacity: 0, y: 500 }}
              transition={{
                type: "spring",
                damping: 20,
                stiffness: 400,
                duration: 0.3,
              }}
              className="bg-white dark:bg-gray-800 rounded-xl
              shadow-xl w-full max-w-md p-6">

              <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold text-gray-300">
                  Get In Touch
                </h1>
                <button onClick={closeContactForm}>
                  <FiX className="w-5 h-5 text-gray-300 font-extrabold" />
                </button>
              </div>
              {/** inputs for contact form */}
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium 
                  text-gray-300 mb-1">
                    Name
                  </label>
                  <input type="text" id="name" placeholder="Your Name"
                    className="w-full px-4 py-2 border border-gray-600 
                  rounded-lg focus:ring-2 focus:ring-violet-500 
                  focus:ring-violet-500 bg-gray-700
                  hover:shadow-lg hover:shadow-violet-600/50"></input>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium 
                  text-gray-300 mb-1">
                    Email
                  </label>
                  <input type="email" id="email" placeholder="Your Email"
                    className="w-full px-4 py-2 border border-gray-600 
                  rounded-lg focus:ring-2 focus:ring-violet-500 
                  focus:ring-violet-500 bg-gray-700
                  hover:shadow-lg hover:shadow-violet-600/50"></input>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium 
                  text-gray-300 mb-1">
                    Message
                  </label>
                  <textarea rows="4" id="message" placeholder="How can I help you?"
                    className="w-full px-4 py-2 border border-gray-600 
                  rounded-lg focus:ring-2 focus:ring-violet-500 
                  focus:ring-violet-500 bg-gray-700
                  hover:shadow-lg hover:shadow-violet-600/50"
                  ></textarea>
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full px-4 py-2
                bg-gradient-to-r from-violet-600 to-violet-400
                hover:from-violet-700 hover:to-purlpe-700
                transition-all duration-30 rounded-lg shoadow-md
                hover:shadow-lg hover:shadow-violet-600/50">
                  Send Message
                </motion.button>
              </form>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

    </header>
  )
}

export default Header
