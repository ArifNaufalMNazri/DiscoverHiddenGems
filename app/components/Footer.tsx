import type { JSX } from "react/jsx-runtime";
import Image from "next/image";
import Link from "next/link";

export default function Footer(): JSX.Element {
  return (
    <footer>
      <section id = 'left-section'>

        <div id = 'logo-title'>
          <Image 
            width = {30}
            height = {30}
            src = {'/Logo.webp'}
            alt = 'Ruby Logo'
            id = 'footer-img'
          />
          <h3>DiscoverHiddenGems</h3>
        </div>

        <p>DiscoverHiddenGems 2026.</p>
        <p>Designed by Arif Naufal, 2026</p>
      </section>

      <section id = 'right-section'>
        <div id = 'top-links'>
         <p><Link href = '/' className = 'links' title = 'Go to Home page'>Home</Link></p>
         <p><Link href = '/' className = 'links' title = 'Go to About page'>About</Link></p>
        </div>
      { /* <p>My whatsapp: 0182357494</p>
        <p>My Gmail: arifnaufalmnazri@gmail.com</p>*/}
      </section>
      
    </footer>
  )
}