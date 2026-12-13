import GetGameData from "./gamesData"
import { Suspense } from "react"

export default async function Home() {

  return (
    <>
      <h1>Data from API goes here</h1>
      <Suspense fallback = {<div>Loading time</div>}>
        <GetGameData />
      </Suspense> 
    </>
  )
}
