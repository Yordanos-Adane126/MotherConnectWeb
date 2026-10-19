import { useMemo, useState } from "react";
import Navigation from "./navigation.jsx";
import Footer from "./footer.jsx";
import { useConnections } from "./connectionContext.jsx";
import "../App.css";

const initialMeetups = [
  {
    id: 1,
    title: "Morning Walk at Prospect Park",
    category: "Park Walk",
    description:
      "Let's get some fresh air and exercise! Bring your strollers and let's chat while we walk around the park.",
    date: "Wed, Mar 20",
    time: "9:00 AM",
    location: "Prospect Park Grand Army Plaza Entrance",
    organizer: "Maria Rodriguez",
    organizerImage: "https://randomuser.me/api/portraits/women/44.jpg",
    attendees: [
      {
        name: "Emily Chen",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
      },
      {
        name: "Rachel Kim",
        image: "https://randomuser.me/api/portraits/women/24.jpg",
      },
    ],
    joined: 2,
    capacity: 10,
  },
  {
    id: 2,
    title: "Coffee & Chat at Bluestone Lane",
    category: "Coffee Meetup",
    description:
      "Casual coffee meetup for moms. Stroller-friendly location with great lattes!",
    date: "Fri, Mar 22",
    time: "10:30 AM",
    location: "Bluestone Lane, Court Street",
    organizer: "Emily Chen",
    organizerImage: "https://randomuser.me/api/portraits/women/68.jpg",
    attendees: [
      {
        name: "Sara Lee",
        image: "https://randomuser.me/api/portraits/women/32.jpg",
      },
      {
        name: "Amanda Williams",
        image: "https://randomuser.me/api/portraits/women/47.jpg",
      },
      {
        name: "Rachel Kim",
        image: "https://randomuser.me/api/portraits/women/24.jpg",
      },
    ],
    joined: 3,
    capacity: 8,
  },
  {
    id: 3,
    title: "Playdate at Brooklyn Children's Museum",
    category: "Playdate",
    description:
      "Fun afternoon at the museum! Great for babies 6 months and up. Let's explore together.",
    date: "Mon, Mar 25",
    time: "2:00 PM",
    location: "Brooklyn Children's Museum",
    organizer: "Rachel Kim",
    organizerImage: "https://randomuser.me/api/portraits/women/24.jpg",
    attendees: [
      {
        name: "Amanda Williams",
        image: "https://randomuser.me/api/portraits/women/47.jpg",
      },
    ],
    joined: 1,
    capacity: 6,
  },
  {
    id: 4,
    title: "New Mom Support Circle",
    category: "Support Group",
    description:
      "A safe space to share experiences, ask questions, and support each other on this journey. All new moms are welcome!",
    date: "Wed, Mar 27",
    time: "7:00 PM",
    location: "Community Center, Atlantic Ave",
    organizer: "Amanda Williams",
    organizerImage: "https://randomuser.me/api/portraits/women/47.jpg",
    attendees: [
      {
        name: "Maria Rodriguez",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
      },
      {
        name: "Sara Lee",
        image: "https://randomuser.me/api/portraits/women/32.jpg",
      },
      {
        name: "Rachel Kim",
        image: "https://randomuser.me/api/portraits/women/24.jpg",
      },
    ],
    joined: 4,
    capacity: 15,
  },
];

const categories = [
  "All Categories",
  "Park Walk",
  "Coffee Meetup",
  "Playdate",
  "Support Group",
];

