import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const footerSections = [
    {
      title: 'Browse',
      links: [
        { label: 'Full Index', href: '/listings' },
        { label: 'Subscribe', href: '/subscribe' },
        { label: 'ATM Routes for Sale', href: 'https://atmbrokerage.com/atm-routes-for-sale/?utm_source=vendingexits&utm_medium=referral&utm_campaign=crosssell' },
      ],
    },
    {
      title: 'Sellers',
      links: [
        { label: 'What Is My Route Worth?', href: '/valuation' },
        { label: 'Sell Your Business', href: '/sell' },
        { label: 'Resources', href: '/resources' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
      ],
    },
  ];

  return (
    <footer className="mt-16 border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold text-gray-900 mb-3">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 hover:text-amber-600 transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-gray-200 text-center">
          <p className="text-sm font-semibold text-gray-700 mb-2">
            Built for speed and signal. No fluff.
          </p>
          <p className="text-sm text-gray-600 mb-2">
            <a href="tel:+18888207798" className="hover:text-amber-600 transition">
              (888) 820-7798
            </a>
          </p>
          <p className="text-sm text-gray-500">
            © 2025 Vending Exits. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
