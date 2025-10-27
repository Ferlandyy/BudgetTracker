import React, { useState } from "react";
import {
  IonPage,
  IonContent,
  IonButton,
  IonText,
  IonLabel,
} from "@ionic/react";
import { useAuth } from "../auth/AuthContext";
import { Link, useHistory } from "react-router-dom";
import logo from "../assets/logo.png"; // same logo as login

const Register: React.FC = () => {
  const { register } = useAuth();
  const history = useHistory();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await register(email, password);
      history.push("/tabs/home");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent
        fullscreen
        style={{
          backgroundColor: "#dfe9f3",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            maxWidth: 400,
            background: "#ffffff",
            padding: 30,
            borderRadius: 16,
            boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
            margin: "auto",
          }}
        >
          <img
            src={logo}
            alt="Budget Planner"
            style={{ width: 200, marginBottom: 10 }}
          />
          <h1 style={{ color: "#3b82f6", fontWeight: 700, marginBottom: 20 }}>
            Register
          </h1>

          <form
            onSubmit={handleSubmit}
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ marginBottom: 14, textAlign: "left" }}>
              <IonLabel>Email</IonLabel>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  background: "#ffffff",
                  color: "#000000",
                  border: "1px solid #ccc",
                  borderRadius: 8,
                  padding: "10px 12px",
                  marginTop: 6,
                  width: "100%",
                  fontSize: 15,
                }}
              />
            </div>

            <div style={{ marginBottom: 14, textAlign: "left" }}>
              <IonLabel>Password</IonLabel>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  background: "#ffffff",
                  color: "#000000",
                  border: "1px solid #ccc",
                  borderRadius: 8,
                  padding: "10px 12px",
                  marginTop: 6,
                  width: "100%",
                  fontSize: 15,
                }}
              />
            </div>

            <div style={{ marginBottom: 14, textAlign: "left" }}>
              <IonLabel>Confirm Password</IonLabel>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                style={{
                  background: "#ffffff",
                  color: "#000000",
                  border: "1px solid #ccc",
                  borderRadius: 8,
                  padding: "10px 12px",
                  marginTop: 6,
                  width: "100%",
                  fontSize: 15,
                }}
              />
            </div>

            {error && (
              <IonText color="danger">
                <p style={{ marginTop: 10 }}>{error}</p>
              </IonText>
            )}

            <IonButton
              expand="block"
              type="submit"
              disabled={loading}
              style={{
                marginTop: 18,
                borderRadius: 10,
                height: 44,
                fontWeight: 600,
                "--background": "#3b82f6",
                "--color": "#ffffff",
              }}
            >
              {loading ? "Creating Account..." : "Register"}
            </IonButton>

            <p style={{ textAlign: "center", marginTop: 14 }}>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </form>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Register;