function PersonIcon() {
  return (
    <svg
      className="meetup-person-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="7" r="4" />
      <path d="M2 21v-2a7 7 0 0 1 14 0v2" />
      <path d="M16 3.2a4 4 0 0 1 0 7.6" />
      <path d="M22 21v-2a7 7 0 0 0-4-6.3" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function MeetupCard({ meetup, onJoin, onLeave }) {
  const spotsLeft = meetup.capacity - meetup.joined;
  const isFull = spotsLeft <= 0;

  return (
    <article className="meetup-card">
      <div className="meetup-card-heading">
        <h2>{meetup.title}</h2>

        <span
          className={`meetup-category meetup-category-${meetup.category
            .toLowerCase()
            .replace(/\s+/g, "-")}`}
        >
          {meetup.category}
        </span>
      </div>

      <p className="meetup-description">{meetup.description}</p>

      <div className="meetup-details">
        <div className="meetup-detail-row">
          <CalendarIcon />
          <span>{meetup.date}</span>
        </div>

        <div className="meetup-detail-row">
          <ClockIcon />
          <span>{meetup.time}</span>
        </div>

        <div className="meetup-detail-row">
          <LocationIcon />
          <span>{meetup.location}</span>
        </div>
      </div>

      <div className="meetup-attendees">
        <div className="meetup-attendee-left">
          <PersonIcon />

          <span className="meetup-attendee-count">
            {meetup.joined}/{meetup.capacity}
          </span>

          <div className="meetup-avatar-stack">
            {meetup.attendees.slice(0, 3).map((person) => (
              <img
                key={person.name}
                className="meetup-avatar"
                src={person.image}
                alt={person.name}
                title={person.name}
                loading="lazy"
              />
            ))}

            {meetup.joined > meetup.attendees.length && (
              <span className="meetup-avatar-more">
                +{meetup.joined - meetup.attendees.length}
              </span>
            )}
          </div>
        </div>

        <span className={`meetup-spots ${isFull ? "is-full" : ""}`}>
          {isFull ? "Meetup full" : `${spotsLeft} spots left`}
        </span>
      </div>

      <div className="meetup-organizer">
        <img
          className="meetup-organizer-avatar"
          src={meetup.organizerImage}
          alt={meetup.organizer}
          loading="lazy"
        />

        <span>Organized by {meetup.organizer}</span>
      </div>

      <button
        className={`meetup-join-button ${
          meetup.isJoined ? "meetup-joined-button" : ""
        }`}
        type="button"
        onClick={() =>
          meetup.isJoined ? onLeave(meetup.id) : onJoin(meetup.id)
        }
        disabled={isFull && !meetup.isJoined}
      >
        {meetup.isJoined
          ? "Leave Meetup"
          : isFull
          ? "Meetup Full"
          : "Join Meetup"}
      </button>
    </article>
  );
}

function Meetups() {
  const {
    joinedMeetups,
    joinMeetup: addJoinedMeetup,
    leaveMeetup: removeJoinedMeetup,
  } = useConnections();

  const [meetups, setMeetups] = useState(() =>
    initialMeetups.map((meetup) => ({
      ...meetup,
      isJoined: joinedMeetups.includes(meetup.id),
    }))
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [showForm, setShowForm] = useState(false);
  const [formMessage, setFormMessage] = useState("");

  const [newMeetup, setNewMeetup] = useState({
    title: "",
    category: "Park Walk",
    description: "",
    date: "",
    time: "",
    location: "",
  });

  const filteredMeetups = useMemo(() => {
    const term = search.toLowerCase().trim();

    return meetups.filter((meetup) => {
      const matchesSearch =
        meetup.title.toLowerCase().includes(term) ||
        meetup.description.toLowerCase().includes(term) ||
        meetup.location.toLowerCase().includes(term) ||
        meetup.organizer.toLowerCase().includes(term);

      const matchesCategory =
        category === "All Categories" || meetup.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [meetups, search, category]);

  function joinMeetup(id) {
    const meetup = meetups.find((item) => item.id === id);

    if (!meetup || meetup.isJoined || meetup.joined >= meetup.capacity) {
      return;
    }

    setMeetups((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              joined: item.joined + 1,
              isJoined: true,
            }
          : item
      )
    );

    addJoinedMeetup(id);
  }

  function leaveMeetup(id) {
    const meetup = meetups.find((item) => item.id === id);

    if (!meetup || !meetup.isJoined) {
      return;
    }

    setMeetups((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              joined: Math.max(0, item.joined - 1),
              isJoined: false,
            }
          : item
      )
    );

    removeJoinedMeetup(id);
  }

  function handleCreateMeetup(event) {
    event.preventDefault();

    const meetup = {
      ...newMeetup,
      id: Date.now(),
      date: new Date(`${newMeetup.date}T12:00:00`).toLocaleDateString(
        "en-US",
        {
          weekday: "short",
          month: "short",
          day: "numeric",
        }
      ),
      organizer: "You",
      organizerImage: "https://randomuser.me/api/portraits/women/44.jpg",
      attendees: [],
      joined: 1,
      capacity: 10,
      isJoined: true,
    };

    setMeetups((current) => [meetup, ...current]);
    addJoinedMeetup(meetup.id);

    setNewMeetup({
      title: "",
      category: "Park Walk",
      description: "",
      date: "",
      time: "",
      location: "",
    });

    setShowForm(false);
    setFormMessage("Your meetup has been created!");
  }

  return (
    <>
      <Navigation />

      <main className="meetups-page">
        <section className="meetups-header">
          <div>
            <h1>Meetups</h1>
            <p>Plan and join meetups with mothers near you</p>
          </div>

          <button
            className="meetup-create-button"
            type="button"
            onClick={() => {
              setShowForm((visible) => !visible);
              setFormMessage("");
            }}
          >
            <span aria-hidden="true">＋</span>
            {showForm ? "Cancel" : "Create Meetup"}
          </button>
        </section>

        {formMessage && (
          <p className="meetup-form-message" role="status">
            {formMessage}
          </p>
        )}

        {showForm && (
          <form className="meetup-create-form" onSubmit={handleCreateMeetup}>
            <h2>Create a Meetup</h2>

            <label>
              Meetup title
              <input
                required
                value={newMeetup.title}
                onChange={(event) =>
                  setNewMeetup({
                    ...newMeetup,
                    title: event.target.value,
                  })
                }
                placeholder="e.g. Morning walk with moms"
              />
            </label>

            <label>
              Category
              <select
                value={newMeetup.category}
                onChange={(event) =>
                  setNewMeetup({
                    ...newMeetup,
                    category: event.target.value,
                  })
                }
              >
                {categories.slice(1).map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Description
              <textarea
                required
                value={newMeetup.description}
                onChange={(event) =>
                  setNewMeetup({
                    ...newMeetup,
                    description: event.target.value,
                  })
                }
                placeholder="Tell other moms about your meetup"
                rows="3"
              />
            </label>

            <div className="meetup-form-row">
              <label>
                Date
                <input
                  required
                  type="date"
                  value={newMeetup.date}
                  onChange={(event) =>
                    setNewMeetup({
                      ...newMeetup,
                      date: event.target.value,
                    })
                  }
                />
              </label>

              <label>
                Time
                <input
                  required
                  type="time"
                  value={newMeetup.time}
                  onChange={(event) =>
                    setNewMeetup({
                      ...newMeetup,
                      time: event.target.value,
                    })
                  }
                />
              </label>
            </div>

            <label>
              Location
              <input
                required
                value={newMeetup.location}
                onChange={(event) =>
                  setNewMeetup({
                    ...newMeetup,
                    location: event.target.value,
                  })
                }
                placeholder="Enter meetup location"
              />
            </label>

            <button className="meetup-join-button" type="submit">
              Create Meetup
            </button>
          </form>
        )}

        <section className="meetups-filters">
          <div className="meetup-search-box">
            <span aria-hidden="true">⌕</span>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search meetups..."
              aria-label="Search meetups"
            />
          </div>

          <select
            className="meetup-category-select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            aria-label="Filter by category"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </section>

        <section className="meetups-grid">
          {filteredMeetups.map((meetup) => (
            <MeetupCard
              key={meetup.id}
              meetup={meetup}
              onJoin={joinMeetup}
              onLeave={leaveMeetup}
            />
          ))}
        </section>

        {filteredMeetups.length === 0 && (
          <div className="meetups-empty">
            <h2>No meetups found</h2>
            <p>Try another search or choose a different category.</p>
          </div>
        )}

        <p className="meetups-result-count">
          Showing {filteredMeetups.length}{" "}
          {filteredMeetups.length === 1
            ? "upcoming meetup"
            : "upcoming meetups"}
        </p>
      </main>

      <Footer />
    </>
  );
}

export default Meetups;