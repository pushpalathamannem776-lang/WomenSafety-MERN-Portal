
import "./EmergencyHelp.css";

const emergencyContacts = [
  {
    title: "Women Helpline",
    number: "181",
    description: "24-hour support and information for women in distress.",
    icon: "👩",
    color: "pink"
  },
  {
    title: "Emergency Response",
    number: "112",
    description: "Police, fire and ambulance emergency assistance.",
    icon: "🚨",
    color: "red"
  },
  {
    title: "Child Helpline",
    number: "1098",
    description: "Support for children in need of care and protection.",
    icon: "👧",
    color: "purple"
  },
  {
    title: "Cyber Crime Helpline",
    number: "1930",
    description: "Report cyber financial fraud and related cybercrime.",
    icon: "💻",
    color: "blue"
  }
];

function EmergencyHelp() {
  return (
    <section className="emergency-section" id="emergency">

      <h2>Emergency Help Center</h2>

      <p className="emergency-intro">
        You are not alone. Find important support services
        and contact the appropriate helpline.
      </p>

      <div className="emergency-container">

        {emergencyContacts.map((contact, index) => (
          <div
            className={`emergency-card ${contact.color}`}
            key={index}
          >
            <div className="emergency-icon">
              {contact.icon}
            </div>

            <h3>{contact.title}</h3>

            <h2>{contact.number}</h2>

            <p>{contact.description}</p>

            <a
              href={`tel:${contact.number}`}
              className="call-button"
            >
              📞 Call Now
            </a>
          </div>
        ))}

      </div>

      <div className="safety-guidance">

        <h3>Important Safety Guidelines</h3>

        <ul>
          <li>If you are in immediate danger, call 112.</li>
          <li>Move to a safe public place if possible.</li>
          <li>Contact someone you trust.</li>
          <li>Keep important emergency contacts accessible.</li>
          <li>Save evidence of threats or harassment when safe to do so.</li>
        </ul>

      </div>

      <div className="emergency-note">
        <h3>Remember ❤️</h3>
        <p>
          Asking for help is a sign of courage.
          Your safety and well-being matter.
        </p>
      </div>

    </section>
  );
}

export default EmergencyHelp;
