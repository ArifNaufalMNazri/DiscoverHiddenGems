// Dependencies
import GameData from "./components/gamesData"
import type { URLProps } from "./types"
import GenreBtns from "./components/GenreBtns"
import Image from "next/image"
import LoadingPage from "./components/LoadingPage"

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

      <GenreBtns />

      <div id = 'game-section'>
        <LoadingPage>
          <GameData searchParams={searchParams}/>
        </LoadingPage>
      </div>

    </>
  )
}

