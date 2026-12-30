"use client"
import type { JSX } from "react/jsx-runtime"
import { SetStateAction, useState } from "react"
import type { Dispatch } from "react"
import type { displayedDataProps } from "../types"
import clsx from "clsx"
import Link from "next/link"
import Image from "next/image"

export default function MoreInfoBtn({ index, data }: 
  {index: number, data: displayedDataProps}): JSX.Element{
  const [isActive, setActive ]: [
    isActive: boolean, 
    setActive: Dispatch<SetStateAction<boolean>>
  ] = useState(false)


  return (
    <>
      <section className = 'more-info-section'>
        <p>{isActive ? 'Less information' : "More information" }</p>
        <button 
          onClick = {() => {
            setActive(!isActive)
            console.log(`Button ${index} is ${isActive ? 'active': 'not active'}`)
          }}
          className = {clsx(
            'more-info-btn',
            isActive ? 'active' : 'inactive'
          )}
          key = {index}
          title = 'Open more information'
        >{isActive ? '^' : "v"}</button>
      </section>
      {isActive ? 
      <div className = 'more-info-tab'>
        <div className = 'more-info-desc'>
          <p>Estimated owners: {data.owners}</p>
          <p>User score: {data.userscore}</p>
          <p>Initial price: {Number(data.initialprice) === 0 ? 'FREE' : `$${Number(data.initialprice)/100}`}</p>
          <p>Publisher: {data.publisher}</p>
        </div>
        <div className = 'more-info-goto'>
          <p>Click the image to go to its Steam page</p>
          <a
          href = {`https://store.steampowered.com/app/${data.appid}/`}
          target = {"_blank"}>
          <Image 
            src = '/Plane.jpeg'
            width = {80}
            height = {80}
            alt = 'Plane logo'
            className = 'goto-logo'
            title = 'Go to Steam Page'
          />
          </a>
        </div>
      </div>: null}
    </>
  )
}