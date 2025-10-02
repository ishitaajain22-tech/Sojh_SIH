import { useEffect } from "react";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebaseAuth"; 

export default function Signout() {
  const navigate = useNavigate();

  useEffect(() => {
    async function logoutAndRedirect() {
      try {
        await signOut(auth);
        navigate("/signup", { replace: true });
      } catch (error) {
        console.error("Error signing out:", error);
        // Optionally handle error here or show message
      }
    }
    logoutAndRedirect();
  }, [navigate]);

  return (
    <div style={{ padding: 32, textAlign: "center" }}>
      <p>Signing out...</p>
    </div>
  );
}
