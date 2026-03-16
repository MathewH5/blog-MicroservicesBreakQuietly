import Layout from "./layout"
import LogSimulator from "./components/LogSimulator"
import ArticleMeta from "./components/ArticleMeta"
import avatar from "../../assets/avatar.png"
import netflixLogo from "../../assets/logos/netflixLogo.png"
import uberLogo from "../../assets/logos/uberLogo.png"
import { useEffect, useState } from "react"

import LanguageSwitcher from "./components/LanguageSwitcher"

import en from "./content/en"
import pt from "./content/pt"
import ar from "./content/ar"

const content = { pt, en, ar }

export default function MicroservicesBreakQuietly() {
  const [lang, setLang] = useState("pt")
  const [activeFlowStep, setActiveFlowStep] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  const t = content[lang]

  const logos = {
    netflix: netflixLogo,
    uber: uberLogo
  }

  const [activeDependency, setActiveDependency] = useState(null)
  const [activeConsumer, setActiveConsumer] = useState(null)

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth <= 900)
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <Layout>
      {/* <LanguageSwitcher onChange={setLang} /> */}

      <div
        dir={lang === "ar" ? "rtl" : "ltr"}
        style={{
          background: "#0a0a0a",
          minHeight: "100vh"
        }}
      >
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: isMobile ? "70px 20px 20px" : "90px 20px 20px"
          }}
        >
          <h1
            style={{
              fontFamily: "Calendas",
              letterSpacing: "3px",
              fontSize: isMobile ? "2.3rem" : "3.3rem",
              lineHeight: 1.05,
              marginBottom: "10px"
            }}
          >
            <span style={{ color: "#ffffff" }}>{t.title1}</span>{" "}
            <span style={{ color: "#ffffff3d" }}>{t.title2}</span>{" "}
            <span>{t.title3}</span>
          </h1>

          <h2
            style={{
              fontFamily: "Calendas",
              letterSpacing: isMobile ? "1px" : "3px",
              fontWeight: 400,
              fontSize: isMobile ? "0.95rem" : "1.1rem",
              opacity: 0.8,
              lineHeight: 1.5
            }}
          >
            {t.subtitle}
          </h2>

          <ArticleMeta
            author="Matheos Hanna"
            date="15/03/2026"
            avatar={avatar}
          />
        </div>

        <div
          style={{
            maxWidth: "820px",
            margin: "0 auto",
            padding: "0 20px",
            lineHeight: "1.65",
            fontSize: "15px",
            color: "rgba(255,255,255,0.7)"
          }}
        >
          <p dangerouslySetInnerHTML={{ __html: t.intro }} />

          <h2
            style={{
              fontFamily: "Bebas Neue",
              lineHeight: "1.2",
              letterSpacing: "2px",
              fontSize: isMobile ? "30px" : "34px",
              color: "rgba(255,255,255)"
            }}
          >
            {t.problemTitle}
          </h2>

          <p dangerouslySetInnerHTML={{ __html: t.problemText }} />

          <pre
            style={{
              background: "#111111",
              padding: isMobile ? "16px" : "20px",
              borderRadius: "8px",
              border: "1px solid #292929",
              overflowX: "auto"
            }}
          >
            <code>
              {`{\n`}
              <span style={{ color: "#f92672" }}>"userName" </span>
              {`: "Mathew"\n}`}
            </code>
          </pre>

          <p dangerouslySetInnerHTML={{ __html: t.problemText2 }} />

          <pre
            style={{
              background: "#111111",
              padding: isMobile ? "16px" : "20px",
              borderRadius: "8px",
              border: "1px solid #292929",
              overflowX: "auto"
            }}
          >
            <code>
              {`{\n`}
              <span style={{ color: "lightgreen" }}>"user" </span>
              {`: "Mathew"\n}`}
            </code>
          </pre>

          <p dangerouslySetInnerHTML={{ __html: t.exampleText }} />

          <LogSimulator />

          <section style={{ marginTop: "90px" }}>
            <h2
              style={{
                fontFamily: "Bebas Neue",
                lineHeight: "1.1",
                letterSpacing: "2px",
                fontSize: isMobile ? "34px" : "42px",
                marginBottom: "22px",
                color: "rgba(255,255,255)"
              }}
            >
              {t.invisibleCouplingTitle}
            </h2>

            <p
              style={{
                lineHeight: "1.9",
                color: "rgba(255,255,255,0.82)",
                marginBottom: "34px"
              }}
              dangerouslySetInnerHTML={{ __html: t.invisibleCouplingIntro }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "18px",
                marginBottom: "34px"
              }}
            >
              <div
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "18px",
                  padding: isMobile ? "20px" : "24px"
                }}
              >
                <div
                  style={{
                    fontFamily: "Bebas Neue",
                    fontSize: "24px",
                    letterSpacing: "1px",
                    marginBottom: "12px",
                    color: "#ffffff"
                  }}
                >
                  {t.invisibleCouplingMonolithTitle}
                </div>

                <p
                  style={{
                    margin: 0,
                     lineHeight: "1.8",
                    color: "rgba(255,255,255,0.78)"
                  }}
                  dangerouslySetInnerHTML={{
                    __html: t.invisibleCouplingMonolithText
                  }}
                />
              </div>

              <div
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "18px",
                  padding: isMobile ? "20px" : "24px"
                }}
              >
                <div
                  style={{
                    fontFamily: "Bebas Neue",
                    fontSize: "24px",
                    letterSpacing: "1px",
                    marginBottom: "12px",
                    color: "#ffffff"
                  }}
                >
                  {t.invisibleCouplingDistributedTitle}
                </div>

                <p
                  style={{
                    margin: 0,
                    fontSize: isMobile ? "15px" : "16px",
                    lineHeight: "1.8",
                    color: "rgba(255,255,255,0.78)"
                  }}
                  dangerouslySetInnerHTML={{
                    __html: t.invisibleCouplingDistributedText
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: "28px" }}>
              <div
                style={{
                  fontSize: "13px",
                  textTransform: "uppercase",
                  letterSpacing: "1.6px",
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: "16px"
                }}
              >
                {t.invisibleCouplingListTitle}
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px"
                }}
              >
            {t.invisibleCouplingItems.map((item, index) => (

            <div
            key={index}
             style={{
            padding:"10px 14px",
            borderRadius:"999px",
            background: activeDependency === index
            ? "rgba(255,180,80,0.12)"
            : "rgba(255,255,255,0.05)",
            border: activeDependency === index
            ? "1px solid rgba(255,180,80,0.4)"
            : "1px solid rgba(255,255,255,0.08)",
            color:"rgba(255,255,255,0.9)",
            fontSize:"14px",
            cursor:"pointer",
            transition:"all 0.2s ease"
            }}
            >
            {item}
            </div>

            ))}
              </div>
            </div>

            <div
              style={{
                padding: isMobile ? "18px 18px" : "22px 24px",
                borderRadius: "16px",
                borderLeft: "4px solid rgba(255,255,255,0.9)",
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015))",
                fontSize: isMobile ? "15px" : "17px",
                lineHeight: "1.85",
                color: "rgba(255,255,255,0.9)"
              }}
              dangerouslySetInnerHTML={{ __html: t.invisibleCouplingHighlight }}
            />
          </section>

          <section style={{ marginTop: "100px", marginBottom: "40px" }}>
            <h2
              style={{
                fontFamily: "Bebas Neue",
                lineHeight: "1.1",
                letterSpacing: "2px",
                fontSize: isMobile ? "34px" : "42px",
                marginBottom: "22px",
                color: "rgba(255,255,255)"
              }}
            >
              {t.unknownConsumersTitle}
            </h2>

            <p
              style={{
                lineHeight: "1.9",
                color: "rgba(255,255,255,0.82)",
                marginBottom: "30px"
              }}
              dangerouslySetInnerHTML={{ __html: t.unknownConsumersIntro }}
            />

            <div
              style={{
                marginBottom: "30px",
                padding: isMobile ? "18px" : "24px",
                borderRadius: "18px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)"
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  textTransform: "uppercase",
                  letterSpacing: "1.6px",
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: "16px"
                }}
              >
                {t.unknownConsumersGridTitle}
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                  gap: "14px"
                }}
              >
                {t.unknownConsumersItems.map((item, index) => (
                <div
                key={index}
                onMouseEnter={()=>setActiveConsumer(index)}
                onMouseLeave={()=>setActiveConsumer(null)}
                style={{
                padding:"18px 16px",
                borderRadius:"14px",
                background: activeConsumer === index
                ? "rgba(255,180,80,0.12)"
                : "rgba(255,255,255,0.03)",
                border: activeConsumer === index
                ? "1px solid rgba(255,180,80,0.35)"
                : "1px solid rgba(255,255,255,0.06)",
                color:"rgba(255,255,255,0.9)",
                fontSize:"15px",
                lineHeight:"1.5",
                cursor:"default",
                transition:"all 0.2s ease"
                }}
                >
                {item}
                </div>
                ))}
              </div>
              {activeConsumer !== null && (

              <div
              style={{
              marginTop:"20px",
              padding:"18px",
              borderRadius:"14px",
              background:"rgba(255,255,255,0.04)",
              border:"1px solid rgba(255,255,255,0.08)",
              lineHeight:"1.8"
              }}
              >

              {t.unknownConsumersDetails[activeConsumer]}

              </div>

              )}
            </div>

            <p
              style={{
                lineHeight: "1.9",
                color: "rgba(255,255,255,0.78)",
                marginBottom: "24px"
              }}
              dangerouslySetInnerHTML={{ __html: t.unknownConsumersText }}
            />

            <div
              style={{
                padding: isMobile ? "18px 18px" : "22px 24px",
                borderRadius: "16px",
                background: "rgba(255, 181, 72, 0.08)",
                border: "1px solid rgba(255, 181, 72, 0.22)",
                color: "rgba(255,245,230,0.95)",
                fontSize: isMobile ? "15px" : "17px",
                lineHeight: "1.85"
              }}
              dangerouslySetInnerHTML={{ __html: t.unknownConsumersWarning }}
            />
          </section>

          <section style={{ marginTop: "110px" }}>
            <h2
              style={{
                fontFamily: "Bebas Neue",
                lineHeight: "1.1",
                letterSpacing: "2px",
                fontSize: isMobile ? "34px" : "42px",
                marginBottom: "22px",
                color: "rgba(255,255,255)"
              }}
            >
              {t.distributedDifficultyTitle}
            </h2>

            <p
              style={{
                lineHeight: "1.9",
                color: "rgba(255,255,255,0.82)",
                marginBottom: "34px"
              }}
              dangerouslySetInnerHTML={{ __html: t.distributedDifficultyIntro }}
            />

            <div
              style={{
                marginBottom: "20px",
                fontSize: "13px",
                textTransform: "uppercase",
                letterSpacing: "1.6px",
                color: "rgba(255,255,255,0.5)"
              }}
            >
              {t.distributedDifficultyFlowTitle}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "1fr"
                  : "minmax(280px, 360px) minmax(280px, 1fr)",
                gap: isMobile ? "18px" : "28px",
                alignItems: "start",
                justifyContent: "center",
                marginBottom: "34px"
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: "100%"
                }}
              >
                {t.distributedDifficultyFlow.map((item, index) => {
                  const isActive = index === activeFlowStep

                  return (
                    <div
                      key={item.name}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        width: "100%"
                      }}
                    >
                      <button
                        onClick={() => setActiveFlowStep(index)}
                        style={{
                          width: "100%",
                          maxWidth: isMobile ? "100%" : "320px",
                          padding: isMobile ? "16px 16px" : "18px 20px",
                          borderRadius: "16px",
                          border: isActive
                            ? "1px solid rgba(255,180,80,0.35)"
                            : "1px solid rgba(255,255,255,0.08)",
                          background: isActive
                            ? "linear-gradient(135deg, rgba(255,180,80,0.14), rgba(255,255,255,0.03))"
                            : "rgba(255,255,255,0.025)",
                          color: "#fff",
                          fontSize: isMobile ? "15px" : "17px",
                          textAlign: "left",
                          cursor: "pointer",
                          transition: "all 0.22s ease",
                          boxShadow: isActive
                            ? "0 0 0 1px rgba(255,180,80,0.05), 0 10px 30px rgba(0,0,0,0.25)"
                            : "none"
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "Bebas Neue",
                            letterSpacing: "1px",
                            fontSize: isMobile ? "20px" : "24px",
                            marginBottom: "4px"
                          }}
                        >
                          {item.name}
                        </div>

                        <div
                          style={{
                            fontSize: "12px",
                            color: isActive
                              ? "rgba(255,240,220,0.9)"
                              : "rgba(255,255,255,0.52)",
                            textTransform: "uppercase",
                            letterSpacing: "1.2px"
                          }}
                        >
                          {item.short}
                        </div>
                      </button>

                      {index < t.distributedDifficultyFlow.length - 1 && (
                        <div
                          style={{
                            height: isMobile ? "24px" : "34px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color:
                              index < activeFlowStep
                                ? "rgba(255,180,80,0.8)"
                                : "rgba(255,255,255,0.25)",
                            fontSize: isMobile ? "18px" : "22px",
                            transition: "color 0.22s ease"
                          }}
                        >
                          ↓
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              <div
                style={{
                  position: isMobile ? "relative" : "sticky",
                  top: isMobile ? "auto" : "110px",
                  padding: isMobile ? "20px" : "24px",
                  borderRadius: "18px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  minHeight: isMobile ? "auto" : "260px"
                }}
              >
                <div
                  style={{
                    fontFamily: "Bebas Neue",
                    fontSize: isMobile ? "24px" : "30px",
                    letterSpacing: "1px",
                    color: "#fff",
                    marginBottom: "6px"
                  }}
                >
                  {t.distributedDifficultyFlow[activeFlowStep].name}
                </div>

                <div
                  style={{
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "1.4px",
                    color: "rgba(255,255,255,0.45)",
                    marginBottom: "20px"
                  }}
                >
                  {t.distributedDifficultyFlow[activeFlowStep].short}
                </div>

                <div style={{ marginBottom: "18px" }}>
                  <div
                    style={{
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "1.5px",
                      color: "rgba(255,255,255,0.4)",
                      marginBottom: "8px"
                    }}
                  >
                    Papel na cadeia
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: isMobile ? "15px" : "16px",
                      lineHeight: "1.8",
                      color: "rgba(255,255,255,0.82)"
                    }}
                  >
                    {t.distributedDifficultyFlow[activeFlowStep].role}
                  </p>
                </div>

                <div style={{ marginBottom: "18px" }}>
                  <div
                    style={{
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "1.5px",
                      color: "rgba(255,255,255,0.4)",
                      marginBottom: "8px"
                    }}
                  >
                    Onde contratos podem quebrar
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: isMobile ? "15px" : "16px",
                      lineHeight: "1.8",
                      color: "rgba(255,255,255,0.82)"
                    }}
                  >
                    {t.distributedDifficultyFlow[activeFlowStep].risk}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "1.5px",
                      color: "rgba(255,255,255,0.4)",
                      marginBottom: "8px"
                    }}
                  >
                    Efeito possível
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: isMobile ? "15px" : "16px",
                      lineHeight: "1.8",
                      color: "rgba(255,245,230,0.92)"
                    }}
                  >
                    {t.distributedDifficultyFlow[activeFlowStep].impact}
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: "28px" }}>
              <div
                style={{
                  fontSize: "13px",
                  textTransform: "uppercase",
                  letterSpacing: "1.6px",
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: "14px"
                }}
              >
                {t.distributedDifficultyExtrasTitle}
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "12px"
                }}
              >
                {t.distributedDifficultyExtras.map((item, index) => (
                  <span
                    key={index}
                    style={{
                      padding: "10px 14px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "rgba(255,255,255,0.9)",
                      fontSize: "14px"
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                lineHeight: "1.85",
                marginBottom: "40px"
              }}
              dangerouslySetInnerHTML={{
                __html: t.distributedDifficultyConclusion
              }}
            />
          </section>
          <section style={{ marginTop: "120px" }}>

          <h2
          style={{
          fontFamily: "Bebas Neue",
          lineHeight: "1.1",
          letterSpacing: "2px",
          fontSize: isMobile ? "34px" : "42px",
          marginBottom: "22px",
          color: "rgba(255,255,255)"
          }}
          >
          {t.contractChangesTitle}
          </h2>

          <p
          style={{ lineHeight: "1.9", marginBottom: "30px" }}
          dangerouslySetInnerHTML={{ __html: t.contractChangesIntro }}
          />

          <h3 style={{ color: "white", marginBottom: "10px" }}>
          {t.compatibleChangesTitle}
          </h3>

          <p
          style={{ lineHeight: "1.9", marginBottom: "20px" }}
          dangerouslySetInnerHTML={{ __html: t.compatibleChangesText }}
          />

          <pre style={{
          background:"#111",
          padding:"20px",
          borderRadius:"8px",
          border:"1px solid #292929",
          boxShadow:"0 10px 30px rgba(63, 54, 54, 0.35)",
          marginBottom:"30px"
          }}>
          {`{
      "userName": "Mathew",
      "country": "Siria"
}`}
          </pre>

          <h3 style={{ color: "white", marginBottom: "10px" }}>
          {t.breakingChangesTitle}
          </h3>

          <p dangerouslySetInnerHTML={{ __html: t.breakingChangesText }}/>

          <ul
            style={{
              marginBottom: "20px",
              marginLeft: "22px"
            }}
          >
            {t.breakingChangesList.map((item, i) => (
              <li
                key={i}
                style={{
                  color: "#ddd",
                  opacity:"100%"
                }}
              >
                {item}
              </li>
            ))}
          </ul>

          <p dangerouslySetInnerHTML={{ __html: t.breakingChangesConclusion }}/>

          <h3 style={{ color: "white", marginTop:"40px", marginBottom: "10px" }}>
          {t.semanticChangesTitle}
          </h3>

          <p dangerouslySetInnerHTML={{ __html: t.semanticChangesText }}/>

          <pre style={{
          background:"#111",
          padding:"20px",
          borderRadius:"8px",
          border:"1px solid #292929",
          boxShadow:"0 10px 30px rgba(63, 54, 54, 0.35)",          
          marginBottom:"20px"
          }}>
          {`{
      "price": 10
}`}
          </pre>

          <p dangerouslySetInnerHTML={{ __html: t.semanticChangesConclusion }}/>

          </section>
          <section style={{ marginTop: "120px" }}>

          <h2
          style={{
          fontFamily: "Bebas Neue",
          lineHeight: "1.1",
          letterSpacing: "2px",
          fontSize: isMobile ? "34px" : "42px",
          marginBottom: "22px",
          color: "rgba(255,255,255)"
          }}
          >
          {t.strategiesTitle}
          </h2>

          <p
          style={{ lineHeight: "1.9", marginBottom: "30px" }}
          dangerouslySetInnerHTML={{ __html: t.strategiesIntro }}
          />

          <h3 style={{ color:"white", marginBottom:"10px" }}>
          {t.compatibleEvolutionTitle}
          </h3>

          <p dangerouslySetInnerHTML={{ __html: t.compatibleEvolutionText }}/>

          <pre style={{
          background:"#111",
          padding:"20px",
          borderRadius:"8px",
          border:"1px solid #292929",
          boxShadow:"0 10px 30px rgba(63, 54, 54, 0.35)",
          marginTop:"20px",
          marginBottom:"30px"
          }}>
          {`{
      "userName": "Mathew",
      "name": "Mathew"
}`}
          </pre>

          <h3 style={{ color:"white", marginBottom:"10px" }}>
          {t.apiVersioningTitle}
          </h3>

          <p dangerouslySetInnerHTML={{ __html: t.apiVersioningText }}/>

          <pre style={{
          background:"#111",
          padding:"20px",
          borderRadius:"8px",
          border:"1px solid #292929",
          boxShadow:"0 10px 30px rgba(63, 54, 54, 0.35)",
          marginTop:"20px",
          marginBottom:"30px"
          }}>
          {`/api/v1/users
/api/v2/users`}
          </pre>

          <h3 style={{ color:"white", marginBottom:"10px" }}>
          {t.contractTestingTitle}
          </h3>

          <p dangerouslySetInnerHTML={{ __html: t.contractTestingText }}/>

          <h3 style={{ color:"white", marginTop:"30px", marginBottom:"10px" }}>
          {t.automaticValidationTitle}
          </h3>

          <p dangerouslySetInnerHTML={{ __html: t.automaticValidationText }}/>

          <h3 style={{ color:"white", marginTop:"30px", marginBottom:"10px" }}>
          {t.schemaRegistryTitle}
          </h3>

          <p dangerouslySetInnerHTML={{ __html: t.schemaRegistryText }}/>

          <h3 style={{ color:"white", marginTop:"40px", marginBottom:"10px" }}>
          {t.cultureTitle}
          </h3>

          <p dangerouslySetInnerHTML={{ __html: t.cultureText }}/>

          <h2
          style={{
          fontFamily:"Bebas Neue",
          letterSpacing:"2px",
          marginTop:"80px",
          fontSize: isMobile ? "34px" : "42px"  
          }}
          >
          {t.conclusionTitle}
          </h2>

          <p dangerouslySetInnerHTML={{ __html: t.conclusionText }}/>

          </section>
          <div style={{
          height:"1px",
          background:"rgba(255,255,255,0.08)",
          margin:"80px 0"
          }}/>
          
          <section style={{ marginTop: "66px" }}>

          <h2
          style={{
          fontFamily: "Bebas Neue",
          lineHeight: "1.1",
          letterSpacing: "2px",
          fontSize: isMobile ? "34px" : "42px",
          color: "rgba(255,255,255)"
          }}
          >
          {t.industryCasesTitle}
          </h2>

          <div
          style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "22px",
          
          }}
          >

          {t.industryCases.map((company, index) => (

          <div
          key={index}
          onMouseEnter={(e)=>{
          e.currentTarget.style.transform="translateY(-6px)"
          e.currentTarget.style.border="1px solid rgba(255,255,255,0.18)"
          }}
          onMouseLeave={(e)=>{
          e.currentTarget.style.transform="translateY(0)"
          e.currentTarget.style.border="1px solid rgba(255,255,255,0.08)"
          }}
          style={{
          background: "rgba(255,255,255,0.025)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "18px",
          padding: isMobile ? "22px" : "26px",
          transition: "all 0.25s ease",
          marginBottom:"44px"
          }}
          >

          <div
          style={{
          display:"flex",
          alignItems:"center",
          gap:"12px",
          marginBottom:"14px"
          }}
          >

          {company.logo && (
          <img
          src={logos[company.logo]}
          style={{
          height:"26px",
          opacity:0.9
          }}
          />
          )}

          <div
          style={{
          fontFamily:"Bebas Neue",
          fontSize:"28px",
          letterSpacing:"1px",
          color:"white"
          }}
          >
          {company.name}
          </div>

          </div>
          <p
          style={{
          margin: 0,
          lineHeight: "1.85",
          fontSize: isMobile ? "15px" : "16px",
          color: "rgba(255,255,255,0.78)"
          }}
          dangerouslySetInnerHTML={{ __html: company.description }}
          />

          </div>

          ))}

          </div>

          <p style={{
            marginBottom: "50px"
          }} dangerouslySetInnerHTML={{ __html: t.finalTitle }}/>

          </section>

        </div>
        
          <div style={{ maxWidth: "90%", margin: "0 auto" }}>

          <footer
          style={{
          marginTop:"120px",
          paddingTop:"60px",
          paddingBottom:"40px",
          borderTop:"1px solid rgba(255,255,255,0.08)"
          }}
          >

          <div 
          style={{
          display:"grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap:"40px",
          marginBottom:"40px"
          }}
          >

          {/* Autor */}
          <div>
{/*}
          <div
          style={{
          fontFamily:"Bebas Neue",
          fontSize:"26px",
          letterSpacing:"2px",
          marginBottom:"12px"
          }}
          >
          Matheos Hanna
          </div>
*/}
          <p
          style={{
          margin:0,
          lineHeight:"1.8",
          color:"rgba(255,255,255,0.7)"
          }}
          >
          © 2026 Matheos Hanna
          </p>

          </div>

          {/* Links */}
          <div
          style={{
          marginLeft: isMobile ? "0" : "80px"
          }}
          >

          <div
          style={{
          fontSize:"12px",
          letterSpacing:"1.5px",
          textTransform:"uppercase",
          color:"rgba(255,255,255,0.5)",
          marginBottom:"14px"
          }}
          >
          Links
          </div>

          <div
          style={{
          display:"flex",
          gap:"20px",
          flexWrap:"wrap"
          }}
          >

          <a
          href="https://github.com/MathewH5"
          target="_blank"
          onMouseEnter={(e)=>e.target.style.opacity="1"}
          onMouseLeave={(e)=>e.target.style.opacity="0.8"}
          style={{
          color:"rgba(255,255,255,0.8)",
          textDecoration:"none"
          }}
          >
          GitHub
          </a>

          <a
          href="https://www.linkedin.com/in/matheos-hanna-43bba1286/"
          target="_blank"
          onMouseEnter={(e)=>e.target.style.opacity="1"}
          onMouseLeave={(e)=>e.target.style.opacity="0.8"}
          style={{
          color:"rgba(255,255,255,0.8)",
          textDecoration:"none"
          }}
          >
          LinkedIn
          </a>

          <a
          href="mailto:matheoshanna10@gmail.com"
          onMouseEnter={(e)=>e.target.style.opacity="1"}
          onMouseLeave={(e)=>e.target.style.opacity="0.8"}
          style={{
          color:"rgba(255,255,255,0.8)",
          textDecoration:"none"
          }}
          >
          Email
          </a>

          </div>

          </div>

          </div>

          {/* linha final */}

          <div
          style={{
          fontSize:"12px",
          color:"rgba(255,255,255,0.45)",
          lineHeight:"1.6"
          }}
          >

          Este artigo foi escrito para fins educacionais.  
          Logos e nomes de empresas são marcas registradas de seus respectivos proprietários.

          </div>

          </footer>
          </div>
      </div>
    </Layout>
  )
}