"use client"

//Dependencies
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
        width = {50}
        height = {50}
        src = {'/Logo.webp'}
        alt = 'Ruby Logo'
        id = 'header-img'
        />
        <h3>
          <Link className = 'links' href = '/'>DiscoverHiddenGems</Link>
        </h3>
      </div>

      <nav id = 'nav-bar'>
          <p className = 'link-item'>
            <Link 
               className = {clsx('links', path === '/' ? 'active': '')}
               href = '/'
            >Home</Link>
          </p>
          <p className = 'link-item'>
            <Link 
               className = {clsx('links', path === '/about' ? 'active': '')}
               href = '/about'
            >About</Link>
          </p>
      </nav>
      
    </header>
  )
}