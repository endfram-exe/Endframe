import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function EndFramePortfolio() {
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState('');

  const fullText = 'MOTION GRAPHICS • VIDEO EDITOR • ANIME VISUALS';

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let i = 0;

    const typing = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;

      if (i > fullText.length) {
        clearInterval(typing);
      }
    }, 70);

    return () => clearInterval(typing);
  }, []);

  if (loading) {
    return (
      <div className="loader-screen">
        <div className="loader-circle"></div>
        <h1>ENDFRAME</h1>
        <p>LOADING VISUAL EXPERIENCE</p>

        <style>{styles}</style>
      </div>
    );
  }

  return (
    <>
      <style>{styles}</style>

      <div className="particles"></div>

      <nav className="navbar">
        <h1 className="logo">ENDFRAME</h1>

        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#projects">PROJECTS</a>
          <a href="#reels">REELS</a>
          <a href="#skills">SKILLS</a>
          <a href="#contact">CONTACT</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="video-bg"
          src="https://cdn.coverr.co/videos/coverr-red-neon-lights-1562454478657?download=1080p"
        ></video>

        <div className="overlay"></div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-content"
        >
          <p className="tag">END FRAME.EXE</p>

          <h1>
            CINEMATIC <span>ANIME</span>
            <br />
            VISUAL EXPERIENCES
          </h1>

          <h2>{text}</h2>

          <p className="hero-desc">
            Creating emotionally intense edits, cinematic motion graphics,
            anime visuals, transitions, reels, and premium digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              VIEW WORK
            </a>

            <a href="#contact" className="secondary-btn">
              CONTACT
            </a>
          </div>
        </motion.div>
      </section>

      <section className="section" id="projects">
        <div className="section-header">
          <p>FEATURED</p>
          <h2>PROJECT SHOWCASE</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              whileHover={{ y: -15, rotateX: 4, rotateY: 4 }}
              transition={{ duration: 0.4 }}
              className="project-card"
              key={index}
            >
              <div className="project-image">
                <img src={project.image} alt="project" />
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section reels-section" id="reels">
        <div className="section-header">
          <p>INSTAGRAM</p>
          <h2>REELS EXPERIENCE</h2>
        </div>

        <div className="reels-grid">
          {reels.map((reel, index) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="reel-card"
              key={index}
            >
              <img src={reel} alt="reel" />
              <div className="reel-overlay">
                <p>@endframe.exe</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-header">
          <p>SKILLS</p>
          <h2>CREATIVE STACK</h2>
        </div>

        <div className="skills-container">
          {skills.map((skill, index) => (
            <div className="skill" key={index}>
              <div className="skill-top">
                <h3>{skill.name}</h3>
                <span>{skill.level}%</span>
              </div>

              <div className="progress-bar">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5 }}
                  className="progress"
                ></motion.div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section testimonials">
        <div className="section-header">
          <p>REVIEWS</p>
          <h2>CLIENT FEEDBACK</h2>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <motion.div
              whileHover={{ y: -10 }}
              className="testimonial-card"
              key={index}
            >
              <h3>{item.name}</h3>
              <p>{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="contact-box"
        >
          <p>CONTACT</p>
          <h2>LET'S BUILD SOMETHING INSANE</h2>

          <form className="contact-form">
            <input type="text" placeholder="YOUR NAME" />
            <input type="email" placeholder="YOUR EMAIL" />
            <textarea placeholder="YOUR MESSAGE"></textarea>

            <a
              href="mailto:tbprjcts@gmail.com"
              className="submit-btn"
            >
              SEND MESSAGE
            </a>
          </form>

          <div className="socials">
            <a href="https://instagram.com/endframe.exe">INSTAGRAM</a>
            <a href="https://youtube.com/@endframe.exe">YOUTUBE</a>
            <a href="mailto:tbprjcts@gmail.com">EMAIL</a>
          </div>
        </motion.div>
      </section>
    </>
  );
}

const projects = [
  {
    title: 'ANIME VISUAL EDIT',
    desc: 'Aggressive cinematic anime motion graphics with intense transitions.',
    image:
      'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'MUSIC SYNC REEL',
    desc: 'High-energy reels synchronized perfectly with beats and motion.',
    image:
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'CINEMATIC OPENING',
    desc: 'Dark aesthetic intros inspired by anime and cyberpunk visuals.',
    image:
      'https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1200&auto=format&fit=crop',
  },
];

const reels = [
  'https://images.unsplash.com/photo-1526947425960-945c6e72858f?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop',
];

const skills = [
  { name: 'AFTER EFFECTS', level: 96 },
  { name: 'PREMIERE PRO', level: 93 },
  { name: 'MOTION GRAPHICS', level: 95 },
  { name: 'REEL EDITING', level: 98 },
  { name: 'SOUND DESIGN', level: 89 },
];

const testimonials = [
  {
    name: 'CONTENT CREATOR',
    text: 'EndFrame delivered one of the hardest anime edits I have ever seen.',
  },
  {
    name: 'MUSIC ARTIST',
    text: 'The motion graphics and sync quality felt cinematic and premium.',
  },
  {
    name: 'BRAND CLIENT',
    text: 'Perfect balance between aggressive visuals and smooth storytelling.',
  },
];

const styles = `
*{
margin:0;
padding:0;
box-sizing:border-box;
scroll-behavior:smooth;
}

body{
font-family:Arial,sans-serif;
background:#0d0d0c;
color:white;
overflow-x:hidden;
}

.loader-screen{
height:100vh;
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
background:#0d0d0c;
color:#f42328;
gap:20px;
}

.loader-circle{
width:100px;
height:100px;
border-radius:50%;
border:6px solid #f42328;
border-top-color:transparent;
animation:spin 1s linear infinite;
box-shadow:0 0 40px #f42328;
}

@keyframes spin{
100%{transform:rotate(360deg)}
}

.particles{
position:fixed;
width:100%;
height:100%;
background-image:radial-gradient(#f4232860 1px, transparent 1px);
background-size:40px 40px;
opacity:0.12;
z-index:-1;
}

.navbar{
position:fixed;
top:0;
width:100%;
padding:25px 8%;
display:flex;
justify-content:space-between;
align-items:center;
backdrop-filter:blur(12px);
z-index:1000;
border-bottom:1px solid #ffffff10;
}

.logo{
font-size:28px;
letter-spacing:5px;
color:#f42328;
text-shadow:0 0 20px #f42328;
}

.nav-links{
display:flex;
gap:30px;
}

.nav-links a{
text-decoration:none;
color:white;
font-size:14px;
letter-spacing:2px;
transition:.3s;
}

.nav-links a:hover{
color:#f42328;
}

.hero{
height:100vh;
display:flex;
align-items:center;
justify-content:center;
position:relative;
padding:0 8%;
}

.video-bg{
position:absolute;
width:100%;
height:100%;
object-fit:cover;
}

.overlay{
position:absolute;
inset:0;
background:linear-gradient(to bottom,#000000cc,#0d0d0c);
}

.hero-content{
position:relative;
z-index:10;
max-width:900px;
}

.tag{
letter-spacing:5px;
color:#f42328;
margin-bottom:20px;
}

.hero h1{
font-size:90px;
line-height:1;
margin-bottom:20px;
font-weight:900;
}

.hero h1 span{
color:#f42328;
text-shadow:0 0 30px #f42328;
}

.hero h2{
font-size:24px;
margin-bottom:30px;
color:#ddd;
height:40px;
}

.hero-desc{
max-width:700px;
line-height:1.8;
color:#bbb;
font-size:18px;
}

.hero-buttons{
display:flex;
gap:20px;
margin-top:40px;
flex-wrap:wrap;
}

.primary-btn,
.secondary-btn{
padding:18px 35px;
text-decoration:none;
border-radius:14px;
font-weight:bold;
transition:.4s;
}

.primary-btn{
background:#f42328;
color:white;
box-shadow:0 0 30px #f42328aa;
}

.primary-btn:hover{
transform:translateY(-5px);
}

.secondary-btn{
border:1px solid #ffffff30;
color:white;
}

.secondary-btn:hover{
border-color:#f42328;
}

.section{
padding:120px 8%;
}

.section-header p{
letter-spacing:4px;
color:#f42328;
margin-bottom:15px;
}

.section-header h2{
font-size:60px;
margin-bottom:60px;
}

.projects-grid,
.reels-grid,
.testimonial-grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
gap:30px;
}

.project-card,
.reel-card,
.testimonial-card{
background:#121212;
border:1px solid #ffffff10;
border-radius:24px;
overflow:hidden;
transition:.4s;
box-shadow:0 0 20px #000;
}

.project-card:hover,
.reel-card:hover,
.testimonial-card:hover{
box-shadow:0 0 40px #f4232840;
}

.project-image img,
.reel-card img{
width:100%;
height:320px;
object-fit:cover;
}

.project-content{
padding:30px;
}

.project-content h3{
font-size:28px;
margin-bottom:15px;
}

.project-content p,
.testimonial-card p{
color:#aaa;
line-height:1.7;
}

.reel-card{
position:relative;
}

.reel-overlay{
position:absolute;
inset:0;
background:#00000080;
display:flex;
justify-content:center;
align-items:center;
opacity:0;
transition:.4s;
}

.reel-card:hover .reel-overlay{
opacity:1;
}

.skills-container{
max-width:900px;
}

.skill{
margin-bottom:35px;
}

.skill-top{
display:flex;
justify-content:space-between;
margin-bottom:12px;
}

.progress-bar{
height:14px;
background:#1a1a1a;
border-radius:20px;
overflow:hidden;
}

.progress{
height:100%;
background:linear-gradient(90deg,#f42328,#ff6363);
box-shadow:0 0 20px #f42328;
}

.testimonial-card{
padding:35px;
}

.testimonial-card h3{
margin-bottom:20px;
color:#f42328;
}

.contact-section{
padding:140px 8%;
display:flex;
justify-content:center;
}

.contact-box{
width:100%;
max-width:900px;
background:#121212;
padding:60px;
border-radius:30px;
border:1px solid #ffffff10;
}

.contact-box p{
letter-spacing:4px;
color:#f42328;
margin-bottom:10px;
}

.contact-box h2{
font-size:55px;
margin-bottom:40px;
}

.contact-form{
display:flex;
flex-direction:column;
gap:20px;
}

.contact-form input,
.contact-form textarea{
padding:18px;
background:#1a1a1a;
border:none;
color:white;
border-radius:12px;
font-size:16px;
}

.contact-form textarea{
height:180px;
resize:none;
}

.submit-btn{
background:#f42328;
padding:18px;
text-align:center;
text-decoration:none;
color:white;
border-radius:12px;
font-weight:bold;
box-shadow:0 0 30px #f4232860;
}

.socials{
display:flex;
gap:20px;
margin-top:40px;
flex-wrap:wrap;
}

.socials a{
text-decoration:none;
color:white;
padding:14px 22px;
border:1px solid #ffffff20;
border-radius:12px;
transition:.3s;
}

.socials a:hover{
background:#f42328;
}

@media(max-width:900px){
.hero h1{
font-size:58px;
}

.section-header h2,
.contact-box h2{
font-size:38px;
}

.nav-links{
display:none;
}

.contact-box{
padding:35px;
}
}
`;
