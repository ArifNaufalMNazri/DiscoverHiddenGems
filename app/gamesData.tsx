
import { gameDataProps } from "./types"
import { displayedDataProps } from "./types"

export default async function GetGameData(){
  let res = await fetch(`https://steamspy.com/api.php?request=genre&genre=Strategy`)
  const data = await res.json()
  const dataValues: gameDataProps[] = Object.values(data)
  const displayedData: displayedDataProps[]= dataValues.map(value => {
    return {
      name: value.name, 
      score_rank: value.score_rank, 
      owners: value.owners
    }
  })
  return (
      <ul>
        {displayedData.map( (value, index) => 
           {
            return <li key = {index}>Name: {value.name}, Score_rank: {value.score_rank}, Owners: {value.owners}</li>
           } 
          )
        }
      </ul>
  )
}