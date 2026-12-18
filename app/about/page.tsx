import { JSX } from "react/jsx-runtime";
import Image from "next/image";
import { Suspense } from "react";

export default function Home(): JSX.Element {
  return (
    <article id = 'about-page'>
      <div className = 'about-sections' id = 'section-1'>
        <Suspense fallback = {<div className = 'imag-skeleton'></div>}>
          <Image 
          width = {200}
          height = {200}
          src = '/Logo.webp'
          alt = 'Ruby logo'
        />
      </Suspense>
      <h1>Why?</h1>
      <p className = 'about-desc'>
        At first, it was difficult coming up with ideas or discovering what problems to solve.
        I had a hard time looking at my environment for what needed to be improved. Then, one
        day, while watching Youtube on T.V, I asked: Wouldn't it be good to see something different
        than what the algorithm gives? 
      </p>
    </div>
    <div className = 'about-sections' id = 'section-2'>
      <Suspense fallback = {<div className = 'imag-skeleton'></div>}>
        <Image 
          width = {300}
          height = {155}
          src = '/CodeSnippet.jpg'
          alt = 'Code Snippet'
          id = 'CodeSnippet-img'
        />
      </Suspense>
      <h3>How?</h3>
      <p className = 'about-desc'>
        This led to the creation of DiscoverHiddenGems, my first website, where I find less popular 
        games( and hopefully in the future other forms of media) and show them to users. It supports 
        smaller, passionate creators and also gives users a break from the carefully tailored feed that other modern
        algorithms provide.
      </p>
    </div>
    
    <div className = 'about-sections' id = 'section-3'>
        <Suspense fallback = {<div className = 'imag-skeleton'></div>}>
          <Image
            width = {150}
            height = {150}
            src = '/Me.jpeg'
            alt = 'Me'
            id = 'Me-img'
          /> 
        </Suspense>
        <h3>What('s up)?</h3>
        <p className = 'about-desc'>
          I'm Arif. I'm 17 and fresh out of highschool, and I'm looking to make a difference I'm 
          genuinely proud of. This is one of the first real problems(if you could call it that) I've 
          ever tried to tackle, and I'm looking forward to adding new features to this website in the future.
          By using this website, you're already supporting me in my journey, so thanks a lot!
        </p>
     </div>
    </article>
  )
}