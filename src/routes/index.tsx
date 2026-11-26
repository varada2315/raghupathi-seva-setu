import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [lang, setLang] = useState<"en" | "hi">("en");

  useEffect(() => {
    const saved = localStorage.getItem("prpct-lang") as "en" | "hi";
    if (saved) setLang(saved);
  }, []);

  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);

  return (
    <>
      <header className="hero hero-bg">
        <div className="hero-bg-overlay" aria-hidden="true"></div>
        <div className="hero-inner">
          <h1 className="fade in">
            {t("Pandit Raghunath Prasad Charitable Trust", "पंडित रघुनाथ प्रसाद चैरिटेबल ट्रस्ट")}
          </h1>
          <div className="hi-title fade in">
            {t("Serving Humanity Through Healthcare", "स्वास्थ्य सेवा के माध्यम से मानवता की सेवा")}
          </div>
          <div className="ornament fade in" aria-hidden="true"></div>
          <p className="tagline fade in">
            {t(
              "A registered, ISO 9001:2015 certified charitable trust working across Rajasthan and Delhi NCR — providing affordable healthcare, community outreach and empowerment programmes for those who need them most.",
              "एक पंजीकृत, ISO 9001:2015 प्रमाणित चैरिटेबल ट्रस्ट जो राजस्थान और दिल्ली NCR में कार्यरत है — सुलभ स्वास्थ्य सेवा, सामुदायिक पहुँच और महिला सशक्तिकरण कार्यक्रम संचालित करता है।"
            )}
          </p>
          <div style={{ display: "flex", gap: ".75rem", justifyContent: "center", flexWrap: "wrap" }} className="fade in">
            <Link to="/about" className="btn">
              {t("Our Story", "हमारी कहानी")}
            </Link>
            <Link to="/donation" className="btn btn-outline btn-on-dark">
              {t("Make a Donation", "दान करें")}
            </Link>
          </div>
        </div>
      </header>

      <section className="block">
        <div className="container">
          <div className="section-title fade in">
            <h2>{t("Our Mission", "हमारा मिशन")}</h2>
            <div className="hi">
              {t("Compassionate care, dignified service", "करुणामय देखभाल, सम्मानजनक सेवा")}
            </div>
            <div className="underline"></div>
          </div>
          <div className="cards">
            <div className="card fade in">
              <div className="icon">
                <i className="fa-solid fa-heart-pulse"></i>
              </div>
              <h3>{t("Mobile Health Clinics", "मोबाइल हेल्थ क्लीनिक")}</h3>
              <p>
                {t(
                  "We operate mobile health units that reach the most remote villages of Alwar and surrounding districts, providing primary checkups, essential medicines, and maternal care directly at the doorstep of those who cannot travel.",
                  "हम मोबाइल स्वास्थ्य इकाइयाँ संचालित करते हैं जो अलवर और आसपास के जिलों के सबसे दूरस्थ गाँवों तक पहुँचती हैं, उन लोगों को सीधे उनके घर पर प्राथमिक जाँच, आवश्यक दवाएं और मातृ देखभाल प्रदान करती हैं जो यात्रा नहीं कर सकते।"
                )}
              </p>
            </div>
            <div className="card fade in">
              <div className="icon" style={{ color: "var(--saffron)" }}>
                <i className="fa-solid fa-user-nurse"></i>
              </div>
              <h3>{t("Nursing Training Support", "नर्सिंग प्रशिक्षण सहायता")}</h3>
              <p>
                {t(
                  "Empowering the youth through vocational guidance and support for nursing education (ANM/GNM). We believe that skilled healthcare workers are the backbone of a healthy society.",
                  "नर्सिंग शिक्षा (ANM/GNM) के लिए व्यावसायिक मार्गदर्शन और सहायता के माध्यम से युवाओं को सशक्त बनाना। हमारा मानना ​​है कि कुशल स्वास्थ्य कार्यकर्ता एक स्वस्थ समाज की रीढ़ होते हैं।"
                )}
              </p>
            </div>
            <div className="card fade in">
              <div className="icon" style={{ color: "var(--gold)" }}>
                <i className="fa-solid fa-leaf"></i>
              </div>
              <h3>{t("Health Awareness", "स्वास्थ्य जागरूकता")}</h3>
              <p>
                {t(
                  "Conducting large-scale awareness drives on hygiene, preventive healthcare, and nutrition. Our goal is to shift the focus from cure to prevention through education and community engagement.",
                  "स्वच्छता, निवारक स्वास्थ्य देखभाल और पोषण पर बड़े पैमाने पर जागरूकता अभियान चलाना। हमारा लक्ष्य शिक्षा और सामुदायिक जुड़ाव के माध्यम से ध्यान को इलाज से हटाकर बचाव पर ले जाना है।"
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="block" style={{ backgroundColor: "var(--green)", color: "#fff" }}>
        <div className="container">
          <div className="two-col fade in" style={{ alignItems: "center" }}>
            <div>
              <h2 style={{ color: "#fff", marginBottom: "1.5rem" }}>
                {t("Our Impact & Vision", "हमारा प्रभाव और दृष्टि")}
              </h2>
              <p style={{ fontSize: "1.1rem", opacity: 0.9 }}>
                {t(
                  "Since our inception, the Pandit Raghunath Prasad Charitable Trust has been a beacon of hope for thousands. We don't just provide medical aid; we build trust and ensure that every individual feels valued and cared for.",
                  "अपनी स्थापना के बाद से, पंडित रघुनाथ प्रसाद चैरिटेबल ट्रस्ट हजारों लोगों के लिए आशा की किरण रहा है। हम केवल चिकित्सा सहायता प्रदान नहीं करते हैं; हम विश्वास का निर्माण करते हैं और यह सुनिश्चित करते हैं कि प्रत्येक व्यक्ति स्वयं को मूल्यवान और देखभाल महसूस करे।"
                )}
              </p>
              <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginTop: "2rem" }}>
                <div className="stat-item">
                  <h3 style={{ color: "var(--gold)", fontSize: "2.5rem", marginBottom: "0" }}>10k+</h3>
                  <p>{t("Patients Served", "सेवा किए गए मरीज")}</p>
                </div>
                <div className="stat-item">
                  <h3 style={{ color: "var(--gold)", fontSize: "2.5rem", marginBottom: "0" }}>50+</h3>
                  <p>{t("Villages Reached", "पहुँचे हुए गाँव")}</p>
                </div>
                <div className="stat-item">
                  <h3 style={{ color: "var(--gold)", fontSize: "2.5rem", marginBottom: "0" }}>100+</h3>
                  <p>{t("Health Camps", "स्वास्थ्य शिविर")}</p>
                </div>
                <div className="stat-item">
                  <h3 style={{ color: "var(--gold)", fontSize: "2.5rem", marginBottom: "0" }}>ISO</h3>
                  <p>{t("9001:2015 Certified", "9001:2015 प्रमाणित")}</p>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/img-community.jpg"
                alt="Impact"
                style={{ borderRadius: "12px", border: "4px solid var(--gold)" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="block">
        <div className="container">
          <div className="section-title fade in">
            <h2>{t("Our Core Values", "हमारे मुख्य मूल्य")}</h2>
            <div className="underline"></div>
          </div>
          <div className="two-col fade in">
            <div className="info-card">
              <h4>{t("Transparency", "पारदर्शिता")}</h4>
              <p>{t("We maintain the highest standards of financial and operational transparency in all our trust activities.", "हम अपनी सभी ट्रस्ट गतिविधियों में वित्तीय और परिचालन पारदर्शिता के उच्चतम मानक बनाए रखते हैं।")}</p>
            </div>
            <div className="info-card" style={{ borderLeftColor: "var(--saffron)" }}>
              <h4>{t("Empathy", "सहानुभूति")}</h4>
              <p>{t("Every patient is treated with dignity, respect, and deep empathy, ensuring holistic healing.", "प्रत्येक मरीज के साथ गरिमा, सम्मान और गहरी सहानुभूति के साथ व्यवहार किया जाता है, जिससे समग्र उपचार सुनिश्चित होता है।")}</p>
            </div>
            <div className="info-card" style={{ borderLeftColor: "var(--gold)" }}>
              <h4>{t("Inclusivity", "समावेशिता")}</h4>
              <p>{t("Our services are open to all, irrespective of caste, creed, religion, or economic status.", "हमारी सेवाएँ जाति, पंथ, धर्म या आर्थिक स्थिति के बावजूद सभी के लिए खुली हैं।")}</p>
            </div>
            <div className="info-card">
              <h4>{t("Dedication", "समर्पण")}</h4>
              <p>{t("Our team of volunteers and staff are dedicated to the selfless service of humanity.", "स्वयंसेवकों और कर्मचारियों की हमारी टीम मानवता की निःस्वार्थ सेवा के लिए समर्पित है।")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="badges-strip">
        <div className="container">
          <div className="section-title fade in">
            <h2>{t("Fully Registered & Compliant", "पूर्ण रूप से पंजीकृत और अनुपालक")}</h2>
            <div className="hi">{t("Eight government certifications", "आठ सरकारी प्रमाणन")}</div>
            <div className="underline"></div>
          </div>
          <div className="badges-grid fade in">
            <div className="badge">
              <div className="icon">
                <i className="fa-solid fa-scroll"></i>
              </div>
              <div className="name">{t("Trust Deed", "ट्रस्ट डीड")}</div>
              <span className="verified">✓ Registered</span>
            </div>
            <div className="badge">
              <div className="icon">
                <i className="fa-solid fa-id-card"></i>
              </div>
              <div className="name">{t("PAN Card", "पैन कार्ड")}</div>
              <span className="verified">✓ Registered</span>
            </div>
            <div className="badge">
              <div className="icon">
                <i className="fa-solid fa-building-columns"></i>
              </div>
              <div className="name">{t("Niti Aayog", "नीति आयोग")}</div>
              <span className="verified">✓ Registered</span>
            </div>
            <div className="badge">
              <div className="icon">
                <i className="fa-solid fa-handshake"></i>
              </div>
              <div className="name">{t("CSR", "सीएसआर")}</div>
              <span className="verified">✓ Registered</span>
            </div>
            <div className="badge">
              <div className="icon">
                <i className="fa-solid fa-award"></i>
              </div>
              <div className="name">{t("ISO 9001:2015", "आईएसओ 9001:2015")}</div>
              <span className="verified">✓ Certified</span>
            </div>
            <div className="badge">
              <div className="icon">
                <i className="fa-solid fa-file-shield"></i>
              </div>
              <div className="name">{t("12A", "12A")}</div>
              <span className="verified">✓ Registered</span>
            </div>
            <div className="badge">
              <div className="icon">
                <i className="fa-solid fa-percent"></i>
              </div>
              <div className="name">{t("80G", "80G")}</div>
              <span className="verified">✓ Registered</span>
            </div>
            <div className="badge">
              <div className="icon">
                <i className="fa-solid fa-industry"></i>
              </div>
              <div className="name">{t("MSME", "एमएसएमई")}</div>
              <span className="verified">✓ Registered</span>
            </div>
          </div>
          <p style={{ textAlign: "center", marginTop: "1.5rem" }}>
            <Link to="/registrations" className="btn btn-outline">
              {t("View All Registrations", "सभी पंजीकरण देखें")}
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
