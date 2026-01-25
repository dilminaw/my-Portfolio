// Project media files
import project1 from "../assets/projects/all.png";
import project2 from "../assets/projects/Comp 1_111.mp4";
import project3 from "../assets/projects/orginal.mp4";
import project4 from "../assets/projects/Untitled-1.png";
import project5 from "../assets/projects/Untitled-2.png";
import project6 from "../assets/projects/Video Project.mp4";
import zombieImage from "../assets/projects/Zombie Wallpapers 5.jpg";
import zombieVideo from "../assets/projects/0001-1800.mp4";

export const HERO_CONTENT = `Hi, I'm Dilmina Thakshila, a student of the University of Sri Jayewardenepura, currently pursuing a BICT degree with a specialization in Multimedia. I'm passionate about creative design, motion graphics, branding, and visual content creation.

I enjoy working on projects such as: Motion graphic animations, Branding & logo design, Creative social media visuals, Poster & flyer design, Visual effects–based edits, and Digital art concepts.

I always aim to turn ideas into strong visuals with a clean aesthetic and modern feel. My goal is to become a versatile multimedia designer who can deliver high-quality, visually stunning work that connects with people and leaves a lasting impression.`;

export const ABOUT_TEXT = `Hi, I'm Dilmina Thakshila, a student of the University of Sri Jayewardenepura, currently pursuing a BICT degree with a specialization in Multimedia. I'm passionate about creative design, motion graphics, branding, and visual content creation.

I'm originally from Embilipitiya, and ever since I was young, I've been deeply interested in art, creativity, and digital media. Today, I bring that passion into my work by exploring different styles, experimenting with colors, lighting, textures, and motion to create unique and expressive designs.

I enjoy working on projects such as:

Motion graphic animations

Branding & logo design

Creative social media visuals

Poster & flyer design

Visual effects–based edits

Digital art concepts

I always aim to turn ideas into strong visuals with a clean aesthetic and modern feel. Every project is a chance for me to improve, try something new, and push my creativity forward.

My goal is to become a versatile multimedia designer who can deliver high-quality, visually stunning work that connects with people and leaves a lasting impression.`;

export const EXPERIENCES = [
  {
    year: "2023 - Present",
    role: "Multimedia Projects & Assignments",
    company: "University of Sri Jayewardenepura - BICT",
    description: `Working on various multimedia projects, assignments, and lab practicals as part of my BICT degree program specializing in Multimedia. Creating motion graphics, branding designs, digital art, and visual content for academic projects. Using Adobe tools like Photoshop, After Effects, Illustrator, Pro Tools for sound editing, and Blender for 3D work. Developing skills in animation, video editing, graphic design, and creative visual storytelling through hands-on coursework.`,
    technologies: ["Adobe Photoshop", "After Effects", "Adobe Illustrator", "Pro Tools", "Blender"],
  },
  {
    year: "2022 - 2023",
    role: "University Projects & Lab Practicals",
    company: "Academic Projects & Coursework",
    description: `Completed multiple multimedia projects and lab practicals focusing on multimedia design, digital graphics, and creative visual communication. Worked on assignments involving poster design, social media visuals, branding concepts, and motion graphics animations. Gained practical experience using Adobe Photoshop, After Effects, Illustrator, and Pro Tools for audio editing.`,
    technologies: ["Adobe Photoshop", "After Effects", "Adobe Illustrator", "Pro Tools"],
  },
  {
    year: "2021 - 2022",
    role: "Academic Design Work",
    company: "University Assignments & Coursework",
    description: `Engaged in academic projects and assignments related to multimedia design, digital art, and visual communication. Completed lab practicals covering graphic design fundamentals, image editing, and creative design processes. Started learning and using Adobe tools including Photoshop, After Effects, and Illustrator. Built a strong foundation in design principles and software skills through coursework.`,
    technologies: ["Adobe Photoshop", "After Effects", "Adobe Illustrator"],
  },
];

export const PROJECTS = [
  {
    title: "Zombie Game",
    image: zombieImage,
    type: "image",
    description:
      "A zombie-themed 3D game developed with Unity Engine (Version 2019.4.41f2) featuring character animations from Mixamo. This project demonstrates skills in 3D game development, Unity engine mechanics, and character animation integration. Built using Unity assets and custom implementations, showcasing problem-solving and iterative development in game creation.",
    technologies: ["Unity", "Unity 2019.4.41f2", "C#", "Mixamo", "3D Game Development", "Character Animation", "Game Development"],
    isIncomplete: true,
  },
  {
    title: "Blender Environment Project",
    image: zombieImage,
    video: zombieVideo,
    type: "video",
    description:
      "A vibrant low-poly 3D environment created in Blender featuring a charming stylized landscape. The scene includes a detailed house with animated smoke effects, various stylized trees, a colorful car, and atmospheric elements. This project showcases expertise in low-poly modeling, environment composition, animation, and creating visually appealing 3D spaces with a clean, modern aesthetic.",
    technologies: ["Blender", "3D Modeling", "Environment Design", "Low-Poly Art", "Animation", "Rendering"],
  },
  {
    title: "Creative Design Collection",
    image: project1,
    type: "image",
    description:
      "A comprehensive collection of creative designs showcasing various multimedia projects including branding, graphics, and visual concepts.",
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Creative Design"],
  },
  {
    title: "Motion Graphics Animation",
    image: project2,
    video: project2,
    type: "video",
    description:
      "Dynamic motion graphics animation featuring smooth transitions, creative visual effects, and modern design aesthetics. This project demonstrates expertise in animation timing, composition, and visual storytelling.",
    technologies: ["After Effects", "Motion Graphics", "Animation", "Visual Effects"],
  },
  {
    title: "Original Motion Graphics Project",
    image: project3,
    video: project3,
    type: "video",
    description:
      "An original motion graphics creation showcasing creative editing techniques, color grading, and visual effects. This project highlights skills in video editing and post-production.",
    technologies: ["After Effects", "Premiere Pro", "Motion Graphics", "Video Editing"],
  },
  {
    title: "Digital Art & Design",
    image: project4,
    type: "image",
    description:
      "Creative digital artwork and design project featuring unique visual concepts, color experimentation, and artistic expression.",
    technologies: ["Adobe Photoshop", "Digital Art", "Creative Design"],
  },
  {
    title: "Visual Design Project",
    image: project5,
    type: "image",
    description:
      "A visual design project showcasing modern aesthetics, clean composition, and impactful visual communication through creative design elements.",
    technologies: ["Adobe Illustrator", "Photoshop", "Visual Design"],
  },
  {
    title: "3D Animation Project (In Progress)",
    image: project6,
    video: project6,
    type: "video",
    description:
      "A 3D animation project currently in development using Blender for modeling, animation, and rendering. This project explores 3D visual storytelling and character animation techniques. Work in progress - more details coming soon.",
    technologies: ["Blender", "3D Modeling", "Animation", "Rendering"],
    isIncomplete: true,
  },
];

export const CONTACT = {
  address: "729 Thoragala padalangala",
  phoneNo: "0786381502",
  email: "dilminthakshila@gmail.com",
};
