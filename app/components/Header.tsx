"use client"

import type { JSX } from "react/jsx-runtime";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function Header(): JSX.Element {
  const path: string = usePathname()

  return (
    <header>
      <div id = 'Logo'>
        <Image 
        width = {60}
        height = {60}
        src = {'/Logo.webp'}
        alt = 'Ruby Logo'
        id = 'header-img'
        />
        <h2><Link className = 'links' href = '/'>DiscoverHiddenGems</Link></h2>
      </div>
      <nav id = 'nav-bar'>
          <h3 className = 'link-item'>
            <Link 
               className = {clsx('links', path === '/' ? 'active': '')}
               href = '/'
            >Home</Link>
          </h3>
          <h3 className = 'link-item'>
            <Link 
               className = {clsx('links', path === '/about' ? 'active': '')}
               href = '/about'
               >About</Link>
          </h3>
      </nav>
    </header>
  )
}