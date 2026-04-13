import { IoMdArrowForward } from "react-icons/io";

const pages = [
  { title: "About Us", desc: "Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education." },
  { title: "Academics", desc: "Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development." },
  { title: "Student Life", desc: "Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable." },
  { title: "Admissions", desc: "Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces." },
];

const Pages=()=> {
  return (
    <section className="pages container">
      <span className="section-tag">Explore More</span>
      <h2>Navigate through our Pages</h2>
      <p className="sub">Your gateway to discovering a wealth of valuable information about our kindergarten school. Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school</p>
      <div className="pages-grid">
        {pages.map((p, i) => (
          <div key={i} className="page-card">
            <h3>{p.title}</h3>
            <div className="page-divider">
              <span className="dot" />
              {[...Array(6)].map((_, i) => (
                <span key={i} className="dash-block" />
              ))}
              <span className="dot" />
            </div>
            <p>{p.desc}</p>
            <button className="learn-btn">Learn More <IoMdArrowForward className="arrow-bttn" /></button>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Pages;
