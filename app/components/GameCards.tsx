"use client"

import type { displayedDataProps } from "../types";
import { useState } from "react";
import type { JSX } from "react/jsx-runtime";
import GameHeaderImg from "./GameHeaderImg";
import { Suspense } from "react";
import MoreInfo from "./MoreInfo";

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
                        <GameHeaderImg url = {headerUrl} />
                        <div className = 'game-mainInfo'>
                          <h2>{value.name}</h2>
                          <p>Developer: {value.developer}</p>
                        </div>
                        <MoreInfo index = {index} data = {value} key = {index}/>
                      </div>
                  </li>
                )
              } 
           ) 
  )
}