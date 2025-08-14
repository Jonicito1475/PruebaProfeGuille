import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonGrid,
  IonRow,
  IonCol,
  IonImg,
  IonButton,
  useIonToast,
} from "@ionic/react"
import { useEffect, useState } from "react"
import { CarItem } from "../@types/CarItems.types"
import { fetchCarGallery } from "../services/api"
import { getSession, logout } from "../services/auth"
import { useHistory } from "react-router-dom"

export default function Gallery () {
  const [cars, setCars] = useState<CarItem[]>([])
  const [loading, setLoading] = useState(true)
  const [present] = useIonToast()
  const history = useHistory()

  useEffect(() => {
    ;(async () => {
      const s = await getSession()
      if (!s?.username) {
        history.replace("/login")
        return
      }
      try {
        const data = await fetchCarGallery()
        setCars(data)
      } catch {
        present({
          message: "Error al cargar la galería",
          duration: 1800,
          color: "danger",
        })
      } finally {
        setLoading(false)
      }
    })()
  }, [history, present])

  const doLogout = async () => {
    await logout()
    history.replace("/login")
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Galería de Autos</IonTitle>
          <IonButton slot="end" onClick={doLogout}>
            Cerrar Sesión
          </IonButton>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        {loading ? (
          <p>Cargando…</p>
        ) : (
          <IonGrid>
            <IonRow>
              {cars.map((car) => (
                <IonCol size="6" sizeMd="4" sizeLg="3" key={car.id}>
                  <IonImg src={car.imagen} alt={`${car.marca} ${car.modelo}`} />
                  <h4>
                    {car.marca} {car.modelo}
                  </h4>
                  <p>${car.precio}</p>
                </IonCol>
              ))}
            </IonRow>
          </IonGrid>
        )}
      </IonContent>
    </IonPage>
  )
}
