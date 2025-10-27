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
import logo from "../assets/logo.png";

const Login: React.FC = () => {
  const { login } = useAuth();
  const history = useHistory();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      await login(email, password);
      history.push("/tabs/home"); // ✅ redirect after successful login
    } catch (err: any) {
      setError("Invalid email or password.");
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
            Login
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
              {loading ? "Logging in..." : "Login"}
            </IonButton>

            <p style={{ textAlign: "center", marginTop: 14 }}>
              No account? <Link to="/register">Register</Link>
            </p>
          </form>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;
