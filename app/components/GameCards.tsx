import type { displayedDataProps } from "../types";
import type { JSX } from "react/jsx-runtime";
import HeaderImg from "./HeaderImg";
import { Suspense } from "react";

export default function GameCards({ data }: 
  { data: displayedDataProps[]}
  ): JSX.Element[]{
  
  return (
    data.map( (value, index) => 
              {
                const headerUrl = `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${value.appid}/header.jpg`
                return (
                  <li key = {index}>
                      <div className = 'game-card'>
                        <HeaderImg url = {headerUrl} />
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