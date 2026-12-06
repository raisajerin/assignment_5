
import Logo from "../assets/logo-text.png";

const Footer = () => {
    return (
        <footer className="bg-base-200 mt-16">
            <div className="container mx-auto px-4 py-12">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

                    <div>
                        <img src={Logo} alt="Dev Stack" className="w-36" />
                        <p className="text-sm text-gray-500 mt-4 max-w-xs">
                            Explore technologies and build your ideal development stack for your next project.
                        </p>

                        <div className="flex gap-4 mt-5 text-sm">
                            <a href="#" className="hover:text-primary">Facebook</a>
                            <a href="#" className="hover:text-primary">Instagram</a>
                            <a href="#" className="hover:text-primary">GitHub</a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">Product</h3>
                        <ul className="flex flex-col gap-3 text-sm text-gray-500">
                            <li className="cursor-pointer hover:text-primary transition-colors">Technologies</li>
                            <li className="cursor-pointer hover:text-primary transition-colors">Projects</li>
                            <li className="cursor-pointer hover:text-primary transition-colors">Features</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">Company</h3>
                        <ul className="flex flex-col gap-3 text-sm text-gray-500">
                            <li className="cursor-pointer hover:text-primary transition-colors">About Us</li>
                            <li className="cursor-pointer hover:text-primary transition-colors">Contact</li>
                            <li className="cursor-pointer hover:text-primary transition-colors">Our Team</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">Legal</h3>
                        <ul className="flex flex-col gap-3 text-sm text-gray-500">
                            <li className="cursor-pointer hover:text-primary transition-colors">Privacy Policy</li>
                            <li className="cursor-pointer hover:text-primary transition-colors">Terms of Service</li>
                        </ul>
                    </div>

                </div>

                <div className="border-t border-base-300 mt-10 pt-6 text-center text-sm text-gray-500">
                    © 2026 Dev Stack. All rights reserved.
                </div>

            </div>
        </footer>
    );
};

export default Footer;
