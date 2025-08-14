import {
  IonButton,
  IonHeader,
  IonContent,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTitle,
  IonToolbar,
  useIonToast,
} from "@ionic/react"
import React, { useState } from "react"
import { registerUser } from "../services/auth"
import { useHistory } from "react-router-dom"

export default function Register  ()  {
  const [username, setUsername] = useState("")
  const [pass1, setPass1] = useState("")
  const [pass2, setPass2] = useState("")
  const [present] = useIonToast()
  const history = useHistory()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (pass1 !== pass2) {
      present({
        message: "Las contraseñas no coinciden",
        duration: 1800,
        color: "warning",
      })
      return
    }
    try {
      await registerUser(username.trim(), pass1)
      present({
        message: "Usuario registrado",
        duration: 1200,
        position: "top",
      })
      history.replace("/login")
    } catch (err: any) {
      present({
        message: err.message ?? "Error al registrar",
        duration: 1800,
        color: "danger",
      })
    }
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Registro</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <form onSubmit={onSubmit}>
          <IonList inset={true}>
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
                type="password"
                value={pass1}
                onIonChange={(e) => setPass1(e.detail.value ?? "")}
                required
              />
            </IonItem>
            <IonItem>
              <IonLabel position="stacked">Repetir contraseña</IonLabel>
              <IonInput
                type="password"
                value={pass2}
                onIonChange={(e) => setPass2(e.detail.value ?? "")}
                required
              />
            </IonItem>
          </IonList>
          <IonButton expand="block" type="submit" className="ion-margin-top">
            Crear cuenta
          </IonButton>
        </form>
      </IonContent>
    </IonPage>
  )
}
