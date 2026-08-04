import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./resourceDetails.css";

function ResourceDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [resource, setResource] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchResource();

    }, []);

    const fetchResource = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await api.get(

                `/resources/${id}`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setResource(res.data);

        }

        catch (err) {

            console.log(err);

            alert("Unable to load resource.");

        }

        finally {

            setLoading(false);

        }

    };
    const handleDownload = async () => {

        try {

            const token = localStorage.getItem("token");

            const res = await api.get(

                `/resources/download/${id}`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            window.open(res.data.fileUrl, "_blank");

        }

        catch (err) {

            console.log(err);

            alert("Unable to download resource.");

        }

    };


    if (loading) {

        return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

    }


    if (!resource) {

        return <h2 style={{ textAlign: "center" }}>Resource Not Found</h2>;

    }


    return (

        <div className="resource-details-container">

            <button
                className="back-btn"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="resource-card">

                <h1>{resource.title}</h1>

                <p>
                    <strong>Description:</strong>
                    {" "}
                    {resource.description}
                </p>

                <p>
                    <strong>Category:</strong>
                    {" "}
                    {resource.category}
                </p>

                <p>
                    <strong>Type:</strong>
                    {" "}
                    {resource.resourceType}
                </p>

                {
                    resource.resourceType === "academics" ? (

                        <>

                            <p>
                                <strong>Subject:</strong>
                                {" "}
                                {resource.subject}
                            </p>

                            <p>
                                <strong>Department:</strong>
                                {" "}
                                {resource.department}
                            </p>

                            <p>
                                <strong>Year:</strong>
                                {" "}
                                {resource.year}
                            </p>

                            <p>
                                <strong>Semester:</strong>
                                {" "}
                                {resource.semester}
                            </p>

                        </>

                    ) : (

                        <>

                            <p>
                                <strong>Company:</strong>
                                {" "}
                                {resource.company}
                            </p>

                            <p>
                                <strong>Role:</strong>
                                {" "}
                                {resource.role}
                            </p>

                            <p>
                                <strong>Experience:</strong>
                                {" "}
                                {resource.experienceType}
                            </p>

                        </>

                    )
                }

            </div>


            <div className="uploader-card">

                <h2>Uploaded By</h2>

                <h3>{resource.uploadedBy?.fullName}</h3>

                <p>
                    {resource.uploadedBy?.department}
                </p>

                <p>
                    Year {resource.uploadedBy?.year}
                </p>

                <p>
                    {resource.uploadedBy?.bio || "No bio available."}
                </p>

                {
                    resource.uploadedBy?.linkedin && (

                        <p>

                            <a
                                href={resource.uploadedBy.linkedin}
                                target="_blank"
                                rel="noreferrer"
                            >
                                LinkedIn
                            </a>

                        </p>

                    )
                }

                {
                    resource.uploadedBy?.github && (

                        <p>

                            <a
                                href={resource.uploadedBy.github}
                                target="_blank"
                                rel="noreferrer"
                            >
                                GitHub
                            </a>

                        </p>

                    )
                }

                {
                    resource.uploadedBy?.portfolio && (

                        <p>

                            <a
                                href={resource.uploadedBy.portfolio}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Portfolio
                            </a>

                        </p>

                    )
                }

                <button
                    className="download-btn"
                    onClick={handleDownload}
                >
                    Download Resource
                </button>

            </div>

        </div>

    );

}

export default ResourceDetails;