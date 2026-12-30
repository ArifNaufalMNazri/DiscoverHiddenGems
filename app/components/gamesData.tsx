// Dependencies
import FailedFetch from "./FailedFetch"
import { gameDataProps, URLProps } from "../types"
import { displayedDataProps } from "../types"
import GameCards from "./GameCards"
import type { JSX } from "react/jsx-runtime"
import { cacheLife } from "next/cache"
import randomizeData from "./randomizeData"

//Fetch data from  SteamSPY API and return array of objects
async function getGameData(genre: string | undefined): Promise<gameDataProps[] | null> {
  "use cache"
  cacheLife({
    stale: 300, 
    revalidate: 600, 
    expire: 3600
  }) 

  let dataValues: gameDataProps[] = []

  if (genre != undefined && genre != 'all') {//Returns games of specific genre
    try{
      const res: Response = await fetch(`https://steamspy.com/api.php?request=genre&genre=${genre}`)
      const data = await res.json()
      dataValues = Object.values(data)
    }catch(err){
       console.log(err)
       return null//Return null to trigger error page
    }
  } else {//Displays all games 
    try{ 
      const res = await fetch(`https://steamspy.com/api.php?request=all&page=1`)
      const data = await res.json()
      dataValues = Object.values(data)
    }catch(err){
      console.log(err)
      return null
    }
  }
  return dataValues
}

function filterGameData(gameData: gameDataProps[] | null): displayedDataProps[] {
  // Filter criteria: 
  //1. User score > 75
  //2. <= 100,000 downloads
  const data = gameData ? gameData.filter(game => 
    game.score_rank > 75 && 
    (
     game.owners === "0 .. 20,000" || 
     game.owners === "20,000 .. 50,000" || 
     game.owners === "50,000 .. 100,000"
    )
  ) :
  []
  return data
}

export default async function GameData({searchParams} : URLProps): Promise<JSX.Element>{
  const params = await searchParams
  const genres = params.genre//Get genre query string from searchParams
  
  //Get filtered game data based on genre
  const gameData = await getGameData(genres)
  const filteredData = gameData ? filterGameData(gameData) : []
  const randomizedData = await randomizeData(filteredData)
  const dataPresent: boolean =  gameData  && randomizedData.length > 0 ? true : false

  return dataPresent ? (
    <>
      <h2>
        Genre: {genres === undefined ? 'All' : genres.toUpperCase()}  | 
        Games: {randomizedData.length}
      </h2>
      <ul className = 'games-list'>
        <GameCards data = {randomizedData}/>
      </ul>
    </>
  ) : 
  <FailedFetch dataArray = {filteredData}/>//Error page
}