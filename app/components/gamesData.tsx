
import { gameDataProps } from "../types"
import { displayedDataProps } from "../types"
import type { JSX } from "react/jsx-runtime"

export async function getGameData(): Promise<displayedDataProps[]> {
  let res = await fetch(`https://steamspy.com/api.php?request=all&page=1`)
  const data = await res.json()
  const dataValues: gameDataProps[] = Object.values(data)
  return dataValues.filter(game => 
    game.score_rank > 75 && 
    (
     game.owners === "0 .. 20,000" || 
     game.owners === "20,000 .. 50,000" || 
     game.owners === "50,000 .. 100,000"
    )
  )

}

export default async function GameData(): Promise<JSX.Element>{
  const filteredData = await getGameData()

  return (
    <>
      <h3>Number of games found: {filteredData.length}</h3>
      <ul>
        {filteredData.map( (value, index) => 
           {
            return <li key = {index}>Name: {value.name}, Score_rank: {value.score_rank}, Owners: {value.owners}</li>
           } 
          )
        }
      </ul>
    </>
  )
}