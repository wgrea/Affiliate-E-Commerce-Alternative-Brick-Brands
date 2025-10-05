// src/components/Header.tsx
'use client';
import Link from 'next/link';
import Image from "next/image";

const Header = () => {
  return (
    <header className="w-full px-6 py-4 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-2">
        <Link href="/">
          <Image 
            src="/alternativebrickbrandlogo.jpeg" 
            alt="Alternative Brick Brand ogo" 
            width={72}
            height={64}
            className="h-16 w-18"
          />
        </Link>
        <span className="text-xl font-bold">Alternative Brick Brand</span>
      </div>
      
      <nav className="flex gap-6 text-sm font-medium">
        <Link href="/" className="hover:text-purple-600 transition">Home</Link>
        <Link href="/shop" className="hover:text-purple-600 transition">Shop</Link>
        <Link href="/about" className="hover:text-purple-600 transition">About</Link>
        <Link href="/saved" className="hover:text-purple-600 transition">Saved Items</Link>
        <a href="mailto:wgreaney0405@gmail.com" className="hover:text-purple-600 transition">Contact</a>
      </nav>
    </header>
  );
};

export default Header;