import Layout from "./layout"
import LogSimulator from "./components/LogSimulator"
import ArticleMeta from "./components/ArticleMeta"
import avatar from "../../assets/avatar.png"

import { useState } from "react"

import LanguageSwitcher from "./components/LanguageSwitcher"

import en from "./content/en"
import pt from "./content/pt"
import ar from "./content/ar"

const content = { pt, en, ar }

export default function MicroservicesBreakQuietly() {
  const [lang, setLang] = useState("pt")

  const t = content[lang]

  return (
    <Layout>
      <LanguageSwitcher onChange={setLang} />

      <div dir={lang === "ar" ? "rtl" : "ltr"}>
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "90px 20px 20px"
          }}
        >
          <h1
            style={{
              fontFamily: "Calendas",
              letterSpacing: "3px",
              fontSize: "3.3rem",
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
              letterSpacing: "3px",
              fontWeight: 400,
              fontSize: "1.1rem",
              opacity: 0.8
            }}
          >
            {t.subtitle}
          </h2>

          <ArticleMeta
            author="Matheos Hanna"
            date="12/03/2026"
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
              lineHeight: "1.65",
              letterSpacing: "2px",
              fontSize: "34px",
              color: "rgba(255,255,255)"
            }}
          >
            {t.problemTitle}
          </h2>

          <p dangerouslySetInnerHTML={{ __html: t.problemText }} />

          <pre
            style={{
              background: "#111111",
              padding: "20px",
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
              padding: "20px",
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
                fontSize: "42px",
                marginBottom: "22px",
                color: "rgba(255,255,255)"
              }}
            >
              {t.invisibleCouplingTitle}
            </h2>

            <p
              style={{
                fontSize: "18px",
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
                  padding: "24px"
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
                    fontSize: "16px",
                    lineHeight: "1.8",
                    color: "rgba(255,255,255,0.78)"
                  }}
                  dangerouslySetInnerHTML={{ __html: t.invisibleCouplingMonolithText }}
                />
              </div>

              <div
                style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "18px",
                  padding: "24px"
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
                    fontSize: "16px",
                    lineHeight: "1.8",
                    color: "rgba(255,255,255,0.78)"
                  }}
                  dangerouslySetInnerHTML={{ __html: t.invisibleCouplingDistributedText }}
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
                padding: "22px 24px",
                borderRadius: "16px",
                borderLeft: "4px solid rgba(255,255,255,0.9)",
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015))",
                fontSize: "17px",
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
                fontSize: "42px",
                marginBottom: "22px",
                color: "rgba(255,255,255)"
              }}
            >
              {t.unknownConsumersTitle}
            </h2>

            <p
              style={{
                fontSize: "18px",
                lineHeight: "1.9",
                color: "rgba(255,255,255,0.82)",
                marginBottom: "30px"
              }}
              dangerouslySetInnerHTML={{ __html: t.unknownConsumersIntro }}
            />

            <div
              style={{
                marginBottom: "30px",
                padding: "24px",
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
                    style={{
                      padding: "18px 16px",
                      borderRadius: "14px",
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      color: "rgba(255,255,255,0.9)",
                      fontSize: "15px",
                      lineHeight: "1.5"
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <p
              style={{
                fontSize: "17px",
                lineHeight: "1.9",
                color: "rgba(255,255,255,0.78)",
                marginBottom: "24px"
              }}
              dangerouslySetInnerHTML={{ __html: t.unknownConsumersText }}
            />

            <div
              style={{
                padding: "22px 24px",
                borderRadius: "16px",
                background: "rgba(255, 181, 72, 0.08)",
                border: "1px solid rgba(255, 181, 72, 0.22)",
                color: "rgba(255,245,230,0.95)",
                fontSize: "17px",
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
              fontSize: "42px",
              marginBottom: "22px",
              color: "rgba(255,255,255)"
            }}
          >
            {t.smallChangeTitle}
          </h2>

          <p
            style={{
              fontSize: "18px",
              lineHeight: "1.9",
              color: "rgba(255,255,255,0.82)",
              marginBottom: "34px"
            }}
            dangerouslySetInnerHTML={{ __html: t.smallChangeIntro }}
          />

          <div
            style={{
              display: "grid",
              gap: "16px",
              marginBottom: "30px"
            }}
          >
            {t.smallChangeSteps.map((step, index) => (
              <div
                key={index}
                style={{
                  display: "grid",
                  gridTemplateColumns: "72px 1fr",
                  gap: "18px",
                  alignItems: "start",
                  padding: "22px",
                  borderRadius: "18px",
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)"
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "16px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "Bebas Neue",
                    fontSize: "28px",
                    color: "#fff"
                  }}
                >
                  {index + 1}
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: "Bebas Neue",
                      fontSize: "24px",
                      letterSpacing: "1px",
                      marginBottom: "8px",
                      color: "#fff"
                    }}
                  >
                    {step.title}
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontSize: "16px",
                      lineHeight: "1.8",
                      color: "rgba(255,255,255,0.78)"
                    }}
                  >
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p
            style={{
              fontSize: "17px",
              lineHeight: "1.9",
              color: "rgba(255,255,255,0.78)",
              marginBottom: "24px"
            }}
            dangerouslySetInnerHTML={{ __html: t.smallChangeConclusion }}
          />

          <div
            style={{
              padding: "24px",
              borderRadius: "18px",
              background:
                "linear-gradient(135deg, rgba(80,120,255,0.08), rgba(255,255,255,0.02))",
              border: "1px solid rgba(120,150,255,0.18)",
              color: "rgba(255,255,255,0.94)",
              fontSize: "18px",
              lineHeight: "1.85"
            }}
            dangerouslySetInnerHTML={{ __html: t.smallChangeQuote }}
          />
        </section>
        </div>
      </div>
    </Layout>
  )
}