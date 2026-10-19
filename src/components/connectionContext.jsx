
import { createContext, useContext, useState } from "react";

const ConnectionContext = createContext(null);

const initialPosts = [
  {
    id: 1,
    name: "Sara Mekonnen",
    time: "2 hours ago",
    avatar: "👩🏻",
    category: "New Mom",
    content:
      "Hello moms! 💕 My baby is 3 months old, and I would love to connect with other new mothers nearby. What activities do you enjoy doing with your little ones?",
    likes: 12,
    liked: false,
    comments: [
      {
        id: 1,
        name: "Hana",
        text: "Welcome! ❤️ I would love to connect too!",
      },
    ],
  },
  {
    id: 2,
    name: "Hana Tesfaye",
    time: "5 hours ago",
    avatar: "👩🏽",
    category: "Working Mom",
    content:
      "Does anyone have baby clothes for a 6-month-old that they no longer need? My little one is growing so quickly! I would really appreciate borrowing or exchanging some. 🌸",
    likes: 8,
    liked: false,
    comments: [],
  },
  {
    id: 3,
    name: "Meron Alemu",
    time: "Yesterday",
    avatar: "👩🏾",
    category: "Experienced Mom",
    content:
      "A little reminder for every mother: you are doing better than you think. Take care of yourself, ask for help when you need it, and remember that you are not alone. 💗",
    likes: 24,
    liked: false,
    comments: [
      {
        id: 2,
        name: "Sara",
        text: "We all need this reminder! ❤️",
      },
    ],
  },
];

const initialProfile = {
  name: "Sarah Johnson",
  location: "Brooklyn, NY",
  joined: "January 2024",
  bio: "Mom of a beautiful 6-month-old. Love coffee, walks in the park, and meeting other moms!",
  image:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=85",
  tags: ["New Mom", "First Baby"],
};

const initialItems = [
  {
    id: 1,
    name: "Baby Bjorn Carrier",
    description:
      "Gently used baby carrier, perfect for newborns to 12 months. Super comfortable for long walks!",
    category: "Other",
    owner: "Maria Rodriguez",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=80",
    status: "Available",
  },
  {
    id: 2,
    name: "0-3 Month Onesies Bundle",
    description:
      "Pack of 10 gender-neutral onesies. Some never worn! Perfect for newborns.",
    category: "Clothes",
    owner: "Rachel Kim",
    image:
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1000&q=80",
    status: "Available",
  },
  {
    id: 3,
    name: "Fisher-Price Play Gym",
    description:
      "Colorful activity gym with hanging toys. Keeps babies entertained for hours!",
    category: "Toys",
    owner: "Emily Chen",
    image:
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1000&q=80",
    status: "Borrowed",
  },
  {
    id: 4,
    name: "Baby Books Collection",
    description:
      "20+ baby board books including Goodnight Moon, Pat the Bunny, and more classics!",
    category: "Books",
    owner: "Jessica Thompson",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=80",
    status: "Available",
  },
  {
    id: 5,
    name: "Cozy Baby Nursery Chair",
    description:
      "A comfortable chair for feeding, reading, and spending quality time with your little one.",
    category: "Furniture",
    owner: "Hana Tesfaye",
    image:
      "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1000&q=80",
    status: "Available",
  },
];

export function ConnectionProvider({ children }) {
  const [connectedMothers, setConnectedMothers] = useState([]);
  const [posts, setPosts] = useState(initialPosts);
  const [postCount, setPostCount] = useState(8);
  const [joinedMeetups, setJoinedMeetups] = useState([]);

  // Shared state: profile edits remain available across pages.
  const [profile, setProfile] = useState(initialProfile);

  // Shared state: new items and borrow-status changes remain available.
  const [items, setItems] = useState(initialItems);

  function increasePostCount() {
    setPostCount((count) => count + 1);
  }

  function decreasePostCount() {
    setPostCount((count) => Math.max(0, count - 1));
  }

  function joinMeetup(id) {
    setJoinedMeetups((current) =>
      current.includes(id) ? current : [...current, id]
    );
  }

  function leaveMeetup(id) {
    setJoinedMeetups((current) =>
      current.filter((meetupId) => meetupId !== id)
    );
  }

  return (
    <ConnectionContext.Provider
      value={{
        connectedMothers,
        setConnectedMothers,
        posts,
        setPosts,
        postCount,
        increasePostCount,
        decreasePostCount,
        joinedMeetups,
        joinMeetup,
        leaveMeetup,
        profile,
        setProfile,
        items,
        setItems,
      }}
    >
      {children}
    </ConnectionContext.Provider>
  );
}

export function useConnections() {
  const context = useContext(ConnectionContext);

  if (!context) {
    throw new Error(
      "useConnections must be used inside ConnectionProvider"
    );
  }

  return context;
}
