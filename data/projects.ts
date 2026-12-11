export interface ProjectLink {
  label: string;
  url: string;
  isPrimary?: boolean;
}

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption: string;
  isPortrait?: boolean;
}

export interface Project {
  id: string;
  title: string;
  featured: boolean;
  badge?: string;
  category: string;
  date: string;
  scope: string;
  summary: string;
  description: string;
  role: string;
  contribution: string;
  tech: string[];
  image: string;
  imageAlt: string;
  gallery: ProjectGalleryImage[];
  links: ProjectLink[];
  sketchNote?: string;
}

export const projectsData: Project[] = [
  {
    id: "safescape",
    title: "Berong SafeScape",
    featured: true,
    badge: "Flagship Project",
    category: "Web Application · E-Learning",
    date: "2024",
    scope: "Team Project (2 Members)",
    summary:
      "Community fire safety education web platform with age-segmented learning paths, interactive safety games, quizzes, and automated completion certificates.",
    description:
      "Berong SafeScape is a web-based educational platform created to improve community fire safety awareness in Santa Cruz, Laguna. Built for the Bureau of Fire Protection community, the platform features age-segmented learning paths, interactive safety games, knowledge quizzes, badge rewards, and automated digital certificate generation.",
    role: "Module Developer & Team Contributor",
    contribution:
      "Developed and integrated the interactive Task Master educational game module inside the Kids dashboard. Collaborated on client-side state handling, UI component consistency, and full responsive testing.",
    tech: ["Laravel", "Inertia.js", "JavaScript", "Tailwind CSS", "MySQL"],
    image: "/assets/img/project-safescape.jpg",
    imageAlt:
      "Screenshot of the Berong SafeScape fire safety education platform dashboard showing modules and quizzes",
    gallery: [
      {
        src: "/assets/img/project-safescape.jpg",
        alt: "Berong SafeScape Platform Overview",
        caption: "SafeScape Platform Overview & Dashboard",
        isPortrait: false
      }
    ],
    links: [
      {
        label: "Launch Website",
        url: "https://bfpscberong.app/",
        isPrimary: true
      }
    ],
    sketchNote: "BFP Santa Cruz Platform"
  },
  {
    id: "task-master",
    title: "Task Master",
    featured: false,
    category: "2D Game Development",
    date: "2024",
    scope: "Solo Project",
    summary:
      "Complete 2D fire safety simulation game built with Godot where players explore building rooms, inspect fire hazards, and complete compliance tasks.",
    description:
      "Task Master is a 2D educational fire safety simulation game built with the Godot engine. Players step into the role of a fire safety inspector navigating multi-room buildings, spotting electrical and combustible hazards like unattended candles and overloaded wiring, and completing interactive safety tasks under time pressure.",
    role: "Solo Developer & Game Designer",
    contribution:
      "Designed and implemented the 2D game mechanics, GDScript player controllers, room tilemaps, interactive hazard tasks, character selection, and custom sprite integrations from concept to playable web build.",
    tech: ["Godot", "GDScript", "2D Game Design", "Asset Integration"],
    image: "/assets/img/projects/task-master-gameplay.png",
    imageAlt:
      "In-game screenshot of Task Master showing the player inspecting a room with a lit candle hazard and HUD progress bar",
    gallery: [
      {
        src: "/assets/img/projects/task-master-gameplay.png",
        alt: "Task Master 2D living room building inspection gameplay with HUD",
        caption: "2D Building Inspection Gameplay & Hazard Detection",
        isPortrait: false
      },
      {
        src: "/assets/img/projects/task-master-title.png",
        alt: "Task Master pixel-art title screen with Play, Settings, and Quit controls",
        caption: "Title Screen & Main Menu Entry",
        isPortrait: false
      },
      {
        src: "/assets/img/projects/task-master-characters.png",
        alt: "Task Master character selection screen featuring Berong and Mr. Inspector",
        caption: "Playable Inspector Character Selection Screen",
        isPortrait: false
      }
    ],
    links: [
      {
        label: "GitHub Repo",
        url: "https://github.com/Lakano2499/Fire_Inspector_Game"
      }
    ],
    sketchNote: "Godot 4 · 2D Game"
  },
  {
    id: "fitness-tracker",
    title: "Rockies Fitness Tracker",
    featured: false,
    category: "Mobile Application",
    date: "2024",
    scope: "Collaborative Team Project",
    summary:
      "Cross-platform Flutter fitness application for tracking workouts, monitoring daily health metrics, and engaging with a gym community.",
    description:
      "Rockies Fitness Tracker is a collaborative Flutter mobile and web application built with Firebase and Supabase. It supports member authentication, a daily health dashboard (calories, steps, active minutes, BMI, sleep, and waist metrics), progress albums, guided workouts, and community sharing.",
    role: "Team Contributor",
    contribution:
      "Collaborated as a team contributor on the Flutter UI implementation, component structure, and backend integration with Firebase Authentication and Supabase storage.",
    tech: ["Flutter", "Dart", "Firebase", "Supabase"],
    image: "/assets/img/projects/fitness-tracker-cover.png",
    imageAlt:
      "Mobile app showcase of Rockies Fitness Tracker showing Welcome, Health Dashboard, and Profile & Progress Tracking screens",
    gallery: [
      {
        src: "/assets/img/projects/rockies-health-dashboard.jpg",
        alt: "Rockies Fitness Tracker Health Dashboard displaying calories, steps, moving minutes, waist, weight, and sleep cards",
        caption: "Health Dashboard — Daily Calories, Steps & Body Metrics",
        isPortrait: true
      },
      {
        src: "/assets/img/projects/rockies-profile-progress.jpg",
        alt: "Rockies Fitness Tracker Profile screen showing weight, height, BMI progress rings, and Progress Album",
        caption: "Profile, BMI Progress Rings & Progress Album",
        isPortrait: true
      },
      {
        src: "/assets/img/projects/rockies-welcome.jpg",
        alt: "Rockies Fitness Tracker welcome screen with Create Account and Log In actions",
        caption: "Rockies Fitness — Welcome Screen",
        isPortrait: true
      },
      {
        src: "/assets/img/projects/rockies-login.jpg",
        alt: "Rockies Fitness Tracker member login screen with email, password, and Google sign-in",
        caption: "Member Login & Google Sign-In",
        isPortrait: true
      },
      {
        src: "/assets/img/projects/rockies-signup.jpg",
        alt: "Rockies Fitness Tracker account registration screen with email, password, and Google sign-up",
        caption: "New Account Registration Flow",
        isPortrait: true
      }
    ],
    links: [
      {
        label: "GitHub Repo",
        url: "https://github.com/UmaliPrinceGenel/Fitness-Tracker-app"
      }
    ],
    sketchNote: "Flutter Team App"
  }
];
