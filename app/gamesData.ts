export default async function getGameData(){
  const testId: number = 588650

  const res = await fetch(`https://store.steampowered.com/api/appdetails?appids=${testId}&l=english`)
  const data = await res.json()
  
  const entry = data[String(testId)]

  console.log(entry.data.name)
}