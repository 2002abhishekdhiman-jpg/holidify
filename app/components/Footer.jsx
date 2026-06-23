import { Link } from "lucide-react";
import { FaSquareInstagram, FaWhatsapp } from "react-icons/fa6";
import { IoMailSharp } from "react-icons/io5";
import { MdLocalPhone } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="bg-[#f5f5f5]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo */}
          <div>
            <img
              src="https://www.holidify.com/res/images/icons/holidify-logo.svg"
              alt="Holidify"
              className="w-36"
            />
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Explore Holidify
            </h3>

            <ul className="space-y-4 text-xl text-gray-800">
              <li>
                <a href="/package">Packages</a>
              </li>
              <li>
                <a href="/tourdata">Hotels</a>
              </li>
              <li>
                <a href="#">Destinations</a>
              </li>
              <li>
                <a href="/package">Collections</a>
              </li>
              <li>
                <a href="#">About Us</a>
              </li>
            </ul>
          </div>

          {/* Currency */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Currency
            </h3>

            <select className="w-full border border-gray-300 rounded-md px-4 py-3 text-lg bg-white">
              <option>Currency</option>
              <option>INR</option>
              <option>USD</option>
              <option>EUR</option>
            </select>

            <h3 className="text-2xl font-semibold text-gray-900 mt-8 mb-6">
              For Travel Agents
            </h3>

            <a
              href="#"
              className="text-xl text-gray-800"
            >
              Partner with us
            </a>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Contact us
            </h3>

            <div className="space-y-4 text-xl text-gray-800">
              <div className="flex items-center gap-3">
                <MdLocalPhone size={22} />
                <span>022-48934191</span>
              </div>

              <div className="flex items-center gap-3">
                <FaWhatsapp
                  size={22}
                  className="text-green-500"
                />
                <a href="https://wa.link/ut8y0e">+91 9528538499</a>
              </div>

              <div className="flex items-center gap-3">
                <IoMailSharp size={22} />
                <span>hello@holidify.com</span>
              </div>

              <div className="pt-2 text-gray-600">
                <p>Mon-Fri: 10AM - 7PM (IST)</p>
                <p>Saturday: 10AM - 2PM (IST)</p>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <span className="font-semibold text-gray-900">
                  Follow us on
                </span>
              <a href="https://www.instagram.com/holidify?igsh=NWJoY2ZpODB0bjYw">
                <FaSquareInstagram size={40}className="text-pink-500"/>
              </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-300" />

      {/* Bottom Footer */}
      <div className="py-6 text-center text-gray-500">
        <p className="text-lg">
          © Holidify Travels Pvt Ltd.- All Right Reserved
          <span className="ml-4 text-blue-600 cursor-pointer">
            Terms
          </span>
          <span className="ml-3 text-blue-600 cursor-pointer">
            Privacy
          </span>
        </p>
      </div>
    </footer>
  );
}