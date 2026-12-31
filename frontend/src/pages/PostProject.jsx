import React, { useState } from "react";
import "../Style.css";
import API from "../services/api";

function PostProject() {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    skills: "",
    budget: "",
    deadline: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const token = localStorage.getItem("token");

    const projectData = {
      ...formData,
      skills: formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill !== ""),
      budget: Number(formData.budget)
    };

    const response = await API.post(
      "/projects",
      projectData,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert(response.data.message);

    setFormData({
      title: "",
      description: "",
      category: "",
      skills: "",
      budget: "",
      deadline: ""
    });

  } catch (error) {
    console.log(error.response?.data || error.message);

    alert(
      error.response?.data?.message ||
      "Failed to post project. Please try again."
    );
  }
};

  return (
    <div className="post-project-page">

      <div className="post-project-container">

        <h1>Post a Project</h1>
        <p>Share your project requirements and find the right talent.</p>

        <form onSubmit={handleSubmit}>

          <label>Project Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter project title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Describe your project..."
            value={formData.description}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Web Development">Web Development</option>
            <option value="Design">Design</option>
            <option value="Writing">Writing</option>
            <option value="Mobile Development">Mobile Development</option>
          </select>

          <label>Required Skills</label>
          <input
            type="text"
            name="skills"
            placeholder="React, JavaScript, CSS"
            value={formData.skills}
            onChange={handleChange}
            required
          />

          <label>Budget (₹)</label>
          <input
            type="number"
            name="budget"
            placeholder="Enter your budget"
            value={formData.budget}
            onChange={handleChange}
            min="1"
            required
          />

          <label>Deadline</label>
          <input
            type="date"
            name="deadline"
            value={formData.deadline}
            onChange={handleChange}
            min={new Date().toISOString().split("T")[0]}
            required
          />

          <button type="submit">Post Project</button>

        </form>

      </div>

    </div>
  );
}

export default PostProject;
