import { useState } from "react";
import { HomePage } from "./components/HomePage";
import { AuthPage } from "./components/AuthPage";
import { Dashboard } from "./components/Dashboard";
import { ClientsPage } from "./components/ClientsPage";
import { MessagesPage } from "./components/MessagesPage";
import { ShopPage } from "./components/ShopPage";
import { ProfilePage } from "./components/ProfilePage";
import { SalePage } from "./components/SalePage";
import { Layout } from "./components/Layout";
import { AuthProvider } from "./contexts/AuthContext";
import { Toaster } from "sonner";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />;
      case "auth":
        return <AuthPage onNavigate={setCurrentPage} />;
      case "dashboard":
        return (
          <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
            <Dashboard />
          </Layout>
        );
      case "clients":
        return (
          <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
            <ClientsPage />
          </Layout>
        );
      case "messages":
        return (
          <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
            <MessagesPage />
          </Layout>
        );
      case "shop":
        return (
          <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
            <ShopPage />
          </Layout>
        );
      case "profile":
        return (
          <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
            <ProfilePage />
          </Layout>
        );
      case "sale":
        return (
          <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
            <SalePage />
          </Layout>
        );
      default:
        return <HomePage onNavigate={setCurrentPage} />;

    }
  };

  return (
    <AuthProvider>
      <Toaster 
        position="top-right" 
        richColors 
        closeButton
        toastOptions={{
          style: {
            background: '#fff',
          },
          className: 'my-toast',
        }}
      />
      {renderPage()}
    </AuthProvider>
  );
}

export default App;