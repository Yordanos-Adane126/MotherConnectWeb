
import { useState } from "react";
import Navigation from "./navigation.jsx";
import Footer from "./footer.jsx";
import { useConnections } from "./connectionContext.jsx";
import "../App.css";

const initialActivities = [
  {
    icon: "▦",
    title: "Joined",
    highlight: "Morning Walk at Prospect Park",
    time: "2 days ago",
    color: "pink",
  },
  {
    icon: "✎",
    title: "Posted a question about",
    highlight: "sleep training",
    time: "5 days ago",
    color: "purple",
  },
  {
    icon: "⚙",
    title: "Connected with",
    highlight: "Emily Chen",
    time: "1 week ago",
    color: "blue",
  },
];

function Profile() {
  const {
    connectedMothers,
    postCount,
    joinedMeetups,
    profile,
    setProfile,
  } = useConnections();

  const [formData, setFormData] = useState({
    ...profile,
    tags: [...profile.tags],
  });
  const [editing, setEditing] = useState(false);
  const [newTag, setNewTag] = useState("");
  const [imageError, setImageError] = useState(false);
  const [message, setMessage] = useState("");
  const [imagePreview, setImagePreview] = useState("");

  function startEditing() {
    setFormData({
      ...profile,
      tags: [...profile.tags],
    });
    setImagePreview(profile.image || "");
    setNewTag("");
    setMessage("");
    setEditing(true);
  }

  function updateField(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // Read the image as a Data URL instead of using a temporary blob URL.
  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Please choose an image smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const imageData = reader.result;

      setImagePreview(imageData);
      setFormData((previous) => ({
        ...previous,
        image: imageData,
      }));

      setImageError(false);
      setMessage("");
    };

    reader.onerror = () => {
      setMessage("The image could not be read. Please try another file.");
    };

    reader.readAsDataURL(file);
  }

  function addTag(event) {
    event.preventDefault();

    const tag = newTag.trim();

    if (!tag) return;

    const alreadyExists = formData.tags.some(
      (existingTag) => existingTag.toLowerCase() === tag.toLowerCase()
    );

    if (alreadyExists) {
      setMessage("That tag has already been added.");
      return;
    }

    setFormData((previous) => ({
      ...previous,
      tags: [...previous.tags, tag],
    }));

    setNewTag("");
    setMessage("");
  }

  function removeTag(tagToRemove) {
    setFormData((previous) => ({
      ...previous,
      tags: previous.tags.filter((tag) => tag !== tagToRemove),
    }));
  }

  function saveProfile(event) {
    event.preventDefault();

    if (!formData.name.trim()) {
      setMessage("Please enter your name.");
      return;
    }

    setProfile({
      ...formData,
      name: formData.name.trim(),
      location: formData.location.trim(),
      bio: formData.bio.trim(),
      image: formData.image || "",
      tags: [...formData.tags],
    });

    setImageError(false);
    setEditing(false);
    setImagePreview("");
    setMessage("");
  }

  function cancelEditing() {
    setFormData({
      ...profile,
      tags: [...profile.tags],
    });

    setImagePreview("");
    setEditing(false);
    setNewTag("");
    setMessage("");
  }

  return (
    <>
      <Navigation />

      <main className="profile-page">
        <div className="profile-container">
          <section className="profile-card">
            <div className="profile-cover" />

            <div className="profile-card-content">
              <div className="profile-avatar-wrapper">
                {profile.image && !imageError ? (
                  <img
                    className="profile-avatar"
                    src={profile.image}
                    alt={`${profile.name}'s profile`}
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="profile-avatar-fallback">
                    {profile.name
                      .split(" ")
                      .filter(Boolean)
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                )}
              </div>

              <button
                className="profile-edit-button"
                type="button"
                aria-label="Edit profile"
                title="Edit profile"
                onClick={startEditing}
              >
                ✎
              </button>

              <div className="profile-information">
                <h1>{profile.name}</h1>

                <div className="profile-meta">
                  <span>
                    <span className="profile-meta-icon">⌖</span>
                    {profile.location || "Location not added"}
                  </span>

                  <span>
                    <span className="profile-meta-icon">▦</span>
                    Joined {profile.joined}
                  </span>
                </div>

                <p className="profile-bio">
                  {profile.bio || "Add a little information about yourself."}
                </p>

                <div className="profile-tags">
                  {profile.tags.map((tag, index) => (
                    <span
                      className={`profile-tag ${
                        index % 2 === 0
                          ? "profile-tag-pink"
                          : "profile-tag-green"
                      }`}
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}

                  {profile.tags.length === 0 && (
                    <span className="profile-empty-tags">
                      No tags added yet
                    </span>
                  )}
                </div>
              </div>
            </div>
          </section>

          {editing && (
            <section className="profile-editor-card">
              <h2>Edit Your Profile</h2>
              <p className="profile-editor-description">
                Update your information so other moms can get to know you.
              </p>

              <form onSubmit={saveProfile} className="profile-edit-form">
                <label htmlFor="profile-name">Full Name *</label>
                <input
                  id="profile-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={updateField}
                  placeholder="Enter your name"
                  maxLength={80}
                  required
                />

                <label htmlFor="profile-location">Location</label>
                <input
                  id="profile-location"
                  name="location"
                  type="text"
                  value={formData.location}
                  onChange={updateField}
                  placeholder="Your city or neighborhood"
                  maxLength={100}
                />

                <label htmlFor="profile-bio">About Me</label>
                <textarea
                  id="profile-bio"
                  name="bio"
                  value={formData.bio}
                  onChange={updateField}
                  placeholder="Tell other moms a little about yourself..."
                  rows={4}
                  maxLength={500}
                />

                <p className="profile-character-count">
                  {formData.bio.length}/500 characters
                </p>

                <label htmlFor="profile-image-file">
                  Choose Profile Picture
                </label>
                <input
                  id="profile-image-file"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                />

                <p className="profile-editor-hint">
                  Select a picture from your computer or phone. Maximum file
                  size: 5 MB.
                </p>

                {imagePreview && (
                  <div className="profile-image-preview">
                    <img
                      src={imagePreview}
                      alt="Profile picture preview"
                    />
                    <span>Picture preview</span>
                  </div>
                )}

                <label>Mom Tags</label>

                <div className="profile-edit-tags">
                  {formData.tags.map((tag) => (
                    <span className="profile-edit-tag" key={tag}>
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        aria-label={`Remove ${tag}`}
                        title={`Remove ${tag}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="profile-add-tag-row">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(event) => setNewTag(event.target.value)}
                    placeholder="Add a tag, e.g. Working Mom"
                    maxLength={40}
                    aria-label="New mom tag"
                  />

                  <button
                    type="button"
                    className="profile-add-tag-button"
                    onClick={addTag}
                  >
                    Add Tag
                  </button>
                </div>

                {message && (
                  <p className="profile-editor-message" role="alert">
                    {message}
                  </p>
                )}

                <div className="profile-edit-actions">
                  <button type="submit" className="profile-save-button">
                    Save Changes
                  </button>

                  <button
                    type="button"
                    className="profile-cancel-button"
                    onClick={cancelEditing}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </section>
          )}

          <section className="profile-stats" aria-label="Profile statistics">
            <div className="profile-stat-card">
              <strong>{12 + connectedMothers.length}</strong>
              <span>Connections</span>
            </div>

            <div className="profile-stat-card">
              <strong>{5 + joinedMeetups.length}</strong>
              <span>Meetups</span>
            </div>

            <div className="profile-stat-card">
              <strong>{postCount}</strong>
              <span>Posts</span>
            </div>
          </section>

          <section className="profile-activity-card">
            <h2>Recent Activity</h2>

            <div className="profile-activity-list">
              {initialActivities.map((activity) => (
                <article
                  className="profile-activity-item"
                  key={activity.highlight}
                >
                  <div
                    className={`profile-activity-icon activity-${activity.color}`}
                    aria-hidden="true"
                  >
                    {activity.icon}
                  </div>

                  <div className="profile-activity-details">
                    <p>
                      {activity.title} <strong>{activity.highlight}</strong>
                    </p>
                    <span>{activity.time}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Profile;
