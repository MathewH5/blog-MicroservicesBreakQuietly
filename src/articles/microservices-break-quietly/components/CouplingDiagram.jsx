export default function CouplingDiagram() {

  const serviceStyle = {
    padding:"12px 16px",
    border:"1px solid #444",
    borderRadius:"6px",
    background:"#111"
  }

  return (

    <div
      style={{
        marginTop:"25px",
        display:"flex",
        flexDirection:"column",
        alignItems:"center",
        gap:"12px"
      }}
    >

      <div style={{display:"flex", gap:"20px"}}>

        <div style={serviceStyle}>Auth Service</div>

        <div style={serviceStyle}>Billing Service</div>

        <div style={serviceStyle}>Notification Service</div>

      </div>

      <div style={{fontSize:"30px"}}>↓</div>

      <div
        style={{
          ...serviceStyle,
          border:"1px solid red"
        }}
      >
        userName field
      </div>

    </div>

  )

}