import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./studentSession.css";

function StudentSession() {
  const { unique_id } = useParams();
  const [session, setSession] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/session/${unique_id}`).then((res) => {
      setSession(res.data);
    });
  }, [unique_id]);

  if (!session)
    return <h1 className="loading-text">Loading session...</h1>;

  return (
    <div className="student-container">
      <div className="student-card">
        <h2 className="student-heading">Student Video Screen</h2>

        <video className="student-video" controls>
          <source src="/sample.mp4" type="video/mp4" />
        </video>

        <p><strong>Session ID:</strong> {session.unique_id}</p>
      </div>
    </div>
  );
}

export default StudentSession;
