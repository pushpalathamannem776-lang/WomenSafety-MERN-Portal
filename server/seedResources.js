
// Load environment variables before connecting to MongoDB
require("dotenv").config({
  path: require("path").join(__dirname, ".env")
});

const connectDB = require("./config/db");
const Resource = require("./models/Resource");

const resources = [
  {
    title: "Women's Legal Rights",
    category: "Women's Rights",
    icon: "⚖️",
    description: "Learn about women's legal rights and protections in India.",
    fullDescription: "Women in India are protected by various laws that promote equality, safety, dignity and justice.",
    eligibility: "Information is useful for all women in India.",
    benefits: [
      "Protection against discrimination",
      "Equal rights and opportunities",
      "Legal support and awareness",
      "Protection against harassment"
    ],
    link: "https://www.ncw.gov.in/"
  },
  {
    title: "Domestic Violence Protection",
    category: "Women's Rights",
    icon: "🛡️",
    description: "Information about legal protection against domestic violence.",
    fullDescription: "The Protection of Women from Domestic Violence Act, 2005 provides legal protection to women facing domestic violence.",
    eligibility: "Women facing domestic violence can seek protection under the law.",
    benefits: [
      "Protection orders",
      "Residence rights",
      "Monetary relief",
      "Legal assistance"
    ],
    link: "https://www.indiacode.nic.in/"
  },
  {
    title: "Beti Bachao Beti Padhao",
    category: "Government Schemes",
    icon: "🎓",
    description: "A government initiative supporting girls' education.",
    fullDescription: "Beti Bachao Beti Padhao promotes the protection, education and empowerment of girls.",
    eligibility: "The initiative supports girls and communities across India.",
    benefits: [
      "Awareness about girl child rights",
      "Promotes girls' education",
      "Encourages gender equality",
      "Supports community participation"
    ],
    link: "https://wcd.gov.in/"
  },
  {
    title: "Sukanya Samriddhi Yojana",
    category: "Government Schemes",
    icon: "💰",
    description: "A savings scheme for the future of girl children.",
    fullDescription: "Sukanya Samriddhi Yojana is a government-backed savings scheme for the financial future of a girl child.",
    eligibility: "Generally, an account can be opened by a parent or guardian for a girl child below 10 years of age, subject to scheme rules.",
    benefits: [
      "Long-term savings",
      "Government-backed scheme",
      "Tax benefits subject to applicable rules",
      "Financial planning for a girl child"
    ],
    link: "https://www.indiapost.gov.in/"
  },
  {
    title: "Women Helpline",
    category: "Helplines",
    icon: "📞",
    description: "Call 181 for women's assistance and support.",
    fullDescription: "The Women Helpline provides assistance and information to women facing difficult situations.",
    eligibility: "Women seeking assistance can contact the helpline.",
    benefits: [
      "Emergency support guidance",
      "Information about available services",
      "Referral to support services",
      "Assistance for women in distress"
    ],
    phone: "181",
    link: "https://wcd.gov.in/"
  },
  {
    title: "Emergency Helpline",
    category: "Helplines",
    icon: "🚨",
    description: "Call 112 for emergency assistance in India.",
    fullDescription: "112 is India's single emergency response number for urgent assistance.",
    eligibility: "Anyone facing an emergency can contact 112.",
    benefits: [
      "Emergency response assistance",
      "Police assistance",
      "Fire and rescue assistance",
      "Medical emergency assistance"
    ],
    phone: "112",
    link: "https://112.gov.in/"
  },
  {
    title: "National Commission for Women",
    category: "Support Organizations",
    icon: "🤝",
    description: "An organization that works to protect women's rights.",
    fullDescription: "The National Commission for Women works to protect and promote women's rights in India.",
    eligibility: "Women can approach the commission regarding eligible complaints and concerns.",
    benefits: [
      "Complaint support",
      "Women's rights awareness",
      "Legal awareness",
      "Support for women's empowerment"
    ],
    link: "https://www.ncw.gov.in/"
  },
  {
    title: "One Stop Centre",
    category: "Support Organizations",
    icon: "🏥",
    description: "Provides support to women affected by violence.",
    fullDescription: "One Stop Centres provide integrated support to women affected by violence.",
    eligibility: "Women affected by violence can seek assistance.",
    benefits: [
      "Medical assistance",
      "Police facilitation",
      "Legal aid",
      "Counselling and temporary shelter as available"
    ],
    link: "https://wcd.gov.in/"
  }
];

const seedResources = async () => {
  try {
    await connectDB();

    for (const resource of resources) {
      await Resource.updateOne(
        { title: resource.title },
        { $set: resource },
        { upsert: true }
      );
    }

    console.log("Resources added successfully!");
    console.log(`${resources.length} resources processed.`);

    process.exit(0);
  } catch (error) {
    console.error("Error adding resources:", error.message);
    process.exit(1);
  }
};

seedResources();

