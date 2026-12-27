import React from 'react'

export type ChildrenProps = {
  children: React.ReactNode
}

export type gameDataProps = {
  appid: string
  average_2weeks: number
  average_forever: number
  ccu: number 
  developer: string
  discount: string
  initialprice: string
  median_2weeks: number
  median_forever: number
  name: string
  negative: number
  owners: string
  positive: number
  price: string
  publisher: string
  score_rank: number
  userscore: number
  languages: string
  genre: string
}

export type displayedDataProps = {
  appid: string
  name: string
  userscore: number
  owners: string
  developer: string
  publisher: string
  genre: string
  initialprice: string
}

export type URLProps = {
  searchParams: Promise<{"genre": string | undefined}>
}