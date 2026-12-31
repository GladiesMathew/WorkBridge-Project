// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "../Style.css";

// function Categories() {
//     const navigate = useNavigate();

//     const categories = [
//         {
//             name: "Web Development",
//             description: "Find developers for websites, web applications and frontend or backend projects.",
//             icon: "💻"
//         },
//         {
//             name: "Graphic Design",
//             description: "Explore creative designers for logos, branding and digital designs.",
//             icon: "🎨"
//         },
//         {
//             name: "Content Writing",
//             description: "Connect with writers for blogs, articles and website content.",
//             icon: "✍️"
//         },
//         {
//             name: "Mobile Development",
//             description: "Find developers for Android, iOS and mobile applications.",
//             icon: "📱"
//         },
//         {
//             name: "Digital Marketing",
//             description: "Discover professionals for SEO, social media and online marketing.",
//             icon: "📈"
//         },
//         {
//             name: "Data Entry",
//             description: "Find skilled professionals for data processing and documentation.",
//             icon: "📊"
//         }
//     ];

//     const handleCategoryClick = (category) => {
//         navigate(`/category/${encodeURIComponent(category)}`);
//     };

//     return (
//         <div className="categories-page">

//             <section className="categories-hero">
//                 <p className="section-label">EXPLORE OUR TALENT</p>

//                 <h1>
//                     Find the Right Freelancer
//                     <span> for Every Skill</span>
//                 </h1>

//                 <p>
//                     Explore talented professionals across different fields.
//                     Choose a category and discover freelancers with the skills
//                     you need for your next project.
//                 </p>
//             </section>

//             <section className="categories-list-section">

//                 <h2>Explore Freelancers by Category</h2>

//                 <p>
//                     Select your preferred field to discover talented freelancers.
//                 </p>

//                 <div className="categories-page-grid">

//                     {categories.map((category) => (

//                         <div
//                             className="category-page-card"
//                             key={category.name}
//                         >

//                             <div className="category-icon">
//                                 {category.icon}
//                             </div>

//                             <h3>{category.name}</h3>

//                             <p>{category.description}</p>

//                             <button
//                                 onClick={() =>
//                                     handleCategoryClick(category.name)
//                                 }
//                             >
//                                 Explore Freelancers →
//                             </button>

//                         </div>

//                     ))}

//                 </div>

//             </section>

//         </div>
//     );
// }

// export default Categories;



import React from "react";
import { useNavigate } from "react-router-dom";
import "../Style.css";

function Categories() {
    const navigate = useNavigate();

    const categories = [
        {
            name: "Web Development",
            description: "Find developers for websites, web applications and frontend or backend projects.",
            icon: "💻"
        },
        {
            name: "Graphic Design",
            description: "Explore creative designers for logos, branding and digital designs.",
            icon: "🎨"
        },
        {
            name: "Content Writing",
            description: "Connect with writers for blogs, articles and website content.",
            icon: "✍️"
        },
        {
            name: "Mobile Development",
            description: "Find developers for Android, iOS and mobile applications.",
            icon: "📱"
        },
        {
            name: "Digital Marketing",
            description: "Discover professionals for SEO, social media and online marketing.",
            icon: "📈"
        },
        {
            name: "Data Entry",
            description: "Find skilled professionals for data processing and documentation.",
            icon: "📊"
        }
    ];

    const handleCategoryClick = (category) => {
        navigate(`/category/${encodeURIComponent(category)}`);
    };

    return (
        <div className="categories-page bg-light min-vh-100">

            {/* Hero Section */}
            <section className="bg-white text-center py-5 border-bottom">
                <div className="container py-3">

                    <span className="badge rounded-pill bg-primary-subtle text-primary px-3 py-2 mb-3">
                        EXPLORE OUR TALENT
                    </span>

                    <h1 className="fw-bold text-dark mb-3">
                        Find the Right Freelancer
                        <span className="text-primary"> for Every Skill</span>
                    </h1>

                    <p className="text-secondary mx-auto mb-0"
                       style={{ maxWidth: "650px", lineHeight: "1.8" }}>
                        Explore talented professionals across different fields.
                        Choose a category and discover freelancers with the skills
                        you need for your next project.
                    </p>

                </div>
            </section>

            {/* Categories Section */}
            <section className="container py-5">

                <div className="text-center mb-5">
                    <h2 className="fw-bold text-dark">
                        Explore Freelancers by Category
                    </h2>

                    <p className="text-secondary mt-2">
                        Select your preferred field to discover talented freelancers.
                    </p>
                </div>

                <div className="row g-4">

                    {categories.map((category) => (

                        <div className="col-md-6 col-lg-4" key={category.name}>

                            <div className="card h-100 border-0 shadow-sm rounded-3 p-3">

                                <div className="card-body d-flex flex-column">

                                    <div
                                        className="rounded-3 d-flex align-items-center justify-content-center mb-3"
                                        style={{
                                            width: "60px",
                                            height: "60px",
                                            backgroundColor: "#eaf3f8",
                                            fontSize: "30px"
                                        }}
                                    >
                                        {category.icon}
                                    </div>

                                    <h5 className="card-title fw-bold text-dark">
                                        {category.name}
                                    </h5>

                                    <p className="card-text text-secondary small flex-grow-1"
                                       style={{ lineHeight: "1.7" }}>
                                        {category.description}
                                    </p>

                                    <button
                                        className="btn btn-primary mt-3 align-self-start"
                                        onClick={() =>
                                            handleCategoryClick(category.name)
                                        }
                                    >
                                        Explore Freelancers →
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

        </div>
    );
}

export default Categories;
