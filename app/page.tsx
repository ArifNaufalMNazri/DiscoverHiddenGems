import GameData from "./components/gamesData"
import { Suspense } from "react"

export default async function Home() {

  return (
    <>
      <h1>Data from API goes here</h1>
      <div id = 'game-section'>
        <Suspense fallback = {<div>Loading time</div>}>
          <GameData />
        </Suspense> 
      </div>
    </>
  )
}
