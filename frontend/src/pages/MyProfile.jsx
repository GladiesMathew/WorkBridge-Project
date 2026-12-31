
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../Style.css";

const IMAGE_BASE_URL = "http://localhost:8080";

function getImageUrl(imagePath) {
    if (!imagePath) return "";
    return imagePath.startsWith("http")
        ? imagePath
        : `${IMAGE_BASE_URL}${imagePath}`;
}

function MyProfile() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        profileImage: "",
        bio: "",
        skills: []
    });

    const [averageRating, setAverageRating] = useState(0);
    const [totalReviews, setTotalReviews] = useState(0);

    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [message, setMessage] = useState("");
    const [skillInput, setSkillInput] = useState("");

    const [selectedImage, setSelectedImage] = useState(null);
    const [previewImage, setPreviewImage] = useState("");

    // Fetch profile and rating
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await API.get("/users/myprofile", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const user = response.data.user;
                setProfile(user);

                const ratingResponse = await API.get(
                    `/reviews/rating/${user._id}`
                );

                setAverageRating(
                    ratingResponse.data.averageRating || 0
                );

                setTotalReviews(
                    ratingResponse.data.totalReviews || 0
                );

            } catch (error) {
                setMessage(
                    error.response?.data?.message ||
                    "Unable to fetch profile or rating"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [token]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setProfile(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Select profile image
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/jpg",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            setMessage("Only JPG, JPEG, PNG and WEBP images are allowed.");
            e.target.value = "";
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setMessage("Image size must be less than 2 MB.");
            e.target.value = "";
            return;
        }

        setSelectedImage(file);
        setPreviewImage(URL.createObjectURL(file));
        setMessage("");
    };

    // Upload profile image
    const handleImageUpload = async () => {
        if (!selectedImage) {
            setMessage("Please select an image first.");
            return;
        }

        const formData = new FormData();
        formData.append("profileImage", selectedImage);

        try {
            const response = await API.post(
                "/users/upload-profile-image",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProfile(response.data.user);
            setSelectedImage(null);
            setPreviewImage("");
            setMessage("Profile image uploaded successfully!");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Image upload failed."
            );
        }
    };

    // Add skill
    const addSkill = () => {
        const skill = skillInput.trim();

        if (
            skill &&
            !profile.skills.some(
                item => item.toLowerCase() === skill.toLowerCase()
            )
        ) {
            setProfile(prev => ({
                ...prev,
                skills: [...prev.skills, skill]
            }));
        }

        setSkillInput("");
    };

    // Remove skill
    const removeSkill = (skillToRemove) => {
        setProfile(prev => ({
            ...prev,
            skills: prev.skills.filter(
                skill => skill !== skillToRemove
            )
        }));
    };

    // Save profile details
    const handleSave = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
            const response = await API.put(
                "/users/updateprofile",
                {
                    name: profile.name,
                    bio: profile.bio,
                    skills: profile.skills
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProfile(response.data.user);
            setEditing(false);
            setMessage("Profile updated successfully!");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Profile update failed."
            );
        }
    };

    // Cancel editing
    const handleCancel = () => {
        setEditing(false);
        setSelectedImage(null);
        setPreviewImage("");
        setSkillInput("");
        setMessage("");
        window.location.reload();
    };

    if (loading) {
        return (
            <div className="container text-center py-5">
                <h3>Loading profile...</h3>
            </div>
        );
    }

    const displayedImage =
        previewImage || getImageUrl(profile.profileImage);

    return (
        <div className="my-profile-page py-5">
            <div className="container">

                <div className="text-center mb-4">
                    <h1 className="fw-bold">My Profile</h1>
                    <p className="text-secondary">
                        Manage your professional profile on WorkBridge
                    </p>
                </div>

                {message && (
                    <div className="alert alert-info text-center">
                        {message}
                    </div>
                )}

                <div className="card my-profile-card shadow-lg border-0 mx-auto">
                    <div className="card-body p-4 p-md-5">

                        <div className="text-center mb-4">

                            {displayedImage ? (
                                <img
                                    src={displayedImage}
                                    alt="Profile"
                                    className="my-profile-image rounded-circle"
                                />
                            ) : (
                                <div className="my-profile-placeholder rounded-circle mx-auto">
                                    {profile.name?.charAt(0).toUpperCase()}
                                </div>
                            )}

                            {editing && (
                                <div className="mt-3">

                                    <label
                                        htmlFor="profileImage"
                                        className="btn btn-outline-info"
                                    >
                                        Choose Photo
                                    </label>

                                    <input
                                        id="profileImage"
                                        type="file"
                                        accept="image/png,image/jpeg,image/jpg,image/webp"
                                        onChange={handleImageChange}
                                        hidden
                                    />

                                    {selectedImage && (
                                        <div className="mt-3">
                                            <p className="small text-secondary">
                                                {selectedImage.name}
                                            </p>

                                            <button
                                                type="button"
                                                className="btn btn-success"
                                                onClick={handleImageUpload}
                                            >
                                                Upload Photo
                                            </button>
                                        </div>
                                    )}

                                    <p className="small text-secondary mt-2">
                                        JPG, PNG or WEBP · Maximum 2 MB
                                    </p>
                                </div>
                            )}
                        </div>

                        {editing ? (
                            <form onSubmit={handleSave}>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        className="form-control profile-dark-input"
                                        value={profile.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control profile-dark-input"
                                        value={profile.email}
                                        disabled
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        About Me
                                    </label>
                                    <textarea
                                        name="bio"
                                        className="form-control profile-dark-input"
                                        rows="4"
                                        value={profile.bio || ""}
                                        onChange={handleChange}
                                        placeholder="Write something about yourself..."
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        Skills
                                    </label>

                                    <div className="input-group">
                                        <input
                                            type="text"
                                            className="form-control profile-dark-input"
                                            value={skillInput}
                                            onChange={(e) =>
                                                setSkillInput(e.target.value)
                                            }
                                            placeholder="Enter a skill"
                                        />

                                        <button
                                            type="button"
                                            className="btn btn-info"
                                            onClick={addSkill}
                                        >
                                            Add
                                        </button>
                                    </div>
                                </div>

                                <div className="d-flex flex-wrap gap-2 mb-4">
                                    {profile.skills.map((skill, index) => (
                                        <span
                                            key={index}
                                            className="badge bg-info text-dark p-2"
                                        >
                                            {skill}
                                            <button
                                                type="button"
                                                className="btn-close ms-2"
                                                onClick={() => removeSkill(skill)}
                                                aria-label={`Remove ${skill}`}
                                            />
                                        </span>
                                    ))}
                                </div>

                                <div className="d-flex flex-wrap gap-3">
                                    <button
                                        type="submit"
                                        className="btn btn-success"
                                    >
                                        Save Changes
                                    </button>

                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={handleCancel}
                                    >
                                        Cancel
                                    </button>
                                </div>

                            </form>
                        ) : (
                            <div>

                                <div className="text-center mb-4">
                                    <h2 className="fw-bold">
                                        {profile.name}
                                    </h2>
                                    <p className="text-secondary">
                                        {profile.email}
                                    </p>
                                </div>

                                <div className="profile-rating-box text-center p-4 rounded mb-4">
                                    <h4>My Rating</h4>

                                    <h2 className="rating-number">
                                        {averageRating.toFixed(1)} / 5
                                    </h2>

                                    <div className="rating-stars fs-3">
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <span
                                                key={star}
                                                style={{
                                                    color:
                                                        star <= Math.round(averageRating)
                                                            ? "#f5b400"
                                                            : "#777"
                                                }}
                                            >
                                                ★
                                            </span>
                                        ))}
                                    </div>

                                    <p className="mb-2">
                                        {totalReviews} Review(s)
                                    </p>

                                    <button
                                        type="button"
                                        className="btn btn-outline-info btn-sm"
                                        onClick={() =>
                                            navigate(`/reviews/${profile._id}`)
                                        }
                                    >
                                        View All Reviews
                                    </button>
                                </div>

                                <div className="mb-4">
                                    <h4>About Me</h4>
                                    <p>
                                        {profile.bio || "No bio added yet."}
                                    </p>
                                </div>

                                <div className="mb-4">
                                    <h4>My Skills</h4>

                                    <div className="d-flex flex-wrap gap-2">
                                        {profile.skills.length > 0 ? (
                                            profile.skills.map((skill, index) => (
                                                <span
                                                    key={index}
                                                    className="badge bg-info text-dark p-2"
                                                >
                                                    {skill}
                                                </span>
                                            ))
                                        ) : (
                                            <p>No skills added yet.</p>
                                        )}
                                    </div>
                                </div>

                                <button
                                    className="btn btn-primary"
                                    onClick={() => setEditing(true)}
                                >
                                    Edit Profile
                                </button>

                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

export default MyProfile;
