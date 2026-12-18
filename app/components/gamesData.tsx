
import { gameDataProps, URLProps } from "../types"
import { displayedDataProps } from "../types"
import type { JSX } from "react/jsx-runtime"

async function getGameData(genre: string | undefined): Promise<gameDataProps[]> {
  let dataValues: gameDataProps[] = []
  if (genre != undefined && genre != 'All') {
    const res = await fetch(`https://steamspy.com/api.php?request=genre&genre=${genre}`)
    const data = await res.json()
    dataValues = Object.values(data)
  } else {
    const res = await fetch(`https://steamspy.com/api.php?request=all&page=1`)
    const data = await res.json()
    dataValues = Object.values(data)
  }
  return dataValues
}

function filterGameData(gameData: gameDataProps[]): displayedDataProps[] {
  return gameData.filter(game => 
    game.score_rank > 75 && 
    (
     game.owners === "0 .. 20,000" || 
     game.owners === "20,000 .. 50,000" || 
     game.owners === "50,000 .. 100,000"
    )
  )
}

export default async function GameData({searchParams} : URLProps): Promise<JSX.Element>{
  const params = await searchParams
  const genres = params.genre

  const gameData = await getGameData(genres)
  const filteredData = filterGameData(gameData)

  return (
    <>
      <h2>Genre: {genres === undefined ? 'All' : genres}  | Games: {filteredData.length}</h2>
      <ul className = 'games-list'>
        {filteredData.map( (value, index) => 
           {
            return <li key = {index}>
              <div className = 'game-card'>
                <h3>Name: {value.name}</h3>
                <div className= 'game-extra-info'>
                  <p>User rating: {value.score_rank} </p>
                  <p>Owners: {value.owners}</p>
                  <p>Publisher: {value.publisher}</p>
                </div>
              </div>
              </li>
           } 
          )
        }
      </ul>
    </>
  )
}