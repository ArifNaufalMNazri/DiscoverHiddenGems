import type { JSX } from 'react'

type genreProps = {
  genres: string[]
}

export default function GenreBtns(props: genreProps): JSX.Element {
  const genreBtnArray = props.genres.map(genre => {
    return <button type = 'submit' name = 'genre' value = {genre} key = {genre}>{genre}</button>
  })

  return (
    <form action = '/' method = 'GET'>
        {genreBtnArray}
    </form>
  )
}