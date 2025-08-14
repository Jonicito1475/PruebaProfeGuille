import {
  IonButton,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTitle,
  IonToolbar,
  IonText,
  useIonToast,
} from "@ionic/react"
import React, { useEffect, useState } from "react"
import { loginUser, getSession } from "../services/auth"
import { useHistory, Link } from "react-router-dom"

export default function Login  ()  {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [present] = useIonToast()
  const history = useHistory()

  useEffect(() => {
    getSession().then((s) => {
      if (s?.username) history.replace("/gallery")
    })
  }, [history])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await loginUser(username.trim(), password)
      present({ message: "Sesión iniciada", duration: 1200, position: "top" })
      history.replace("/gallery")
    } catch (error: any) {
      present({
        message: error.message ?? "Error al iniciar sesión",
        duration: 1200,
        color: "danger",
        position: "top",
      })
    }
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Iniciar Sesión</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <form onSubmit={onSubmit}>
          <IonList>
            <IonItem>
              <IonLabel position="stacked">Usuario</IonLabel>
              <IonInput
                value={username}
                onIonChange={(e) => setUsername(e.detail.value ?? "")}
                required
              />
            </IonItem>
            <IonItem>
              <IonLabel position="stacked">Contraseña</IonLabel>
              <IonInput
                value={password}
                onIonChange={(e) => setPassword(e.detail.value ?? "")}
                required
              />
            </IonItem>
          </IonList>
          <IonButton expand="block" type="submit" className="ion-margin-top">
            Iniciar Sesión
          </IonButton>
        </form>
        <IonText>
          Para usar el cholito primero debes hacer inicio de sesión jaja slsds{" "}
          <Link to="/register">Registrate</Link>
        </IonText>
      </IonContent>
    </IonPage>
  )
}
