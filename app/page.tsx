import GameData from "./components/gamesData"
import { Suspense } from "react"
import  Form  from 'next/form'
import type { URLProps } from "./types"
import GenreBtns from "./components/GenreBtns"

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
      <h1>Data from API goes here</h1>
      <GenreBtns genres={genres} />
      <div id = 'game-section'>
        <Suspense fallback = {<div>Loading time</div>}>
          <GameData searchParams={searchParams}/>
        </Suspense> 
      </div>
    </>
  )
}
