
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

const categories = [
    "All Categories",
    "Web Development",
    "Graphic Design",
    "Content Writing",
    "Mobile Development",
    "Digital Marketing",
    "Data Entry"
];

const categorySkills = {
    "Web Development": [
        "React", "React.js", "JavaScript", "Node.js",
        "Express.js", "MongoDB", "HTML", "CSS"
    ],

    "Graphic Design": [
        "Photoshop", "Adobe Photoshop", "Illustrator",
        "Figma", "Canva", "Adobe XD"
    ],

    "Content Writing": [
        "SEO", "Blogging", "Content Writing",
        "Copywriting", "Article Writing"
    ],

    "Mobile Development": [
        "React Native", "Flutter", "Android",
        "iOS", "Kotlin", "Swift"
    ],

    "Digital Marketing": [
        "SEO", "Social Media Marketing", "Digital Marketing",
        "Google Ads", "Email Marketing"
    ],

    "Data Entry": [
        "Data Entry", "Excel", "Microsoft Excel",
        "Typing", "Data Processing"
    ]
};

function FindTalent() {
    const navigate = useNavigate();

    const [freelancers, setFreelancers] = useState([]);

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All Categories");
    const [experience, setExperience] = useState("All");
    const [rating, setRating] = useState("All");
    const [sortBy, setSortBy] = useState("newest");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // FETCH FREELANCERS
    useEffect(() => {
        fetchFreelancers();
    }, []);

    const fetchFreelancers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/users/freelancers/all");

            setFreelancers(response.data.freelancers || []);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to load freelancers"
            );
        } finally {
            setLoading(false);
        }
    };

    // PROFILE IMAGE URL
    const getImageUrl = (image) => {
        if (!image) return "";

        return image.startsWith("http")
            ? image
            : `http://localhost:8080${image}`;
    };

    // EXPERIENCE VALUE
    const getExperienceYears = (value) => {
        const years = parseFloat(value);

        return Number.isNaN(years) ? 0 : years;
    };

    // SEARCH, CATEGORY, EXPERIENCE AND RATING FILTER
    const filteredFreelancers = freelancers
        .filter((freelancer) => {

            const searchText = search.toLowerCase().trim();

            const matchesSearch =
                freelancer.name?.toLowerCase().includes(searchText) ||

                freelancer.professionalTitle?.toLowerCase().includes(searchText) ||

                freelancer.skills?.some(skill =>
                    skill.toLowerCase().includes(searchText)
                ) ||

                freelancer.education?.toLowerCase().includes(searchText);

            // CATEGORY FILTER
            const selectedSkills = categorySkills[category];

            const matchesCategory =
                category === "All Categories" ||
                freelancer.skills?.some(skill =>
                    selectedSkills.some(
                        selected =>
                            selected.toLowerCase() === skill.toLowerCase()
                    )
                );

            // EXPERIENCE FILTER
            const years = getExperienceYears(freelancer.experience);

            const matchesExperience =
                experience === "All" ||
                (experience === "0-2" &&
                    freelancer.experience &&
                    years >= 0 && years <= 2) ||
                (experience === "3-5" && years >= 3 && years <= 5) ||
                (experience === "5+" && years > 5);

            // RATING FILTER
            const averageRating = Number(freelancer.averageRating) || 0;

            const matchesRating =
                rating === "All" ||
                (rating === "4+" && averageRating >= 4) ||
                (rating === "3+" && averageRating >= 3) ||
                (rating === "2+" && averageRating >= 2);

            return matchesSearch &&
                matchesCategory &&
                matchesExperience &&
                matchesRating;
        })

        // SORTING
        .sort((a, b) => {

            if (sortBy === "newest") {
                return new Date(b.createdAt) - new Date(a.createdAt);
            }

            if (sortBy === "experience") {
                return getExperienceYears(b.experience) -
                    getExperienceYears(a.experience);
            }

            if (sortBy === "rating") {
                return (Number(b.averageRating) || 0) -
                    (Number(a.averageRating) || 0);
            }

            return 0;
        });

    // RESET FILTERS
    const resetFilters = () => {
        setSearch("");
        setCategory("All Categories");
        setExperience("All");
        setRating("All");
        setSortBy("newest");
    };

    return (
        <div className="container py-5">

            {/* PAGE HEADER */}
            <div className="text-center mb-5">

                <h2 className="fw-bold">
                    Find Talent
                </h2>

                <p className="text-muted">
                    Discover skilled freelancers and find the right
                    professionals for your projects.
                </p>

            </div>


            {/* SEARCH */}
            <div className="row g-3 mb-3">

                <div className="col-md-8">

                    <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Search by name, skills, education or profession..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                <div className="col-md-4">

                    <select
                        className="form-select form-select-lg"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >

                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}

                    </select>

                </div>

            </div>


            {/* ADVANCED FILTERS */}
            <div className="row g-3 mb-4">

                {/* EXPERIENCE */}
                <div className="col-md-3">

                    <label className="form-label fw-semibold">
                        Experience
                    </label>

                    <select
                        className="form-select"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                    >

                        <option value="All">All Experience</option>
                        <option value="0-2">0 - 2 Years</option>
                        <option value="3-5">3 - 5 Years</option>
                        <option value="5+">5+ Years</option>

                    </select>

                </div>


                {/* RATING FILTER */}
                <div className="col-md-3">

                    <label className="form-label fw-semibold">
                        Minimum Rating
                    </label>

                    <select
                        className="form-select"
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                    >

                        <option value="All">All Ratings</option>
                        <option value="4+">4+ Stars</option>
                        <option value="3+">3+ Stars</option>
                        <option value="2+">2+ Stars</option>

                    </select>

                </div>


                {/* SORT BY */}
                <div className="col-md-3">

                    <label className="form-label fw-semibold">
                        Sort By
                    </label>

                    <select
                        className="form-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >

                        <option value="newest">
                            Newest First
                        </option>

                        <option value="experience">
                            Most Experienced
                        </option>

                        <option value="rating">
                            Highest Rated
                        </option>

                    </select>

                </div>


                {/* RESET */}
                <div className="col-md-3 d-flex align-items-end">

                    <button
                        className="btn btn-outline-secondary w-100"
                        onClick={resetFilters}
                    >
                        Reset Filters
                    </button>

                </div>

            </div>


            {/* LOADING */}
            {loading && (

                <div className="text-center py-5">

                    <div className="spinner-border text-primary"></div>

                    <p className="mt-3">
                        Loading freelancers...
                    </p>

                </div>

            )}


            {/* ERROR */}
            {!loading && error && (

                <div className="alert alert-danger text-center">

                    {error}

                    <br />

                    <button
                        className="btn btn-outline-danger mt-3"
                        onClick={fetchFreelancers}
                    >
                        Try Again
                    </button>

                </div>

            )}


            {/* FREELANCER LIST */}
            {!loading && !error && (

                <>

                    <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">

                        <h5 className="fw-bold mb-0">
                            Available Freelancers
                        </h5>

                        <span className="text-muted">
                            {filteredFreelancers.length} freelancers found
                        </span>

                    </div>


                    <div className="row g-4">

                        {filteredFreelancers.map((freelancer) => (

                            <div
                                className="col-md-6 col-lg-4"
                                key={freelancer._id}
                            >

                                <div className="card h-100 shadow-sm border-0">

                                    <div className="card-body text-center p-4">

                                        {/* PROFILE IMAGE */}

                                        {freelancer.profileImage ? (

                                            <img
                                                src={getImageUrl(
                                                    freelancer.profileImage
                                                )}
                                                alt={freelancer.name}
                                                className="rounded-circle mb-3"
                                                style={{
                                                    width: "100px",
                                                    height: "100px",
                                                    objectFit: "cover"
                                                }}
                                            />

                                        ) : (

                                            <div
                                                className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                                                style={{
                                                    width: "100px",
                                                    height: "100px",
                                                    fontSize: "35px"
                                                }}
                                            >
                                                {freelancer.name
                                                    ?.charAt(0)
                                                    .toUpperCase()}
                                            </div>

                                        )}


                                        {/* NAME */}

                                        <h5 className="fw-bold mb-1">
                                            {freelancer.name}
                                        </h5>


                                        {/* PROFESSIONAL TITLE */}

                                        <p className="text-primary mb-2">
                                            {freelancer.professionalTitle ||
                                                "Freelancer"}
                                        </p>


                                        {/* RATING DISPLAY */}

                                        <div className="mb-3">

                                            {Number(freelancer.averageRating) > 0 ? (

                                                <>
                                                    <span className="text-warning">
                                                        ★★★★★
                                                    </span>

                                                    <strong className="ms-2">
                                                        {Number(
                                                            freelancer.averageRating
                                                        ).toFixed(1)}
                                                    </strong>

                                                    <span className="text-muted small ms-1">
                                                        ({freelancer.totalReviews || 0} reviews)
                                                    </span>
                                                </>

                                            ) : (

                                                <span className="text-muted small">
                                                    No ratings yet
                                                </span>

                                            )}

                                        </div>


                                        {/* EXPERIENCE */}

                                        <p className="text-muted small mb-2">

                                            <strong>Experience:</strong>{" "}

                                            {freelancer.experience ||
                                                "Not specified"}

                                        </p>


                                        {/* EDUCATION */}

                                        {freelancer.education && (

                                            <p className="text-muted small mb-2">
                                                {freelancer.education}
                                            </p>

                                        )}


                                        {/* BIO */}

                                        <p className="text-muted small">

                                            {freelancer.bio
                                                ? freelancer.bio.length > 100
                                                    ? freelancer.bio.substring(0, 100) + "..."
                                                    : freelancer.bio
                                                : "No description available."}

                                        </p>


                                        {/* SKILLS */}

                                        <div className="d-flex flex-wrap justify-content-center gap-2 my-3">

                                            {freelancer.skills
                                                ?.slice(0, 5)
                                                .map((skill, index) => (

                                                    <span
                                                        key={index}
                                                        className="badge bg-light text-dark border"
                                                    >
                                                        {skill}
                                                    </span>

                                                ))}

                                        </div>


                                        {/* VIEW PROFILE */}

                                        <button
                                            className="btn btn-primary w-100 mt-2"
                                            onClick={() =>
                                                navigate(
                                                    `/freelancer/${freelancer._id}`
                                                )
                                            }
                                        >
                                            View Profile
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>


                    {/* NO RESULTS */}

                    {filteredFreelancers.length === 0 && (

                        <div className="text-center py-5">

                            <h5>
                                No freelancers found
                            </h5>

                            <p className="text-muted">
                                Try another search or change your filters.
                            </p>

                            <button
                                className="btn btn-outline-primary"
                                onClick={resetFilters}
                            >
                                Clear Filters
                            </button>

                        </div>

                    )}

                </>

            )}

        </div>
    );
}

export default FindTalent;
