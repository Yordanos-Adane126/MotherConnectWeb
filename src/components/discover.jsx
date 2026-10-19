
import { useMemo, useState } from "react";
import Navigation from "./navigation.jsx";
import Footer from "./footer.jsx";
import { useConnections } from "./connectionContext.jsx";

const mothers = [
  {
    id: 1,
    name: "Emily Chen",
    distance: 1.2,
    bio: "Working mom balancing career and family. Always looking for mom friends to share experiences and advice.",
    tags: ["Working Mom", "First Baby"],
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
  },
  {
    id: 2,
    name: "Maria Rodriguez",
    distance: 2.5,
    bio: "Stay-at-home mom of twins. Coffee is my best friend. Love organizing playdates and meeting new moms.",
    tags: ["Stay-at-home Mom", "Twins Mom"],
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop",
  },
  {
    id: 3,
    name: "Jessica Thompson",
    distance: 3.8,
    bio: "New mom figuring it all out one day at a time. Would love to connect with moms who understand the journey.",
    tags: ["New Mom", "First Baby"],
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=300&fit=crop",
  },
  {
    id: 4,
    name: "Amanda Williams",
    distance: 4.2,
    bio: "Single mom and proud! Looking for a supportive community of strong moms who help each other grow.",
    tags: ["Single Mom", "Working Mom"],
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=300&h=300&fit=crop",
  },
  {
    id: 5,
    name: "Rachel Kim",
    distance: 5.5,
    bio: "Mom of two under two. Yes, I'm tired. Yes, I still want to hang out! Let's share our experiences.",
    tags: ["Stay-at-home Mom", "New Mom"],
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=300&h=300&fit=crop",
  },
  {
    id: 6,
    name: "Nicole Davis",
    distance: 6.8,
    bio: "Working from home mom. Always up for virtual coffee chats or in-person meetups with other moms.",
    tags: ["Working Mom", "First Baby"],
    image:
      "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=300&h=300&fit=crop",
  },
  {
    id: 7,
    name: "Olivia Parker",
    distance: 1.8,
    bio: "A new mom learning something new every day! I'd love to make mom friends, exchange baby care tips, and plan fun little meetups.",
    tags: ["New Mom", "First Baby"],
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop",
  },
];

const categories = [
  "New Mom",
  "Working Mom",
  "Stay-at-home Mom",
  "First Baby",
  "Twins Mom",
  "Single Mom",
];

function Discover() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDistance, setSelectedDistance] = useState("any");
  const [selectedCategory, setSelectedCategory] = useState("");

  const { connectedMothers, setConnectedMothers } = useConnections();

  const filteredMothers = useMemo(() => {
    return mothers.filter((mother) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        mother.name.toLowerCase().includes(search) ||
        mother.bio.toLowerCase().includes(search) ||
        mother.tags.some((tag) => tag.toLowerCase().includes(search));

      const matchesDistance =
        selectedDistance === "any" ||
        mother.distance <= Number(selectedDistance);

      const matchesCategory =
        selectedCategory === "" ||
        mother.tags.includes(selectedCategory);

      return matchesSearch && matchesDistance && matchesCategory;
    });
  }, [searchTerm, selectedDistance, selectedCategory]);

  const handleConnect = (motherId) => {
    setConnectedMothers((previous) =>
      previous.includes(motherId)
        ? previous.filter((id) => id !== motherId)
        : [...previous, motherId]
    );
  };

  return (
    <>
      <Navigation />

      <main className="discover-page">
        <section className="discover-intro">
          <h1>Discover Mothers</h1>
          <p>Find and connect with mothers near you</p>
        </section>

        <section className="discover-filters">
          <div className="discover-search-distance">
            <div className="discover-search">
              <span className="search-icon" aria-hidden="true">
                &#9906;
              </span>

              <input
                type="search"
                placeholder="Search by name, bio, or tag..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                aria-label="Search mothers"
              />
            </div>

            <select
              className="distance-select"
              value={selectedDistance}
              onChange={(event) =>
                setSelectedDistance(event.target.value)
              }
              aria-label="Filter by distance"
            >
              <option value="any">Any distance</option>
              <option value="2">Within 2 km</option>
              <option value="5">Within 5 km</option>
              <option value="10">Within 10 km</option>
            </select>
          </div>

          <div className="discover-categories">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`category-chip ${
                  selectedCategory === category ? "selected" : ""
                }`}
                onClick={() =>
                  setSelectedCategory((current) =>
                    current === category ? "" : category
                  )
                }
                aria-pressed={selectedCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          {(selectedCategory ||
            searchTerm ||
            selectedDistance !== "any") && (
            <button
              type="button"
              className="clear-filters"
              onClick={() => {
                setSearchTerm("");
                setSelectedDistance("any");
                setSelectedCategory("");
              }}
            >
              Clear filters
            </button>
          )}
        </section>

        <section className="mother-list" aria-label="Mother profiles">
          {filteredMothers.length > 0 ? (
            filteredMothers.map((mother) => {
              const isConnected = connectedMothers.includes(mother.id);

              return (
                <article className="mother-card" key={mother.id}>
                  <div className="mother-info">
                    <img
                      className="mother-avatar"
                      src={mother.image}
                      alt={mother.name}
                      loading="lazy"
                    />

                    <div className="mother-details">
                      <h2>{mother.name}</h2>

                      <p className="mother-distance">
                        <span aria-hidden="true">&#9906;</span>
                        {mother.distance.toFixed(1)} km away
                      </p>

                      <p className="mother-bio">{mother.bio}</p>
                    </div>
                  </div>

                  <div className="mother-tags">
                    {mother.tags.map((tag) => (
                      <span
                        className={`mother-tag tag-${tag
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, "-")
                          .replace(/^-|-$/g, "")}`}
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className={`connect-button ${
                      isConnected ? "connected" : ""
                    }`}
                    onClick={() => handleConnect(mother.id)}
                    aria-pressed={isConnected}
                  >
                    {isConnected ? "Connected ✓" : "Connect"}
                  </button>
                </article>
              );
            })
          ) : (
            <div className="no-mothers">
              <h2>No mothers found</h2>
              <p>
                Try another name, distance, or category to find more moms.
              </p>

              <button
                type="button"
                className="connect-button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedDistance("any");
                  setSelectedCategory("");
                }}
              >
                Show all mothers
              </button>
            </div>
          )}
        </section>

        <p className="discover-count">
          Showing {filteredMothers.length}{" "}
          {filteredMothers.length === 1 ? "mother" : "mothers"} near you
        </p>
      </main>

      <Footer />
    </>
  );
}

export default Discover;
