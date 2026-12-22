import GameData from "./components/gamesData"
import { Suspense } from "react"
import  Form  from 'next/form'
import type { URLProps } from "./types"
import GenreBtns from "./components/GenreBtns"
import Image from "next/image"
import LoadingPage from "./components/LoadingPage"

const genres: string[] = ['Action', 
                          'Adventure', 
                          'Casual', 
                          'Indie', 
                          'Massively Multiplayer', 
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
        Click one of the button to get a list of less popular games of a particular genre. They may just be a hidden gem!
      </p>
      </div>
      <GenreBtns genres={genres} />
      <div id = 'game-section'>
        <LoadingPage>
          <GameData searchParams={searchParams}/>
        </LoadingPage>
      </div>
    </>
  )
}

//Need to update main branch after merge, so dummy branch to make the pull request
