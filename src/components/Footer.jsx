import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer div className="bg-gray-100 text-black py-6 mt-30">
            <div className="container mx-auto text-left grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 px-8">
                <div>
                    <h2 className="text-2xl font-bold mb-4">
                        <Link to="/">Panto</Link>
                    </h2>
                    <p className="md:mr-12">
                        The advantage of hiring a workspace with us is that
                        gives you comfortable service and all-around facilities
                    </p>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">Services</h2>
                    <ul className="space-y-2">
                        <li>
                            <Link to="/shop" className="hover:text-amber-500">
                                Email Marketing
                            </Link>
                        </li>
                        <li>
                            <Link to="/shop" className="hover:text-amber-500">
                                Campaigns
                            </Link>
                        </li>
                        <li>
                            <Link to="/shop" className="hover:text-amber-500">
                                Branding
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">Furniture</h2>
                    <ul className="space-y-2">
                        <li>
                            <Link to="/shop" className="hover:text-amber-500">
                                Beds
                            </Link>
                        </li>
                        <li>
                            <Link to="/shop" className="hover:text-amber-500">
                                Chairs
                            </Link>
                        </li>
                        <li>
                            <Link to="/shop" className="hover:text-amber-500">
                                All
                            </Link>
                        </li>
                    </ul>
                </div>

                <div>
                    <h2 className="text-xl font-semibold mb-4">Follow Us</h2>
                    <ul className="space-y-2">
                        <li>
                            <Link
                                to="/"
                                className="hover:text-amber-500 flex items-center gap-2"
                            >
                                <FaFacebookF />
                                <span>Facebook</span>
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/"
                                className="hover:text-amber-500 flex items-center gap-2"
                            >
                                <FaTwitter />
                                <span>Twitter</span>
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/"
                                className="hover:text-amber-500 flex items-center gap-2"
                            >
                                <FaInstagram />
                                <span>Instagram</span>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
