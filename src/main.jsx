import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import StarRating from './StarRating'
import './index.css'
// import "./output.css"
import App from './App.jsx' 

// function Test(){
//   const [movieRating,  setMovieRating] = useState(0)

//   return (
//     <div>
//       <StarRating color='blue' maxRating={10} onSetRating={setMovieRating} />
//       <p>This movie was rated {movieRating}</p>
//     </div>
//   )
// }

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <StarRating maxRating={10} color="#fb2365" />
    <Test /> */}
    {/* <StarRating maxRating={10} color="#fcc419" size={60} /> */}
  </StrictMode>,
)
