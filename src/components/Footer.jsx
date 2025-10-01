import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {

    const companyLinks = [
        { name: 'About Us', href: '/about' },
        { name: 'Our Mission', href: '/mission' },
        { name: 'Team', href: '/team' },
        { name: 'Careers', href: '/careers' }
    ];

    const serviceLinks = [
        { name: 'Wellness Retreats', href: '/wellness' },
        { name: 'Corporate Retreats', href: '/corporate' },
        { name: 'Community Tours', href: '/community' },
        { name: 'MICE Tours', href: '/mice' }
    ];

    const supportLinks = [
        { name: 'FAQ', href: '/faq' },
        { name: 'Contact', href: '/contact' },
        { name: 'Travel Insurance', href: '/insurance' },
        { name: 'Booking Terms', href: '/terms' }
    ];

    const legalLinks = [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms-service' },
        { name: 'Cancellation Policy', href: '/cancellation' },
        { name: 'Refund Policy', href: '/refund' }
    ];

    return (
        <footer className="bg-gray-50">
            <div className='p-[2px] w-full bg-gradient-to-r from-[#00C5C5] via-[#009F26] to-[#FFF9A1]'></div>
            <div className="container w-[80%] ml-30 px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">

                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <img src="/footer_logo.png" alt="" height={120} width={120} />
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Creating transformative experiences through immersive wellness retreats, inspiring corporate offsites, & meaningful cultural journeys across India, Oman, and Seychelles.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-800 mb-4 text-lg">Company</h4>
                        <ul className="space-y-2">
                            {companyLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-gray-600 text-sm hover:text-teal-600 transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>


                    <div>
                        <h4 className="font-semibold text-gray-800 mb-4 text-lg">Services</h4>
                        <ul className="space-y-2">
                            {serviceLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-gray-600 text-sm hover:text-teal-600 transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>


                    <div>
                        <h4 className="font-semibold text-gray-800 mb-4 text-lg">Support</h4>
                        <ul className="space-y-2">
                            {supportLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-gray-600 text-sm hover:text-teal-600 transition-colors"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-gray-800 mb-4 text-lg">Stay Connected</h4>
                        <div className="space-y-3">
                            <a
                                href="mailto:hello@retreatsbytraveon.com"
                                className="flex items-center gap-2 text-gray-600 text-sm hover:text-teal-600 transition-colors"
                            >
                                <Mail className="w-4 h-4 text-teal-600" />
                                hello@retreatsbytraveon.com
                            </a>

                            <a
                                href="tel:+919876543210"
                                className="flex items-center gap-2 text-gray-600 text-sm hover:text-teal-600 transition-colors"
                            >
                                <Phone className="w-4 h-4 text-teal-600" />
                                +91 98765 43210
                            </a>

                            <div className="flex items-center gap-2 text-gray-600 text-sm">
                                <MapPin className="w-4 h-4 text-teal-600" />
                                Mumbai, India
                            </div>

                            <div className="flex gap-3 pt-2">
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-full bg-teal-600 hover:bg-teal-700 flex items-center justify-center transition-colors"
                                    aria-label="Facebook"
                                >
                                    <Facebook className="w-4 h-4 text-white" />
                                </a>
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-full bg-teal-600 hover:bg-teal-700 flex items-center justify-center transition-colors"
                                    aria-label="Instagram"
                                >
                                    <Instagram className="w-4 h-4 text-white" />
                                </a>
                                <a
                                    href="https://linkedin.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-full bg-teal-600 hover:bg-teal-700 flex items-center justify-center transition-colors"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin className="w-4 h-4 text-white" />
                                </a>
                                <a
                                    href="https://twitter.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-9 h-9 rounded-full bg-teal-600 hover:bg-teal-700 flex items-center justify-center transition-colors"
                                    aria-label="Twitter"
                                >
                                    <Twitter className="w-4 h-4 text-white" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-300 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-600 text-sm">
                        © 2025 Retreats by Traveon. All rights reserved.
                    </p>

                    <div className="flex flex-wrap gap-4 md:gap-6 justify-center">
                        {legalLinks.map((link) => (
                            <ul key={link.name}>
                                <li
                                    href={link.href}
                                    className="text-gray-600 text-sm hover:text-teal-600 transition-colors"
                                >
                                    {link.name}
                                </li>

                            </ul>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

