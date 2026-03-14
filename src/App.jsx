import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"

import MicroservicesBreakQuietly from
"./articles/microservices-break-quietly/page"

export default function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/microservices-break-quietly"
          element={<MicroservicesBreakQuietly />}
        />

      </Routes>

    </BrowserRouter>

  )

}