"use client";

import React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";

export default function FloatingContactButtons() {
  const phoneNumber = "0775343282";
  const zaloUrl = `https://zalo.me/${phoneNumber}`;

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-5 z-50">

      {/* Nút Zalo */}
      <Link
        href={zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 bg-[#0068FF] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 ease-in-out"
        aria-label="Liên hệ Zalo"
      >
        <span className="absolute right-full mr-4 px-3 py-1.5 bg-white text-gray-800 text-sm font-medium rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Chat Zalo
        </span>
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M21.544 11.045c0-4.438-4.133-8.045-9.219-8.045S3.106 6.607 3.106 11.045c0 2.213 1.054 4.195 2.709 5.56l-1.045 3.513c-.104.348.244.64.55.474l3.864-2.09c1 .3 2.062.464 3.141.464 5.086 0 9.219-3.607 9.219-8.045Z"
            fill="currentColor"
          />
          <path
            d="M8.281 14.082H7.073v-3.79h2.361c.427 0 .762.115.992.34.237.221.36.52.36.883v.018c0 .358-.12.654-.351.874-.226.216-.547.33-.951.33H8.281v1.345Zm0-2.316v1.173h1.002c.168 0 .298-.041.385-.119.09-.08.136-.2.136-.356v-.018c0-.164-.047-.289-.138-.368-.088-.081-.22-.122-.387-.122H8.281ZM14.152 14.082h-1.127l-1.39-3.79h1.164l.808 2.457.77-2.457h1.121l-1.346 3.79ZM18.064 12.186v1.896h-1.082v-3.79h1.122l1.328 2.37v-2.37h1.08v3.79h-1.12l-1.328-2.355v.459ZM11.139 12.186v1.896h-1.083v-3.79h1.123l1.328 2.37v-2.37h1.079v3.79h-1.121l-1.326-2.355v.459Z"
            fill="#fff"
          />
        </svg>
      </Link>

      {/* Nút Facebook */}
      <Link
        href="https://www.facebook.com/duyphamk3/"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 bg-[#1877F2] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 ease-in-out"
        aria-label="Liên hệ Facebook"
      >
        <span className="absolute right-full mr-4 px-3 py-1.5 bg-white text-gray-800 text-sm font-medium rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
          Facebook
        </span>
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      </Link>

      {/* Nút Hotline */}
      <div className="relative">
        <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-60"></div>
        <Link
          href={`tel:${phoneNumber}`}
          className="relative group flex items-center justify-center w-14 h-14 bg-[#FF3B30] text-white rounded-full shadow-lg hover:shadow-xl hover:scale-110 hover:bg-[#ff5247] transition-all duration-300 ease-in-out"
          aria-label="Gọi Hotline"
        >
          <span className="absolute right-full mr-4 px-3 py-1.5 bg-white text-gray-800 text-sm font-medium rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Gọi {phoneNumber}
          </span>
          <Phone size={26} className="animate-pulse" />
        </Link>
      </div>
    </div>
  );
}
