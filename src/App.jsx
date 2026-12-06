import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./Pages/HomePage/HomePage";
import MovieDetails from "./Pages/MovieDetails/MovieDetails";

export default function App(){

  return (
    <BrowserRouter basename="/React-Movies-App">
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/movie/:page/:id" element={<MovieDetails/>} />
      </Routes>
    </BrowserRouter>
  ) 
}
