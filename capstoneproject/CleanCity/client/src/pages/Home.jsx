
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import LanguageSelector from "../components/LanguageSelector";
import "./Home.css";

function Home() {
    const navigate = useNavigate();
    const { t } = useLanguage();

    const sectionTitle = {
        textAlign: "center",
        marginBottom: "35px"
    };

    const cardStyle = {
        background: "#ffffff",
        borderRadius: "18px",
        padding: "22px",
        boxShadow: "0 5px 22px rgba(0,0,0,0.07)",
        border: "1px solid #e5eee8"
    };

    const wasteTypes = [
        {
            title: t("wetWaste"),
            icon: "🍃",
            color: "#e4f7e9",
            image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",
            description: t("wetDescription"),
            instruction: t("wetInstruction")
        },
        {
            title: t("dryWaste"),
            icon: "♻️",
            color: "#e5f0ff",
            image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600",
            description: t("dryDescription"),
            instruction: t("dryInstruction")
        },
        {
            title: t("sanitaryWaste"),
            icon: "🧻",
            color: "#fff0e5",
            image: "https://images.unsplash.com/photo-1583947581924-860bda6a26df?w=600",
            description: t("sanitaryDescription"),
            instruction: t("sanitaryInstruction")
        },
        {
            title: t("specialWaste"),
            icon: "⚠️",
            color: "#fff4d9",
            image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600",
            description: t("specialDescription"),
            instruction: t("specialInstruction")
        }
    ];

    const regulations = [
        { icon: "🗑️", title: t("ruleTitle1"), description: t("rule1") },
        { icon: "🚯", title: t("ruleTitle2"), description: t("rule2") },
        { icon: "♻️", title: t("ruleTitle3"), description: t("rule3") },
        { icon: "🔋", title: t("ruleTitle4"), description: t("rule4") },
        { icon: "🏥", title: t("ruleTitle5"), description: t("rule5") },
        { icon: "🚛", title: t("ruleTitle6"), description: t("rule6") }
    ];

    const visualCards = [
        { icon: "🟢", title: t("wetWaste"), detail: t("wetDescription"), color: "#d9f7e2" },
        { icon: "🔵", title: t("dryWaste"), detail: t("dryDescription"), color: "#dceaff" },
        { icon: "🟡", title: t("sanitaryWaste"), detail: t("sanitaryDescription"), color: "#fff0c9" },
        { icon: "🔴", title: t("specialWaste"), detail: t("specialDescription"), color: "#ffe0e0" }
    ];

    const steps = [
        { icon: "📸", title: t("step1"), description: t("step1Description") },
        { icon: "📋", title: t("step2"), description: t("step2Description") },
        { icon: "🚛", title: t("step3"), description: t("step3Description") },
        { icon: "✅", title: t("step4"), description: t("step4Description") }
    ];

    const prohibitedActivities = [
        t("prohibited1"),
        t("prohibited2"),
        t("prohibited3"),
        t("prohibited4"),
        t("prohibited5"),
        t("prohibited6")
    ];

    return (
        <div className="home-page">

            {/* NAVBAR */}
            <nav className="home-navbar">
                <div className="home-logo">
                    <span className="logo-icon">♻</span>
                    <span>{t("appName")}</span>
                </div>

                <div className="home-nav-links">
                    <a href="#home">{t("home")}</a>
                    <a href="#about">{t("about")}</a>
                    <a href="#waste-types">{t("wasteTitle")}</a>
                    <a href="#rules">{t("rulesTitle")}</a>
                    <a href="#how-it-works">{t("howItWorks")}</a>
                    <a href="#awareness">{t("videos")}</a>
                    <a href="#gallery">{t("gallery")}</a>
                </div>

                <LanguageSelector />
            </nav>

            {/* HERO */}
            <section className="hero-section" id="home">
                <div className="hero-content">
                    <span className="hero-tag">
                        🌱 {t("heroTag")}
                    </span>

                    <h1>
                        {t("heroTitle")}
                        <span> CleanCity</span>
                    </h1>

                    <p>{t("heroDescription")}</p>

                    <div className="hero-buttons">
                        <button
                            className="citizen-btn"
                            onClick={() => navigate("/citizen")}
                        >
                            👤 {t("citizenPortal")}
                        </button>

                        <button
                            className="admin-btn"
                            onClick={() => navigate("/admin-login")}
                        >
                            🛡 {t("adminPortal")}
                        </button>
                    </div>

                    <div className="hero-note">
                        ✨ {t("cleanCityMessage")}
                    </div>
                </div>

                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1000"
                        alt="Clean green city"
                    />

                    <div className="floating-card">
                        <span>🌍</span>
                        <div>
                            <strong>{t("goGreen")}</strong>
                            <small>{t("keepCityClean")}</small>
                        </div>
                    </div>
                </div>
            </section>

            {/* CITIZEN AND ADMIN PORTALS */}
            <section className="portal-section">
                <div className="section-heading">
                    <span>{t("getStarted")}</span>
                    <h2>{t("choosePortal")}</h2>
                    <p>{t("selectPortal")}</p>
                </div>

                <div className="portal-cards">
                    <div className="portal-card citizen-card">
                        <div className="portal-icon">👨‍👩‍👧‍👦</div>
                        <h3>{t("citizenPortal")}</h3>
                        <p>{t("citizenDescription")}</p>
                        <button onClick={() => navigate("/citizen")}>
                            {t("reportGarbageButton")} →
                        </button>
                    </div>

                    <div className="portal-card admin-card">
                        <div className="portal-icon">🛡️</div>
                        <h3>{t("adminPortal")}</h3>
                        <p>{t("adminDescription")}</p>
                        <button onClick={() => navigate("/admin-login")}>
                            {t("adminLogin")} →
                        </button>
                    </div>
                </div>
            </section>

            {/* ABOUT */}
            <section className="about-section" id="about">
                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=900"
                        alt="Waste recycling"
                    />
                </div>

                <div className="about-content">
                    <span className="section-label">
                        {t("aboutLabel")}
                    </span>

                    <h2>{t("aboutTitle")}</h2>
                    <p>{t("aboutText1")}</p>
                    <p>{t("aboutText2")}</p>
                </div>
            </section>

            {/* FOUR TYPES OF WASTE */}
            <section
                id="waste-types"
                style={{ padding: "65px 5%", background: "#f4faf6" }}
            >
                <div style={sectionTitle}>
                    <span style={{ color: "#159957", fontWeight: "bold" }}>
                        {t("wasteTitle")}
                    </span>
                    <h2 style={{ color: "#164b32", fontSize: "32px" }}>
                        {t("segregationTitle")}
                    </h2>
                    <p>{t("wasteDescription")}</p>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
                        gap: "22px"
                    }}
                >
                    {wasteTypes.map((waste, index) => (
                        <div
                            key={index}
                            style={{ ...cardStyle, overflow: "hidden", padding: 0 }}
                        >
                            <img
                                src={waste.image}
                                alt={waste.title}
                                style={{
                                    width: "100%",
                                    height: "175px",
                                    objectFit: "cover"
                                }}
                                loading="lazy"
                            />

                            <div style={{ padding: "20px" }}>
                                <div
                                    style={{
                                        background: waste.color,
                                        width: "48px",
                                        height: "48px",
                                        borderRadius: "14px",
                                        display: "grid",
                                        placeItems: "center",
                                        fontSize: "25px"
                                    }}
                                >
                                    {waste.icon}
                                </div>

                                <h3 style={{ color: "#176b43" }}>
                                    {waste.title}
                                </h3>

                                <p>{waste.description}</p>

                                <p style={{ color: "#16834c", fontSize: "14px" }}>
                                    <strong>{t("whatToDo")}</strong> {waste.instruction}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* RULES AND REGULATIONS */}
            <section
                id="rules"
                style={{ padding: "70px 5%", background: "#ffffff" }}
            >
                <div style={sectionTitle}>
                    <span style={{ color: "#159957", fontWeight: "bold" }}>
                        {t("governmentGuidelines")}
                    </span>

                    <h2 style={{ color: "#164b32", fontSize: "32px" }}>
                        {t("rulesTitle")}
                    </h2>

                    <p>{t("rulesDescription")}</p>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
                        gap: "20px"
                    }}
                >
                    {regulations.map((rule, index) => (
                        <div
                            key={index}
                            style={{ ...cardStyle, borderTop: "4px solid #159957" }}
                        >
                            <div style={{ fontSize: "32px" }}>
                                {rule.icon}
                            </div>

                            <h3 style={{ color: "#176b43" }}>
                                {rule.title}
                            </h3>

                            <p style={{ color: "#555", lineHeight: "1.7" }}>
                                {rule.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* MULTILINGUAL PENALTIES */}
                <div
                    style={{
                        marginTop: "45px",
                        padding: "30px",
                        borderRadius: "20px",
                        background: "linear-gradient(135deg,#e6f8ed,#f4fff7)",
                        border: "1px solid #ccebd7"
                    }}
                >
                    <h2 style={{ color: "#176b43", marginBottom: "20px" }}>
                        ⚖️ {t("penaltiesTitle")}
                    </h2>

                    <p style={{ lineHeight: "1.8", color: "#444" }}>
                        {t("penaltiesIntro")}
                    </p>

                    <h3 style={{ color: "#176b43" }}>
                        🚯 {t("prohibitedActivities")}
                    </h3>

                    <ul style={{ lineHeight: "2", color: "#444" }}>
                        {prohibitedActivities.map((activity, index) => (
                            <li key={index}>{activity}</li>
                        ))}
                    </ul>

                    <h3 style={{ color: "#176b43", marginTop: "25px" }}>
                        💰 {t("statutoryPenalties")}
                    </h3>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                            gap: "18px",
                            margin: "20px 0"
                        }}
                    >
                        <div
                            style={{
                                background: "#ffffff",
                                padding: "22px",
                                borderRadius: "15px",
                                textAlign: "center",
                                boxShadow: "0 5px 15px rgba(0,0,0,0.06)"
                            }}
                        >
                            <h2 style={{ color: "#159957", fontSize: "32px" }}>
                                ₹25,000
                            </h2>

                            <strong>{t("maximumPenalty")}</strong>

                            <p style={{ color: "#666", fontSize: "14px" }}>
                                {t("maximumPenaltyDescription")}
                            </p>
                        </div>

                        <div
                            style={{
                                background: "#ffffff",
                                padding: "22px",
                                borderRadius: "15px",
                                textAlign: "center",
                                boxShadow: "0 5px 15px rgba(0,0,0,0.06)"
                            }}
                        >
                            <h2 style={{ color: "#d97706", fontSize: "32px" }}>
                                ₹1,000/day
                            </h2>

                            <strong>{t("continuingPenalty")}</strong>

                            <p style={{ color: "#666", fontSize: "14px" }}>
                                {t("continuingPenaltyDescription")}
                            </p>
                        </div>
                    </div>

                    <div
                        style={{
                            background: "#fff8e8",
                            borderLeft: "5px solid #e5a000",
                            padding: "18px",
                            borderRadius: "10px",
                            marginTop: "20px"
                        }}
                    >
                        <strong style={{ color: "#8a5a00" }}>
                            ⚠️ {t("legalNote")}
                        </strong>

                        <p style={{ color: "#66532d", lineHeight: "1.8", marginTop: "8px" }}>
                            {t("legalNoteDescription")}
                        </p>
                    </div>

                    <p style={{ fontSize: "13px", color: "#53675b", marginTop: "20px" }}>
                        <strong>{t("legalReferences")}</strong> {t("legalReferencesDescription")}
                    </p>
                </div>

                <div style={{ marginTop: "22px", textAlign: "center" }}>
                    <a
                        href="https://cpcb.nic.in/"
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: "#13884e", fontWeight: "bold" }}
                    >
                        {t("cpcbLink")} →
                    </a>
                </div>
            </section>

            {/* 2D AND 3D AWARENESS */}
            <section
                style={{
                    padding: "70px 5%",
                    background: "#edf8f1",
                    overflow: "hidden"
                }}
            >
                <div style={sectionTitle}>
                    <span style={{ color: "#159957", fontWeight: "bold" }}>
                        {t("visualLearning")}
                    </span>

                    <h2 style={{ color: "#164b32", fontSize: "32px" }}>
                        {t("awarenessVisualTitle")}
                    </h2>

                    <p>{t("awarenessVisualDescription")}</p>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
                        gap: "28px"
                    }}
                >
                    {visualCards.map((item, index) => (
                        <div
                            key={index}
                            style={{
                                background: item.color,
                                borderRadius: "20px",
                                padding: "30px 20px",
                                textAlign: "center",
                                boxShadow: "0 12px 20px rgba(0,0,0,0.08)",
                                transform: "perspective(700px) rotateX(2deg)",
                                transition: "transform 0.3s ease"
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform =
                                    "perspective(700px) rotateX(0deg) translateY(-8px)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform =
                                    "perspective(700px) rotateX(2deg)";
                            }}
                        >
                            <div
                                style={{
                                    fontSize: "65px",
                                    filter: "drop-shadow(0 8px 5px rgba(0,0,0,0.15))"
                                }}
                            >
                                {item.icon}
                            </div>

                            <h3 style={{ color: "#164b32" }}>
                                {item.title}
                            </h3>

                            <p>{item.detail}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="how-section" id="how-it-works">
                <div className="section-heading">
                    <span>{t("processLabel")}</span>
                    <h2>{t("processTitle")}</h2>
                    <p>{t("processDescription")}</p>
                </div>

                <div className="steps-container">
                    {steps.map((step, index) => (
                        <div className="step-card" key={index}>
                            <div className="step-icon">{step.icon}</div>
                            <span>{t("stepLabel")} 0{index + 1}</span>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* AWARENESS VIDEOS */}
            <section className="awareness-section" id="awareness">
                <div className="section-heading">
                    <span>{t("awareness")}</span>
                    <h2>{t("videoTitle")}</h2>
                    <p>{t("videoDescription")}</p>
                </div>

                <div className="video-container">
                    <div className="video-card">
                        <div className="video-heading">
                            <span>♻️</span>
                            <div>
                                <h3>{t("video1")}</h3>
                                <p>{t("video1Description")}</p>
                            </div>
                        </div>

                        <div className="video-player">
                            <iframe
                                src="https://www.youtube-nocookie.com/embed/tKca8Yn4zzk"
                                title="UGC India - Know Your Bins"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            ></iframe>
                        </div>

                        <p className="video-description">
                            {t("video1Description")}
                        </p>
                    </div>

                    <div className="video-card">
                        <div className="video-heading">
                            <span>🌱</span>
                            <div>
                                <h3>{t("video2")}</h3>
                                <p>{t("video2Description")}</p>
                            </div>
                        </div>

                        <div className="video-player">
                            <iframe
                                src="https://www.youtube-nocookie.com/embed/YSQiAfU8pyU"
                                title="Swachh Bharat Urban - Waste Segregation"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            ></iframe>
                        </div>

                        <p className="video-description">
                            {t("video2Description")}
                        </p>
                    </div>
                </div>
            </section>

            {/* GALLERY */}
            <section className="gallery-section" id="gallery">
                <div className="section-heading">
                    <span>{t("environment")}</span>
                    <h2>{t("galleryTitle")}</h2>
                    <p>{t("galleryDescription")}</p>
                </div>

                <div className="gallery-grid">
                    <img
                        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600"
                        alt="Green forest"
                    />
                    <img
                        src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600"
                        alt="Green mountains"
                    />
                    <img
                        src="https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600"
                        alt="Clean water"
                    />
                    <img
                        src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600"
                        alt="Green environment"
                    />
                </div>
            </section>

            {/* FOOTER */}
            <footer className="home-footer">
                <h2>♻ {t("appName")}</h2>
                <p>{t("footerMessage")}</p>
                <p>{t("footerCopyright")}</p>
            </footer>

        </div>
    );
}

export default Home;
