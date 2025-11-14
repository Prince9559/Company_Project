import axios from "axios";
import { useState } from "react";
import "./startSession.css";

function StartSession() {
  const [session, setSession] = useState(null);

  const startSession = async () => {
    const res = await axios.post("http://localhost:5000/create-session");
    setSession(res.data);
  };

  return (
    <div className="admin-container">
      <div className="admin-card">
        <h1 className="admin-heading">Admin Panel</h1>

        <button className="admin-button" onClick={startSession}>
          START SESSION
        </button>

        {session && (
          <div className="session-box">
            <p><strong>Session ID:</strong> {session.unique_id}</p>
            <p><strong>Student URL:</strong> {session.userurl}</p>

            {/* Video Player */}
            <video className="admin-video" controls>
              <source src="/sample.mp4" type="video/mp4" />
            </video>
          </div>
        )}
      </div>
    </div>
  );
}

export default StartSession;
