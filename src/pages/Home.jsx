import { Link } from "react-router-dom"

export default function Home(){

  return (

    <div style={{padding:"80px"}}>

      <h1>Engineering Blog</h1>

      <p>
        Articles about software engineering.
      </p>

      <div style={{marginTop:"40px"}}>

        <Link to="/microservices-break-quietly">
          Microservices Break Quietly
        </Link>

      </div>

    </div>

  )

}