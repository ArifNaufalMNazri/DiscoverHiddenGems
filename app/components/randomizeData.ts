
import type { displayedDataProps} from "../types"
import { io } from "next/cache"

async function getRandomNumber(): Promise<number>{
  await io()
  return Math.random()
}

export default async function randomizeData(data: displayedDataProps[]): Promise<displayedDataProps[]>{
  let copyData: displayedDataProps[] = data
  let random: displayedDataProps[] = []
  
  while (copyData.length > 0){
    let randomNumber = await getRandomNumber()
    let randomIndex: number = Math.floor(randomNumber* copyData.length)
    random.push(copyData[randomIndex])
    copyData.splice(randomIndex, 1)
  }

  await io()
  return random
}