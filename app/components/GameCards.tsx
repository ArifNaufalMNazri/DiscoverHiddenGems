import type { displayedDataProps } from "../types";
import type { JSX } from "react/jsx-runtime";

export default function GameCards({ data }: 
  { data: displayedDataProps[]}
  ): JSX.Element[]{
  
  return (
    data.map( (value, index) => 
              {
                return (
                  <li key = {index}>
                      <div className = 'game-card'>
                        <h3>Name: {value.name}</h3>
                        <div className= 'game-extra-info'>
                          <p>User rating: {value.score_rank} </p>
                          <p>Owners: {value.owners}</p>
                          <p>Publisher: {value.publisher}</p>
                        </div>
                      </div>
                  </li>
                )
              } 
           ) 
  )
}