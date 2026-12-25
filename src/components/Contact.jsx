import { CONTACT, BRAND } from "../data.js";
import "./Contact.css";

const ICONS = {
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  insta: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" />
    </>
  ),
  web: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>
  ),
};
// Pick the icon from the link itself
const kind = (h) =>
  h.startsWith("tel:") || h.includes("wa.me")
    ? "phone"
    : h.startsWith("mailto:")
      ? "mail"
      : h.includes("instagram")
        ? "insta"
        : "web";

export default function Contact() {
  return (
    <section className="ct" id="contact">
      <div className="wrap ct-box">
        <div className="ct-intro rv">
          <h2>Contact Us</h2>
          <p>Tell us about your event.</p>
          <img className="ct-logo" src={BRAND.logo} alt={BRAND.name} />
        </div>
        <div className="ct-list">
          {CONTACT.map(([l, v, h]) => (
            <a
              key={l}
              href={h}
              className="rv"
              {...(h.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              <i>
                <svg
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {ICONS[kind(h)]}
                </svg>
              </i>
              <span>
                <small>{l}</small>
                {v}
              </span>
              <b aria-hidden="true">↗</b>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
