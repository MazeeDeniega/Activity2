import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ProfileCard from "../components/ProfileCard";
import AlertBox from "../components/AlertBox";
import ProductCard from "../components/ProductCard";
import './Tab1.css';

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 1</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <h2>Profiles</h2>
        <ProfileCard name="Alice" age={25} bio="Loves coding and traveling." />
        <ProfileCard name="Bob" age={30} bio="Enjoys photography and design." />
        <ProfileCard name="Charlie" age={28} bio="Fitness enthusiast and gamer." />

        <h2>Alerts</h2>
        <AlertBox title="Success" message="Your action was successful!" type="success" />
        <AlertBox title="Warning" message="Be cautious with this step." type="warning" />
        <AlertBox title="Error" message="Something went wrong!" type="danger" />

        <h2>Products</h2>
        <ProductCard productName="Laptop" price="$999" description="High performance laptop for developers." />
        <ProductCard productName="Headphones" price="$199" description="Noise-cancelling over-ear headphones." />
        <ProductCard productName="Smartphone" price="$799" description="Latest model with advanced features." />
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
