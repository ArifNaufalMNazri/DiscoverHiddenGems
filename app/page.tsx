import GameData from "./components/gamesData"
import { Suspense } from "react"
import  Form  from 'next/form'
import type { URLProps } from "./types"
import GenreBtns from "./components/GenreBtns"
import Image from "next/image"

const genres: string[] = ['Action', 
                          'Adventure', 
                          'Casual', 
                          'Indie', 
                          'Massively+Multiplayer', 
                          'RPG', 
                          'Simulation', 
                          'Sports', 
                          'Strategy', 
                          'All'
                         ]

export default async function Home({searchParams}: URLProps) {

  return (
    <>
      <div id = 'Main-title'>
        <h1>DiscoverHiddenGems</h1>
        <Image 
           width = {70}
           height = {70}
           src = '/Logo.webp'
           alt = 'Main Ruby Logo'
           id = 'Main-Logo'
        />
      </div>
      <div id = 'desc-container'>
      <p>
        Discover games that don't appear on your recommended list. Who knows? They may just be a hidden gem!
      </p>
      </div>
      <GenreBtns genres={genres} />
      <div id = 'game-section'>
        <Suspense fallback = {
          <Image
            width = {400}
            height = {400}
            src = '/loading.gif'
            alt = 'loading gif'
          />
        }>
          <GameData searchParams={searchParams}/>
        </Suspense> 
      </div>
    </>
  )
}
