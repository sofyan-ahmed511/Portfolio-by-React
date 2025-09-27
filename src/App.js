import "./App.css";
import BubbleMenu from "./BubbleMenu";
import "bootstrap/dist/css/bootstrap.min.css";
import CardSwap, { Card } from "./CardSwap";
import TextPressure from "./TextPressure";
import RotatingText from "./RotatingText";
import Myimg from "./imges/SharedScreenshot.jpg";
import Myimg2 from "./imges/img-2.jpg";
import Myimg3 from "./imges/prtfol-img.jpg";
import ScrollFloat from "./ScrollFloat";
import Masonry from "./Masonry";
import FlowingMenu from "./FlowingMenu";
import CircularGallery from "./CircularGallery.jsx";

// import Spline from '@splinetool/react-spline/next';

const items = [
  {
    label: "home",
    href: "#",
    ariaLabel: "Home",
    rotation: -8,
    hoverStyles: { bgColor: "#3b82f6", textColor: "#ffffff" },
  },
  {
    label: "about",
    href: "#",
    ariaLabel: "About",
    rotation: 8,
    hoverStyles: { bgColor: "#10b981", textColor: "#ffffff" },
  },
  {
    label: "projects",
    href: "#",
    ariaLabel: "Projects",
    rotation: 8,
    hoverStyles: { bgColor: "#f59e0b", textColor: "#ffffff" },
  },
  {
    label: "blog",
    href: "#",
    ariaLabel: "Blog",
    rotation: 8,
    hoverStyles: { bgColor: "#ef4444", textColor: "#ffffff" },
  },
  {
    label: "contact",
    href: "#",
    ariaLabel: "Contact",
    rotation: -8,
    hoverStyles: { bgColor: "#8b5cf6", textColor: "#ffffff" },
  },
];
const itemsimg = [
  {
    id: "1",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    height: 400,
  },
  {
    id: "2",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    height: 400,
  },
  {
    id: "3",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    height: 400,
  },
  {
    id: "4",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    height: 400,
  },
  {
    id: "5",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    height: 400,
  },
  {
    id: "6",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
    height: 400,
  },

  {
    id: "8",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    height: 400,
  },
  {
    id: "9",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    height: 400,
  },
  {
    id: "10",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    height: 400,
  },
  {
    id: "12",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    height: 400,
  },
];
const demoItems = [
  {
    link: "#",
    text: "Mojave",
    image: "https://picsum.photos/600/400?random=1",
  },
  {
    link: "#",
    text: "Sonoma",
    image: "https://picsum.photos/600/400?random=2",
  },
  {
    link: "#",
    text: "Monterey",
    image: "https://picsum.photos/600/400?random=3",
  },
  {
    link: "#",
    text: "Sequoia",
    image: "https://picsum.photos/600/400?random=4",
  },
];
const itemso = [
  {
    image: "https://picsum.photos/300/300?grayscale",
    link: "https://google.com/",
    title: "Item 1",
    description: "This is pretty cool, right?",
  },
  {
    image: "https://picsum.photos/400/400?grayscale",
    link: "https://google.com/",
    title: "Item 2",
    description: "This is pretty cool, right?",
  },
  {
    image: "https://picsum.photos/500/500?grayscale",
    link: "https://google.com/",
    title: "Item 3",
    description: "This is pretty cool, right?",
  },
  {
    image: "https://picsum.photos/600/600?grayscale",
    link: "https://google.com/",
    title: "Item 4",
    description: "This is pretty cool, right?",
  },
];
function App() {
  return (
    <div className="App">
      <header className="header">
        <BubbleMenu
          logo={<span style={{ fontWeight: 700 }}>SOFYAN</span>}
          items={items}
          menuAriaLabel="Toggle navigation"
          menuBg="#ffffff"
          menuContentColor="#111111"
          useFixedPosition={false}
          animationEase="back.out(1.5)"
          animationDuration={0.5}
          staggerDelay={0.12}
          position="fixed"
          className="custom-bubble-menu"
        />
        <TextPressure
          text="SOFYAN!"
          flex={true}
          alpha={false}
          stroke={false}
          width={true}
          weight={true}
          italic={true}
          textColor="#030303ff"
          strokeColor="#2f00ffff"
          minFontSize={36}
          className="custom-text-pressure"
        />
      </header>

      {/* ✅ السكشن التاني */}
      <div className="container-abut">
        <div className="about-section">
          <div className="rotating-text-container">
            <h2>Hello, I am Sofyan</h2>
            <RotatingText
              texts={["Front ", "end", "developer", "Cool!"]}
              mainClassName="px-2 sm:px-2 md:px-3 bg-cyan-300 text-black overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
              staggerFrom={"last"}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-120%" }}
              staggerDuration={0.025}
              splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              rotationInterval={2000}
              className="custom-rotating-text"
            />
          </div>
          <br />
          <p>
            This component showcases a set of cards that swap positions with a
            3D effect.
          </p>
        </div>

        <div
          className="containar-CardSwap"
          style={{ height: "500px", position: "relative" }}
        >
          <CardSwap
            cardDistance={60}
            verticalDistance={70}
            delay={5000}
            pauseOnHover={false}
            className="custom-card-swap"
          >
            <Card className="img-card">
              <img src={Myimg} alt="card 1" />
            </Card>
            <Card className="img-card">
              <img src={Myimg2} alt="card 2" />
            </Card>
            <Card className="img-card">
              <img src={Myimg3} alt="card 3" />
            </Card>
          </CardSwap>
        </div>
      </div>
      <section className="skills-section">
        <ScrollFloat
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.03}
          className="scroll-float-text"
        >
          My skills
        </ScrollFloat>
        <Masonry items={itemsimg} />
      </section>
      <section className="flowing-menu-section">
        <div
          className="FlowingMenu"
          style={{ height: "600px", position: "relative" }}
        >
          <FlowingMenu items={demoItems} />
        </div>
      </section>
      <section>
        <div style={{ height: "600px", position: "relative" }}>
          <CircularGallery
            bend={3}
            textColor="#ffffff"
            borderRadius={0.05}
            scrollEase={0.02}
          />
        </div>
      </section>
      <footer>
        
      </footer>
      {/* <Spline
        scene="https://prod.spline.design/Rh1ALrmcxT7RfXbY/scene.splinecode" 
      /> */}
    </div>
  );
}

export default App;
