import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/careers")({
  component: Careers,
});

function Careers() {
  const [lang, setLang] = useState<"en" | "hi">("en");

  useEffect(() => {
    const saved = localStorage.getItem("prpct-lang") as "en" | "hi";
    if (saved) setLang(saved);
  }, []);

  const t = (en: string, hi: string) => (lang === "hi" ? hi : en);

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    parent: "",
    mother: "",
    dob: "",
    marital: "",
    category: "",
    disabled: "none",
    aadhar: "",
    mobile: "",
    email: "",
    address: "",
    edu: "",
    prof: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isFormValid = 
    formData.name.trim() !== "" &&
    formData.parent.trim() !== "" &&
    formData.mother.trim() !== "" &&
    formData.dob !== "" &&
    formData.marital !== "" &&
    formData.category !== "" &&
    formData.aadhar.trim() !== "" &&
    formData.mobile.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.address.trim() !== "" &&
    formData.edu.trim() !== "";

  const getWhatsAppMessage = () => {
    const text = `*New Career Application*
Name: ${formData.name || "Not Provided"}
Post: Nursing Staff / Volunteer
Father/Husband: ${formData.parent || "Not Provided"}
DOB: ${formData.dob || "Not Provided"}
Aadhar: ${formData.aadhar || "Not Provided"}
Mobile: ${formData.mobile || "Not Provided"}
Education: ${formData.edu || "Not Provided"}
Professional: ${formData.prof || "Not Provided"}

I have made the payment of ₹550. Here is the screenshot.`;
    return encodeURIComponent(text);
  };

  return (
    <>
      <header className="hero" style={{ padding: "3.5rem 0 2.5rem" }}>
        <div className="hero-inner">
          <h1 className="fade in">{t("Careers", "रोजगार")}</h1>
          <div className="hi-title fade in">
            {submitted 
              ? t("Complete Your Application", "अपना आवेदन पूरा करें")
              : t("Join our mission to serve humanity", "मानवता की सेवा के हमारे मिशन में शामिल हों")}
          </div>
          <div className="ornament fade in"></div>
        </div>
      </header>

      <section className="block">
        <div className="container">
          {submitted ? (
            <div className="form-wrap fade in" style={{ textAlign: "center" }}>
              <div style={{ marginBottom: "2rem" }}>
                <i className="fa-solid fa-circle-check" style={{ fontSize: "4rem", color: "var(--green)" }}></i>
                <h3 style={{ marginTop: "1rem" }}>{t("Form Submitted Successfully!", "फॉर्म सफलतापूर्वक जमा हो गया!")}</h3>
                <p style={{ color: "#666" }}>{t("Final Step: Pay the application fee and share the screenshot.", "अंतिम चरण: आवेदन शुल्क का भुगतान करें और स्क्रीनशॉट साझा करें।")}</p>
              </div>

              <div className="qr-box" style={{ margin: "2rem auto" }}>
                <img src="/fedralbank.jpeg" alt="QR Code" style={{ maxWidth: "260px" }} />
                <p style={{ margin: "1rem 0", color: "var(--charcoal)", fontWeight: 700 }}>{t("Application Fee: ₹550/-", "आवेदन शुल्क: ₹550/-")}</p>
                <small style={{ display: "block", marginBottom: "1rem", color: "#888" }}>UPI ID: pandit15006qr@fbl</small>
              </div>

              <div style={{ marginTop: "2rem" }}>
                <a
                  href={`https://wa.me/919782222919?text=${getWhatsAppMessage()}`}
                  className="btn"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#25D366" }}
                >
                  <i className="fa-brands fa-whatsapp"></i>
                  {t("Send Details & Screenshot to WhatsApp", "विवरण और स्क्रीनशॉट वॉट्सऐप पर भेजें")}
                </a>
              </div>
              
              <button 
                onClick={() => setSubmitted(false)} 
                style={{ marginTop: "2rem", background: "none", border: "none", color: "var(--green)", cursor: "pointer", textDecoration: "underline" }}
              >
                {t("Go Back to Form", "फॉर्म पर वापस जाएं")}
              </button>
            </div>
          ) : (
            <>
              <div className="job-card fade in">
                <div className="job-header">
                  <h2>{t("Job Advertisement", "नौकरी विज्ञापन")}</h2>
                  <span className="hi">{t("Nursing Staff & Volunteer Recruitment", "नर्सिंग स्टाफ और स्वयंसेवक भर्ती")}</span>
                </div>
                <div className="job-body">
                  <div className="job-grid">
                    <div className="job-item">
                      <div className="label">{t("Post", "पद")}</div>
                      <div className="value">{t("Nursing Staff and Volunteer", "नर्सिंग स्टाफ और स्वयंसेवक")}</div>
                    </div>
                    <div className="job-item">
                      <div className="label">{t("Total Vacancies", "कुल रिक्तियां")}</div>
                      <div className="value">1200 (950+250)</div>
                    </div>
                    <div className="job-item">
                      <div className="label">{t("Salary", "वेतन")}</div>
                      <div className="value">₹30,000 - ₹48,000 PM</div>
                    </div>
                    <div className="job-item">
                      <div className="label">{t("Application Fee", "आवेदन शुल्क")}</div>
                      <div className="value">₹550/-</div>
                    </div>
                    <div className="job-item">
                      <div className="label">{t("Age Limit", "आयु सीमा")}</div>
                      <div className="value">20 - 40 {t("Years", "वर्ष")}</div>
                    </div>
                    <div className="job-item">
                      <div className="label">{t("Last Date", "अंतिम तिथि")}</div>
                      <div className="value">20/05/2026</div>
                    </div>
                  </div>

                  <div style={{ marginTop: "2rem" }}>
                    <h4 style={{ color: "var(--green)", marginBottom: "1rem" }}>{t("Educational Qualification", "शैक्षणिक योग्यता")}</h4>
                    <ul style={{ paddingLeft: "1.5rem", color: "#444" }}>
                      <li><strong>{t("Nursing Staff:", "नर्सिंग स्टाफ:")}</strong> ANM, GNM, B.Sc Nursing</li>
                      <li><strong>{t("Volunteer:", "स्वयंसेवक:")}</strong> BA, BSW, MSW</li>
                    </ul>
                  </div>

                  <div style={{ marginTop: "1.5rem" }}>
                    <h4 style={{ color: "var(--green)", marginBottom: "1rem" }}>{t("Selection Process", "चयन प्रक्रिया")}</h4>
                    <div className="job-grid">
                      <div className="job-item">
                        <div className="label">{t("Exam/ Interview Dates", "परीक्षा/ साक्षात्कार तिथियां")}</div>
                        <div className="value">30/06/2026 - 03/07/2026</div>
                      </div>
                      <div className="job-item">
                        <div className="label">{t("Exam/ Interview Centers", "परीक्षा/ साक्षात्कार केंद्र")}</div>
                        <div className="value">Delhi, Jaipur</div>
                      </div>
                    </div>
                  </div>

                  <div style={{ marginTop: "1.5rem" }}>
                    <h4 style={{ color: "var(--green)", marginBottom: "1rem" }}>{t("Other Facilities", "अन्य सुविधाएं")}</h4>
                    <p style={{ color: "#444", fontWeight: 600 }}>T.A, D.A, MEDICAL, INSURANCE</p>
                  </div>
                  
                  <div style={{ marginTop: "1.5rem" }}>
                    <h4 style={{ color: "var(--green)", marginBottom: "0.5rem" }}>{t("Job Location", "कार्य स्थान")}</h4>
                    <p style={{ color: "#444" }}>Delhi NCR, RAJASTHAN</p>
                  </div>
                </div>
              </div>

              <div className="form-wrap fade in">
                <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
                  <small style={{ color: "#999", fontWeight: 700, letterSpacing: "1px" }}>ISO 9001 2015 REGISTERED ORGANISATION</small>
                  <h3>{t("Online Application Form", "ऑनलाइन आवेदन पत्र")}</h3>
                  <p style={{ color: "#666", fontSize: "0.95rem" }}>
                    {t("Post For Nursing Staff And Volunteer", "नर्सिंग स्टाफ और स्वयंसेवक पद के लिए आवेदन")}
                  </p>
                </div>
                
                <form onSubmit={handleSubmit} className="form-grid">
                  <div className="form-section-head">{t("Personal Information", "व्यक्तिगत जानकारी")}</div>
                  <div className="field">
                    <label className="required">{t("Full Name", "पूरा नाम")}</label>
                    <input name="name" type="text" value={formData.name} onChange={handleChange} required placeholder={t("First Middle Last", "प्रथम मध्य अंतिम")} />
                  </div>
                  <div className="field">
                    <label className="required">{t("Father's/Husband Name", "पिता/पति का नाम")}</label>
                    <input name="parent" type="text" value={formData.parent} onChange={handleChange} required />
                  </div>
                  <div className="field">
                    <label className="required">{t("Mother's Name", "माता का नाम")}</label>
                    <input name="mother" type="text" value={formData.mother} onChange={handleChange} required />
                  </div>
                  <div className="field">
                    <label className="required">{t("Date of Birth", "जन्म तिथि")}</label>
                    <input name="dob" type="date" value={formData.dob} onChange={handleChange} required />
                  </div>
                  <div className="field">
                    <label className="required">{t("Marital Status", "वैवाहिक स्थिति")}</label>
                    <select name="marital" value={formData.marital} onChange={handleChange} required>
                      <option value="">{t("Select", "चुनें")}</option>
                      <option value="single">{t("Single", "अविवाहित")}</option>
                      <option value="married">{t("Married", "विवाहित")}</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="required">{t("Category", "श्रेणी")}</label>
                    <select name="category" value={formData.category} onChange={handleChange} required>
                      <option value="">{t("Select", "चुनें")}</option>
                      <option value="gen">General</option>
                      <option value="obc">OBC</option>
                      <option value="sc">SC</option>
                      <option value="st">ST</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>{t("Disabilities", "विकलांगता")}</label>
                    <select name="disabled" value={formData.disabled} onChange={handleChange}>
                      <option value="none">{t("None", "कोई नहीं")}</option>
                      <option value="yes">{t("Yes", "हाँ")}</option>
                    </select>
                  </div>
                  <div className="form-section-head">{t("Identification & Contact", "पहचान और संपर्क")}</div>
                  <div className="field">
                    <label className="required">{t("Aadhar Number", "आधार नंबर")}</label>
                    <input name="aadhar" type="text" value={formData.aadhar} onChange={handleChange} required placeholder="XXXX XXXX XXXX" />
                  </div>
                  <div className="field">
                    <label className="required">{t("Mobile Number", "मोबाइल नंबर")}</label>
                    <input name="mobile" type="tel" value={formData.mobile} onChange={handleChange} required placeholder="98XXXXXXXX" />
                  </div>
                  <div className="field">
                    <label className="required">{t("Email ID", "ईमेल आईडी")}</label>
                    <input name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="example@mail.com" />
                  </div>
                  <div className="field" style={{ gridColumn: "1 / -1" }}>
                    <label className="required">{t("Full Address", "पूरा पता")}</label>
                    <textarea name="address" rows={2} value={formData.address} onChange={handleChange} required placeholder={t("Complete mailing address", "पूरा डाक पता")}></textarea>
                  </div>
                  <div className="form-section-head">{t("Qualifications", "योग्यताएं")}</div>
                  <div className="field">
                    <label className="required">{t("Educational Qualification", "शैक्षणिक योग्यता")}</label>
                    <input name="edu" type="text" value={formData.edu} onChange={handleChange} required placeholder="e.g. B.Sc, BA" />
                  </div>
                  <div className="field">
                    <label>{t("Professional Qualification", "पेशेवर योग्यता")}</label>
                    <input name="prof" type="text" value={formData.prof} onChange={handleChange} placeholder="e.g. GNM, ANM" />
                  </div>
                  
                  <div style={{ gridColumn: "1 / -1", textAlign: "center", marginTop: "2rem" }}>
                    <button 
                      type="submit" 
                      className="btn" 
                      disabled={!isFormValid}
                      style={{ minWidth: "280px", padding: "1rem 2rem", fontSize: "1.1rem" }}
                    >
                      {t("Submit Application Form", "आवेदन पत्र जमा करें")}
                    </button>
                    <div style={{ marginTop: "1.5rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", color: "#666", fontSize: "0.85rem" }}>
                      <i className="fa-solid fa-shield-halved" style={{ color: "var(--green)" }}></i>
                      {t("Your data is encrypted and securely processed.", "आपका डेटा एन्क्रिप्टेड है और सुरक्षित रूप से संसाधित किया जाता है।")}
                    </div>
                  </div>
                </form>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
