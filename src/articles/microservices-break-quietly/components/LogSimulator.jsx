import { useState } from "react"

export default function LogSimulator() {

  const [logs, setLogs] = useState([
    { text: "Consumer requesting user data...", type: "info" },
    { text: "API returned: { userName: 'Mathew' }", type: "success" },
    { text: "Deserializing response...", type: "info" },
    { text: "✔ Success: userName found", type: "success" }
  ])

  const [running, setRunning] = useState(false)

  function sleep(ms){
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  const colors = {
    info: "#58a6ff",
    success: "#3fb950",
    warning: "#d29922",
    error: "#f85149"
  }

  async function deployNewVersion(){

    if(running) return
    setRunning(true)

    const steps = [

      { text: "", type: "info" },
      { text: "Deploying API v2...", type: "warning" },

      { text: "API contract updated", type: "warning" },

      { text: "Consumer requesting user data...", type: "info" },

      { text: "API returned: { user: 'Mathew' }", type: "success" },

      { text: "Deserializing response...", type: "info" },

      { text: "✖ Error: property 'userName' not found", type: "error" },

      { text: "Consumer expected: userName", type: "error" },

      { text: "API returned: user", type: "warning" }

    ]

    for(const step of steps){

      await sleep(450)

      setLogs(prev => [...prev, step])

    }

  }

  return (

    <div
      style={{
        background: "#0f0f0f",
        border: "1px solid #333",
        padding: "25px",
        borderRadius: "10px",
        marginTop: "30px"
      }}
    >

      <h3 style={{marginBottom:"10px"}}>
        Simulador de quebra de contrato
      </h3>

      <p style={{opacity:0.7}}>
        Clique em deploy para simular uma mudança no contrato da API.
      </p>

      <div
        style={{
          background:"#000",
          padding:"20px",
          borderRadius:"6px",
          marginTop:"15px",
          fontFamily:"monospace",
          fontSize:"14px",
          minHeight:"150px",
          lineHeight:"1.6"
        }}
      >

        {logs.map((log,i)=>(
          <div
            key={i}
            style={{
              color: colors[log.type] || "#ccc"
            }}
          >
            {log.text}
          </div>
        ))}

      </div>

    <button
      onClick={deployNewVersion}
      disabled={running}
      style={{
        marginTop: "20px",
        padding: "10px 20px",
        background: running ? "#444" : "#ff4d4d",
        border: "none",
        borderRadius: "6px",
        cursor: running ? "not-allowed" : "pointer",
        color: "white",
        fontWeight: "bold",
        opacity: running ? 0.7 : 1,
        transition: "0.2s"
      }}
    >
      {running ? "Deploy realizado" : "Deploy nova versão"}
    </button>

    </div>
  )
}