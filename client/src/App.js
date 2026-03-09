import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";

// Main Content Pages
import QuestionsPage from "./pages/QuestionsPage";
import AskQuestionPage from "./pages/AskQuestion";
import QuestionDetailPage from "./pages/QuestionDetail"; // Imported as QuestionDetailPage

// Entry Pages
import WelcomePage from "./pages/Welcome";
import LoginPage from "./pages/Login";

// Sidebar & Settings Pages
import AboutPage from "./pages/AboutPage";
import ProductsPage from "./pages/ProductsPage";
import TeamsPage from "./pages/TeamsPage";
import TagsPage from "./pages/TagsPage";
import ChatPage from "./pages/ChatPage";
import ArticlesPage from "./pages/ArticlesPage";
import UsersPage from "./pages/UsersPage";
import CompaniesPage from "./pages/CompaniesPage";
import ChallengesPage from "./pages/ChallengesPage";
import DiscussionPage from "./pages/Discussion";
import Feedback from "./pages/Feedback";
import PreferencesPage from "./pages/PreferencesPage";
import SettingsPage from "./pages/SettingsPage";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* --- Entry Flow --- */}
          <Route path="/" element={<WelcomePage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* --- Main App Flow --- */}
          <Route path="/questions" element={<QuestionsPage />} />
          <Route path="/ask-question" element={<AskQuestionPage />} />
          
          {/* FIX 1: Changed path to "/questions/:id" to match the Link in QuestionsPage.jsx
              FIX 2: Changed element to <QuestionDetailPage /> to match the import name
          */}
          <Route path="/questions/:id" element={<QuestionDetailPage />} />

          {/* --- Navigation & Sidebar Routes --- */}
          <Route path="/home" element={<QuestionsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/teams" element={<TeamsPage />} />
          <Route path="/tags" element={<TagsPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/companies" element={<CompaniesPage />} />
          <Route path="/challenges" element={<ChallengesPage />} />
          <Route path="/discussion" element={<DiscussionPage />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/preferences" element={<PreferencesPage />} />
          
          {/* --- System Routes --- */}
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;