import "./App.css";
import { AlertBox } from "./components/AlertBox";
import Text from "./components/Text";
import { UserProfileCard } from "./components/UserProfileCard";
import { ProductDisplay } from "./components/ProductDisplay";

function App() {
  const user = {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Software Engineer",
    avatarUrl: "https://example.com/avatar.jpg",
  };

  const product = {
    id: "1",
    name: "Wireless Headphones",
    price: 199.99,
    description: "High-quality wireless headphones with noise cancellation.",
    imageUrl:
      "https://images.unsplash.com/photo-1518441018131-6b3a3cbf24d1?w=1200&q=80&auto=format&fit=crop",
    inStock: true,
  };

  return (
    <div>
      <h1>Lab 9.1: Making Components</h1>
      <AlertBox
        type="success"
        message="Your profile has been updated successfully!"
        onClose={() => alert("Alert closed")}
      ></AlertBox>

      <AlertBox
        type="error"
        message="You broke it. Darn!"
        onClose={() => alert("Alert closed")}
      ></AlertBox>

      <AlertBox
        type="warning"
        message="Generic warning statement"
        onClose={() => alert("Alert closed")}
      ></AlertBox>

      <AlertBox
        type="info"
        message="Jeeze Louise!"
        onClose={() => alert("Alert closed")}
      ></AlertBox>

      <Text />

      <UserProfileCard
        user={user}
        showEmail={true}
        showRole={true}
        onEdit={(userId) => alert(`Editing user ${userId}`)}
      >
        <div className="text-sm text-gray-500">Last login: 2 hours ago</div>
      </UserProfileCard>

      <ProductDisplay
        product={product}
        showDescription
        showStockStatus
        onAddToCart={(productId) => alert(`Added product ${productId} to cart`)}
      >
        <div className="text-sm text-gray-500">Free shipping available</div>
      </ProductDisplay>
    </div>
  );
}

export default App;
