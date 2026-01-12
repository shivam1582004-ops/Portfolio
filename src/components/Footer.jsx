import { FiGithub, FiInstagram, FiLinkedin, FiTwitter } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16 mt-40">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center">

            {/**logo and discription */}
            <h2 className="text-3xl font-bold bg-gradient-to-r
            from-purple-400 to-purple-200 bg-clip-text
            text-transparent">
                Shivam
            </h2>

            {/**scroll link */}
            <div>
                <h3 className="text-xl font-semibold mb-4
                text-purple-200">
                    Connect
                </h3>

                <div className="flex space-x-4">
                    <a className="text-gray-700 hover:text-violet-400
                    transition-colors"
                    href="https://github.com/shivam1582004-ops">
                        <FiGithub className="w-5 h-5"/>
                    </a>
                    <a className="text-gray-700 hover:text-violet-400
                    transition-colors"
                     href="https://www.linkedin.com/in/shivam-yadav-b015ab2a0/">
                        <FiLinkedin className="w-5 h-5"/>
                    </a>
                    <a className="text-gray-700 hover:text-violet-400
                    transition-colors"
                     href="https://instagram.com/shivam1582004">
                        <FiInstagram className="w-5 h-5"/>
                    </a>
                    <a className="text-gray-700 hover:text-violet-400
                    transition-colors"
                     href="https://x.com/ShivamY31908360">
                        <FiTwitter className="w-5 h-5"/>
                    </a>
                </div>
            </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 flex
        flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
                © 2025 Portfolio. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
                <a className="text-gray-500 hover:text-white text-sm
                trasition-colors"
                href="#">
                    Privacy Policy
                </a>
                <a className="text-gray-500 hover:text-white text-sm
                trasition-colors"
                href="#">
                   Terms of Service
                </a>
                <a className="text-gray-500 hover:text-white text-sm
                trasition-colors"
                href="#">
                   Cookie Policy
                </a>
            </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
