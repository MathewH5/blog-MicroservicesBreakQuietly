export default function ArticleMeta({ author, date, avatar }) {

  return (

    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "50px",
        marginBottom: "40px",
        borderBottom: "1px solid #2a2a2a",
        paddingBottom: "16px"
      }}
    >

      <div style={{display:"flex", alignItems:"center", gap:"10px"}}>

        <img
          src={avatar}
          alt={author}
          style={{
            width:"36px",
            height:"36px",
            borderRadius:"50%"
          }}
        />

        <span style={{opacity:0.85}}>
          {author}
        </span>

      </div>

      <span style={{opacity:0.6, fontSize:"0.9rem"}}>
        Atualizado em {date}
      </span>

    </div>

  )

}