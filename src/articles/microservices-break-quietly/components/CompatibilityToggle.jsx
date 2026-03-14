import { useState } from "react"

export default function CompatibilityToggle() {

  const [result, setResult] = useState(null)

  function check(type) {

    const map = {
      add: "✔ Safe change — optional fields are backward compatible.",
      rename: "❌ Breaking change — consumers expecting the old field will fail.",
      type: "❌ Breaking change — type mismatch may crash consumers."
    }

    setResult(map[type])
  }

  return (

    <div style={{marginTop:"20px"}}>

      <div style={{display:"flex", gap:"10px", flexWrap:"wrap"}}>

        <button onClick={() => check("add")}>Add Field</button>

        <button onClick={() => check("rename")}>Rename Field</button>

        <button onClick={() => check("type")}>Change Type</button>

      </div>

      {result && (

        <div
          style={{
            marginTop:"15px",
            padding:"15px",
            border:"1px solid #333",
            borderRadius:"6px",
            background:"#111"
          }}
        >
          {result}
        </div>

      )}

    </div>

  )

}