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
        <div className="row">
          <div className="col-md-4 mb-3">
            <ProfileCard 
              name="Alice" 
              age={25} 
              bio="Loves coding and traveling." 
              imageUrl="https://picsum.photos/id/1011/300/200" // nature/travel vibe
            />
          </div>
          <div className="col-md-4 mb-3">
            <ProfileCard 
              name="Bob" 
              age={30} 
              bio="Enjoys photography and design." 
              imageUrl="https://picsum.photos/id/1005/300/200" // artsy feel
            />
          </div>
          <div className="col-md-4 mb-3">
            <ProfileCard 
              name="Charlie" 
              age={28} 
              bio="Fitness enthusiast and gamer." 
              imageUrl="https://picsum.photos/id/1027/300/200" // sporty/action vibe
            />
          </div>
        </div>

        <h2>Alerts</h2>
        <AlertBox title="Success" message="Your action was successful!" type="success" />
        <AlertBox title="Warning" message="Be cautious with this step." type="warning" />
        <AlertBox title="Error" message="Something went wrong!" type="danger" />

        <h2>Products</h2>
        <div className="row">
          <div className="col-md-4 mb-3">
            <ProductCard 
              productName="Laptop" 
              price="$999" 
              description="High performance laptop for developers." 
              imageUrl="https://picsum.photos/id/180/300/200" // laptop/work desk
            />
          </div>
          <div className="col-md-4 mb-3">
            <ProductCard 
              productName="Headphones" 
              price="$199" 
              description="Noise-cancelling over-ear headphones." 
              imageUrl="https://picsum.photos/id/250/300/200" // headphone/product vibe
            />
          </div>
          <div className="col-md-4 mb-3">
            <ProductCard 
              productName="Smartphone" 
              price="$799" 
              description="Latest model with advanced features." 
              imageUrl="https://picsum.photos/id/1060/300/200" // phone/tech vibe
            />
          </div>
        </div>
        
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
