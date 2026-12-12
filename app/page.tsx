import getGameData from "./gamesData"

export default async function Home() {
  await getGameData()
  return (
    <>
      <h1>Data from API goes here</h1>
      <p></p>
    </>
  )
}
