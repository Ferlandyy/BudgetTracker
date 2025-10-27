import React from "react";
import {
  IonPage,
  IonContent,
  IonButton,
  IonText,
} from "@ionic/react";
import { useAuth } from "../auth/AuthContext";

const Settings: React.FC = () => {
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <IonPage>
      <IonContent
        className="ion-padding"
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          backgroundColor: "#eaf3fc",
        }}
      >
        <div
          style={{
            backgroundColor: "#ffffff",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            width: "90%",
            maxWidth: "400px",
            textAlign: "center",
          }}
        >
          <h2 style={{ color: "#2563eb", fontWeight: 600, marginBottom: "10px" }}>
            Settings
          </h2>

          <IonText color="medium">
            <p>
              Logged in as: <b>{currentUser?.email}</b>
            </p>
          </IonText>

          <IonButton
            expand="block"
            color="danger"
            style={{ marginTop: "20px" }}
            onClick={handleLogout}
          >
            Logout
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Settings;
