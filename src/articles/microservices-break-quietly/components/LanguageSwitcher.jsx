import { useState } from "react"

export default function LanguageSwitcher({ onChange }) {

  const [active, setActive] = useState("pt")

  const langs = [ "pt", "en", "ar"]

  const flags = {
    pt: "PT",
    en: "EN",
    ar: "AR"
  }

  function select(lang) {
    setActive(lang)
    onChange(lang)
  }

  const index = langs.indexOf(active)

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "30px",
        background: "#111",
        border: "1px solid #333",
        borderRadius: "8px",
        display: "flex",
        padding: "4px",
        position: "fixed"
      }}
    >

      {/* slider */}
      <div
        style={{
          position: "absolute",
          height: "30px",
          width: "36px",
          background: "#2274c6",
          borderRadius: "6px",
          transform: `translateX(${index * 40}px)`,
          transition: "transform 0.25s"
        }}
      />

      {langs.map((lang) => (

        <div
          key={lang}
          onClick={() => select(lang)}
          style={{
            width: "36px",
            height: "30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            zIndex: 2,
            fontSize: "18px"
          }}
        >
          {flags[lang]}
        </div>

      ))}

    </div>
  )

}