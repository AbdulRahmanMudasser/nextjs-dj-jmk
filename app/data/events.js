

export const eventsData = [
  {
    id: 1,
    title: "JMK Leadership Summit 2024",
    date: "2024-03-15",
    category: "Conferences",
    image: "/book1.jpg", // ✅ Public folder reference
    description: "Join industry leaders and emerging professionals for a transformative day of learning and networking.",
    details: "Our annual Leadership Summit brings together thought leaders, successful entrepreneurs, and change-makers for an inspiring day of keynote speeches, interactive workshops, and meaningful networking opportunities. Topics include leadership development, innovation strategies, and community impact. Breakfast, lunch, and networking sessions included.",
    slug: "leadership-summit-2024"
  },
  {
    id: 2,
    title: "Academic Excellence Awards Ceremony",
    date: "2024-04-22",
    category: "Graduation & Ceremonies",
    image: "/book1.jpg", // ✅ Public folder reference
    description: "Celebrating outstanding academic achievements and recognizing exceptional student accomplishments.",
    details: "Join us for an elegant evening celebrating our students' remarkable academic achievements. The ceremony will feature awards presentations, inspiring speeches from distinguished guests, and recognition of scholarship recipients. This formal event honors dedication, perseverance, and academic excellence across all disciplines.",
    slug: "academic-excellence-awards-2024"
  },
  {
    id: 3,
    title: "Community Outreach Initiative",
    date: "2024-02-28",
    category: "Community Programs",
    image: "/book1.jpg", // ✅ Public folder reference
    description: "Making a difference together through volunteer work and community engagement activities.",
    details: "Our monthly community outreach program focuses on giving back to the local community through various volunteer activities including educational tutoring, environmental cleanup projects, and support for local charities. Participants gain valuable experience while making meaningful contributions to society.",
    slug: "community-outreach-february-2024"
  },
  {
    id: 4,
    title: "Innovation Challenge Competition",
    date: "2024-05-10",
    category: "Competitions",
    image: "/book1.jpg", // ✅ Public folder reference
    description: "Showcase your creative solutions to real-world problems in this exciting competition.",
    details: "Teams of students compete to develop innovative solutions to pressing global challenges in areas such as sustainability, technology, and social impact. Participants present their ideas to a panel of industry experts, with winning teams receiving scholarships, mentorship opportunities, and funding to develop their concepts further.",
    slug: "innovation-challenge-2024"
  },
  {
    id: 5,
    title: "Professional Development Workshop Series",
    date: "2024-03-08",
    category: "Conferences",
    image: "/book1.jpg", // ✅ Public folder reference
    description: "Enhance your career skills with expert-led workshops covering essential professional competencies.",
    details: "A comprehensive workshop series covering resume writing, interview skills, networking strategies, and personal branding. Industry professionals share insights on career advancement, workplace communication, and building professional relationships. Interactive sessions with practical exercises and personalized feedback.",
    slug: "professional-development-march-2024"
  },
  {
    id: 6,
    title: "Spring Graduation Ceremony",
    date: "2024-06-15",
    category: "Graduation & Ceremonies",
    image: "/book1.jpg", // ✅ Public folder reference
    description: "Celebrating our graduates as they embark on their next chapter of success and achievement.",
    details: "A momentous celebration of academic achievement and personal growth. The ceremony features inspiring commencement addresses, degree conferrals, and recognition of outstanding graduates. Families and friends gather to honor the dedication and hard work of our graduating class as they prepare for their future endeavors.",
    slug: "spring-graduation-2024"
  },
  {
    id: 7,
    title: "Tech Skills Bootcamp Competition",
    date: "2024-04-05",
    category: "Competitions",
    image: "/book1.jpg", // ✅ Public folder reference
    description: "Intense coding competition testing programming skills and problem-solving abilities.",
    details: "A high-energy programming competition where participants solve complex coding challenges within time constraints. Categories include web development, mobile applications, and algorithm design. Winners receive tech internship opportunities, coding bootcamp scholarships, and recognition from leading technology companies.",
    slug: "tech-skills-bootcamp-2024"
  },
  {
    id: 8,
    title: "Mentorship Program Launch",
    date: "2024-03-20",
    category: "Community Programs",
    image: "/book1.jpg", // ✅ Public folder reference
    description: "Connecting experienced professionals with emerging talent through structured mentorship.",
    details: "Launch event for our comprehensive mentorship program pairing students with industry professionals. The program includes monthly one-on-one meetings, group networking events, and career development workshops. Mentors provide guidance on career planning, skill development, and professional growth opportunities.",
    slug: "mentorship-program-launch-2024"
  }
];

export const categories = ["All", "Conferences", "Competitions", "Community Programs", "Graduation & Ceremonies"];

export const getUpcomingEvents = () => {
  const today = new Date();
  return eventsData.filter(event => new Date(event.date) >= today);
};

export const getPastEvents = () => {
  const today = new Date();
  return eventsData.filter(event => new Date(event.date) < today);
};

export const getEventsByCategory = (category) => {
  if (category === "All") return eventsData;
  return eventsData.filter(event => event.category === category);
};

export const getFeaturedEvent = () => {
  const upcomingEvents = getUpcomingEvents();
  return upcomingEvents.length > 0 ? upcomingEvents[0] : eventsData[0];
};