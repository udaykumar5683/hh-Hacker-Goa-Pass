import React, { useRef, useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    role: "",
    location: "",
    hashtag: "#FRAMINGGOA",
    profileImage: "",
  });
  const [generated, setGenerated] = useState(false);
  const posterRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        profileImage: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const generatePoster = () => {
    if (!form.name.trim() || !form.role.trim()) {
      alert("Please enter your name and role.");
      return;
    }

    setGenerated(true);

    setTimeout(() => {
      document
        .getElementById("poster-section")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
    }, 100);
  };

  const downloadPoster = async () => {
    if (!posterRef.current) return;

    try {
      const html2canvas = (await import("html2canvas")).default;

      const canvas = await html2canvas(posterRef.current, {
        scale: 3,
        useCORS: true,
        backgroundColor: "#f7edda",
      });

      const link = document.createElement("a");

      link.download = `${form.name
        .trim()
        .replace(/\s+/g, "-")
        .toLowerCase()}-goa-pass.png`;

      link.href = canvas.toDataURL("image/png");

      link.click();
    } catch (error) {
      console.error("Download error:", error);

      alert(
        "Unable to download the poster. Make sure html2canvas is installed."
      );
    }
  };

  const shareToX = () => {
    const cleanName = form.name.trim();

    const text = `Just built my Goa Hacker House pass 🌴💻

${cleanName}
${form.role}

Build. Ship. Repeat. 🚀

${form.hashtag}`;

    const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      text
    )}`;

    window.open(
      xUrl,
      "_blank",
      "noopener,noreferrer,width=700,height=650"
    );
  };

  const generateAnother = () => {
    setGenerated(false);

    setForm({
      name: "",
      role: "",
      location: "",
      hashtag: "#FRAMINGGOA",
      profileImage: "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="app">

      <header className="navbar">
        <div className="nav-logo">
          <span className="logo-palm">🌴</span>
          <span>HACKER GOA</span>
        </div>

        <div className="nav-tag">
          HH GOA 2026
        </div>
      </header>

      {!generated && (
        <main className="landing">

          <section className="hero">

            <div className="hero-decoration hero-sun"></div>

            <div className="hero-content">

              <div className="small-badge">
                GOA • INDIA • 2026
              </div>

              <h1>
                Build Your
                <span> Goa Hacker </span>
                Pass
              </h1>

              <p className="hero-description">
                Create your own Goa-inspired Hacker House identity
                card and share your builder energy with the world.
              </p>

              <div className="hero-points">
                <div>
                  <span>⚡</span>
                  Build
                </div>

                <div>
                  <span>🚀</span>
                  Ship
                </div>

                <div>
                  <span>🔁</span>
                  Repeat
                </div>
              </div>

              <button
                className="start-button"
                onClick={() =>
                  document
                    .getElementById("generator")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
              >
                CREATE MY PASS
                <span>→</span>
              </button>

            </div>

            <div className="hero-art">

              <div className="hero-card">

                <div className="mini-stamp">
                  GOA
                  <small>INDIA</small>
                </div>

                <div className="mini-title">
                  HACKER
                  <strong>गोवा</strong>
                  HOUSE
                </div>

                <div className="mini-sun"></div>

                <div className="mini-palm">
                  🌴
                </div>

                <div className="mini-wave">
                  ≋ ≋ ≋
                </div>

              </div>

            </div>

          </section>

          <section
            className="generator-section"
            id="generator"
          >

            <div className="section-heading">
              <span>01</span>
              <div>
                <p>MAKE IT YOURS</p>
                <h2>Create Your Pass</h2>
              </div>
            </div>

            <div className="generator-grid">

              <div className="form-card">

                <div className="input-group">
                  <label>Your Name</label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />
                </div>

                <div className="input-group">
                  <label>Your Role</label>

                  <input
                    type="text"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    placeholder="FULL STACK DEVELOPER"
                  />
                </div>

                <div className="input-group">
                  <label>Location</label>

                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="GOA, INDIA"
                  />
                </div>

                <div className="input-group">
                  <label>Profile Photo</label>

                  <div className="file-input">

                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImage}
                    />

                    <span>
                      {form.profileImage
                        ? "✓ Photo selected"
                        : "Choose profile photo"}
                    </span>

                  </div>
                </div>

                <button
                  className="generate-button"
                  onClick={generatePoster}
                >
                  GENERATE MY PASS
                  <span>✦</span>
                </button>

              </div>

              <div className="preview-card">

                <p className="preview-label">
                  LIVE PREVIEW
                </p>

                <div className="preview-poster">

                  <div className="preview-stamp">
                    GOA
                    <small>INDIA</small>
                  </div>

                  <div className="preview-heading">
                    HACKER
                    <b>गोवा</b>
                    HOUSE
                  </div>

                  <div className="preview-photo">
                    {form.profileImage ? (
                      <img
                        src={form.profileImage}
                        alt="Profile"
                      />
                    ) : (
                      <span>👤</span>
                    )}
                  </div>

                  <div className="preview-name">
                    {form.name || "YOUR NAME"}
                  </div>

                  <div className="preview-role">
                    {form.role || "YOUR ROLE"}
                  </div>

                  <div className="preview-palm">
                    🌴
                  </div>

                  <div className="preview-wave">
                    ~ ~ ~ ~ ~
                  </div>

                </div>

              </div>

            </div>

          </section>

        </main>
      )}

      {generated && (
        <main className="result-page">

          <div className="result-header">

            <div>
              <span>YOUR PASS IS READY</span>

              <h1>
                Welcome to
                <strong> Goa.</strong>
              </h1>
            </div>

            <div className="result-decoration">
              🌴
            </div>

          </div>

          <section
            className="poster-wrapper"
            id="poster-section"
          >

            <div
              className="poster"
              ref={posterRef}
            >

              <div className="poster-top-pattern">
                <span>≋ ≋ ≋</span>
                <span>✦</span>
                <span>≋ ≋ ≋</span>
              </div>

              <div className="poster-top">

                <div className="goa-postmark">

                  <div className="postmark-text">
                    GOA
                  </div>

                  <div className="postmark-india">
                    INDIA
                  </div>

                  <div className="postmark-wave">
                    ≋ ≋
                  </div>

                </div>

                <div className="event-tag">

                  <span>✦</span>

                  <strong>
                    HH
                    <br />
                    GOA
                  </strong>

                  <small>
                    2026
                  </small>

                </div>

                <div className="build-stamp">

                  <span>BUILD IN GOA</span>

                  <div>
                    🌴
                  </div>

                  <span>
                    SHIP FROM PARADISE
                  </span>

                </div>

              </div>

              <div className="poster-main-title">

                <span>HACKER</span>

                <strong>
                  गोवा
                </strong>

                <span>HOUSE</span>

              </div>

              <div className="subtitle-line">
                BUILD • SHIP • REPEAT
              </div>

              <div className="poster-star star-one">
                ✦
              </div>

              <div className="poster-star star-two">
                ✧
              </div>

              <div className="poster-bird bird-one">
                ︵︵
              </div>

              <div className="poster-bird bird-two">
                ︵︵
              </div>

              <div className="profile-area">

                <div className="profile-ring">

                  {form.profileImage ? (
                    <img
                      src={form.profileImage}
                      alt={form.name}
                    />
                  ) : (
                    <div className="profile-placeholder">
                      👤
                    </div>
                  )}

                </div>

                <div className="photo-sparkle">
                  ✦
                </div>

              </div>

              <div className="direction-sign">

                <div className="sign-item yellow">
                  BUILD
                </div>

                <div className="sign-item pink">
                  SHIP
                </div>

                <div className="sign-item green">
                  REPEAT
                </div>

              </div>

              <div className="goa-house">

                <div className="house-roof"></div>

                <div className="house-body">

                  <div className="house-window"></div>
                  <div className="house-window"></div>

                  <div className="house-door"></div>

                </div>

                <div className="house-wheel">
                  🛵
                </div>

              </div>

              <div className="poster-palm palm-left">
                🌴
              </div>

              <div className="poster-palm palm-right">
                🌴
              </div>

              <div className="poster-name">
                {form.name}
              </div>

              <div className="poster-role">
                <span>⚡</span>

                {form.role}

                <span>⚡</span>
              </div>

              <div className="poster-info">

                <div className="info-column">

                  <div className="info-title">
                    BUILDER CLASS
                  </div>

                  <div className="info-big">
                    TERMINAL
                    <br />
                    WIZARD
                  </div>

                  <div className="fake-qr">
                    <div>▦</div>
                    <div>▦</div>
                    <div>▦</div>
                    <div>▦</div>
                  </div>

                </div>

                <div className="info-column beach-column">

                  <div className="info-title">
                    BEACH BAG
                  </div>

                  <div className="beach-item">
                    🥥
                    <span>COCONUT</span>
                  </div>

                  <div className="beach-item">
                    💻
                    <span>VS CODE</span>
                  </div>

                  <div className="beach-item">
                    🎧
                    <span>LO-FI BEATS</span>
                  </div>

                  <div className="sunset">
                    <div className="sun"></div>
                    <div className="ocean">
                      ≋ ≋ ≋ ≋
                    </div>
                  </div>

                </div>

                <div className="info-column">

                  <div className="info-title">
                    CURRENTLY SHIPPING
                  </div>

                  <div className="shipping-text">
                    BUILDING
                    <br />
                    THE FUTURE
                  </div>

                  <div className="shipping-wave">
                    ~ ~ ~ ~ ~
                  </div>

                  <div className="location-display">
                    📍 {form.location}
                  </div>

                </div>

              </div>

              <div className="poster-footer">

                <span>
                  ✦
                </span>

                {form.hashtag}

                <span>
                  ✦
                </span>

              </div>

              <div className="poster-bottom-wave">
                ≋ ≋ ≋ ≋ ≋ ≋ ≋
              </div>

            </div>

          </section>

          <section className="action-section">

            <button
              className="action-button download"
              onClick={downloadPoster}
            >
              <span>⇩</span>
              Download Pass
            </button>

            <button
              className="action-button share"
              onClick={shareToX}
            >
              <span className="x-icon">𝕏</span>
              Share to X
            </button>

            <button
              className="action-button another"
              onClick={generateAnother}
            >
              <span>↻</span>
              Generate Another Pass
            </button>

          </section>

          <p className="share-note">
            Your X post will open with a ready-to-share caption.
          </p>

        </main>
      )}

      <footer className="site-footer">

        <div>
          🌴 HACKER GOA
        </div>

        <p>
          Build something worth shipping.
        </p>

        <a
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          𝕏 @HackerGoa
        </a>

      </footer>

    </div>
  );
}

export default App;