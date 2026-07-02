import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-700 py-10 border-t border-gray-300 transition-all duration-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* College Information */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold tracking-wide text-gray-900">
              Erode Arts & Science College
            </h2>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <span className="text-gray-400">
                  <i className="fas fa-building"></i>
                </span>
                <p>205, Chennimalai Road, Rangampalayam</p>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-gray-400">
                  <i className="fas fa-map-marker-alt"></i>
                </span>
                <p>Erode, Tamil Nadu 638009 · 80 km</p>
              </li>
            </ul>
          </div>

          {/* Contact & Company Links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
              <ul className="mt-3 space-y-2 text-sm text-gray-500">
                <li className="flex items-center gap-2">
                  <span className="text-gray-400">
                    <i className="fas fa-envelope"></i>
                  </span>
                  <a
                    href="mailto:bookeasc.2k25@gmail.com"
                    className="hover:text-blue-500"
                  >
                    bookeasc.2k25@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Quick Links</h2>
            <ul className="mt-3 space-y-2 text-sm text-gray-500">
              <li>
                <Link to="/services" className="hover:text-blue-500">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/sitemap" className="hover:text-blue-500">
                  Sitemap
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-blue-500">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-6 border-t border-gray-300 text-center text-xs text-gray-500">
          &copy; 2025 7's Star IT. All rights reserved. |
          <Link to="/terms" className="hover:underline">
            {" "}
            Terms of Service{" "}
          </Link>{" "}
          |
          <Link to="/privacy" className="hover:underline">
            {" "}
            Privacy Policy{" "}
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
