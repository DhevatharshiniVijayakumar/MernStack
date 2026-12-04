
import React, { useEffect, useState } from "react";
import {
  MessageCircle,
  Plus,
  Send,
  LogOut,
  Trash2,
  Menu,
  X,
  Bot,
  User,
  Sparkles
} from "lucide-react";

import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const [token, setToken] = useState(
    localStorage.getItem("token") || ""
  );

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const [isRegister, setIsRegister] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [conversations, setConversations] = useState([]);
  const [activeChat, setActiveChat] = useState(null);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState("");

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // API HELPER
  const apiRequest = async (path, options = {}) => {
    const response = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token
          ? { Authorization: `Bearer ${token}` }
          : {}),
        ...options.headers
      }
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    return data;
  };

  // LOAD CHAT HISTORY
  const loadConversations = async () => {
    try {
      const data = await apiRequest("/chat/conversations");
      setConversations(data);
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      loadConversations();
    }
  }, [token]);

  // LOGIN AND REGISTER
  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    setAuthLoading(true);

    try {
      const endpoint = isRegister
        ? "/auth/register"
        : "/auth/login";

      const body = isRegister
        ? form
        : {
            email: form.email,
            password: form.password
          };

      const response = await fetch(`${API}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setToken(data.token);
      setUser(data.user);
      setForm({ name: "", email: "", password: "" });

    } catch (error) {
      setError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // CREATE NEW CHAT
  const createNewChat = async () => {
    try {
      setError("");

      const data = await apiRequest("/chat/conversations", {
        method: "POST"
      });

      setConversations((prev) => [data, ...prev]);
      setActiveChat(data);
      setSidebarOpen(false);

    } catch (error) {
      setError(error.message);
    }
  };

  // OPEN EXISTING CHAT
  const openChat = async (id) => {
    try {
      setError("");

      const data = await apiRequest(
        `/chat/conversations/${id}`
      );

      setActiveChat(data);
      setSidebarOpen(false);

    } catch (error) {
      setError(error.message);
    }
  };

  // SEND MESSAGE
  const sendMessage = async (e) => {
    e.preventDefault();

    if (!input.trim() || loading) return;

    let chat = activeChat;

    if (!chat) {
      try {
        const newChat = await apiRequest(
          "/chat/conversations",
          { method: "POST" }
        );

        chat = newChat;
        setActiveChat(newChat);
        setConversations((prev) => [newChat, ...prev]);

      } catch (error) {
        setError(error.message);
        return;
      }
    }

    const message = input.trim();

    setInput("");
    setLoading(true);
    setError("");

    // Show user's message immediately
    setActiveChat((prev) => ({
      ...prev,
      messages: [
        ...(prev?.messages || []),
        { role: "user", content: message }
      ]
    }));

    try {
      const data = await apiRequest(
        `/chat/conversations/${chat._id}/messages`,
        {
          method: "POST",
          body: JSON.stringify({ message })
        }
      );

      setActiveChat(data.conversation);

      setConversations((prev) =>
        prev.map((item) =>
          item._id === chat._id
            ? {
                ...item,
                title: data.conversation.title,
                updatedAt: data.conversation.updatedAt
              }
            : item
        ).sort(
          (a, b) =>
            new Date(b.updatedAt) - new Date(a.updatedAt)
        )
      );

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // DELETE CHAT
  const deleteChat = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this chat?"
    );

    if (!confirmed) return;

    try {
      await apiRequest(`/chat/conversations/${id}`, {
        method: "DELETE"
      });

      setConversations((prev) =>
        prev.filter((item) => item._id !== id)
      );

      if (activeChat?._id === id) {
        setActiveChat(null);
      }

    } catch (error) {
      setError(error.message);
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken("");
    setUser(null);
    setActiveChat(null);
    setConversations([]);
  };

  // AUTH SCREEN
  if (!token) {
    return (
      <div className="auth-page">
        <div className="auth-card">

          <div className="auth-logo">
            <div className="logo-icon">
              <Bot size={30} />
            </div>
            <h1>ChatFlow</h1>
            <p>Your personal chatbot assistant</p>
          </div>

          <h2>
            {isRegister ? "Create Account" : "Welcome Back"}
          </h2>

          <p className="auth-subtitle">
            {isRegister
              ? "Create your account to start chatting."
              : "Login to continue your conversations."}
          </p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleAuth}>

            {isRegister && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                minLength={6}
                required
              />
            </div>

            <button
              className="auth-button"
              type="submit"
              disabled={authLoading}
            >
              {authLoading
                ? "Please wait..."
                : isRegister
                  ? "Create Account"
                  : "Login"}
            </button>

          </form>

          <p className="switch-auth">
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
            >
              {isRegister ? "Login" : "Register"}
            </button>
          </p>

        </div>
      </div>
    );
  }

  // CHAT APPLICATION
  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>

        <div className="sidebar-header">
          <div className="brand">
            <Bot size={27} />
            <span>ChatFlow</span>
          </div>

          <button
            className="icon-button mobile-close"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <button
          className="new-chat-button"
          onClick={createNewChat}
        >
          <Plus size={19} />
          New Chat
        </button>

        <div className="history-heading">
          <span>RECENT CONVERSATIONS</span>
        </div>

        <div className="history-list">

          {conversations.map((chat) => (
            <div
              key={chat._id}
              className={`history-item ${
                activeChat?._id === chat._id ? "selected" : ""
              }`}
            >
              <button
                className="history-title"
                onClick={() => openChat(chat._id)}
              >
                <MessageCircle size={17} />
                <span>{chat.title}</span>
              </button>

              <button
                className="delete-button"
                onClick={() => deleteChat(chat._id)}
                title="Delete conversation"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}

          {conversations.length === 0 && (
            <p className="empty-history">No conversations yet.</p>
          )}

        </div>

        <div className="sidebar-profile">
          <div className="avatar">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>

          <div className="profile-details">
            <strong>{user?.name}</strong>
            <span>{user?.email}</span>
          </div>

          <button
            className="logout-button"
            onClick={logout}
            title="Logout"
          >
            <LogOut size={19} />
          </button>
        </div>

      </aside>

      {/* MAIN CHAT */}
      <main className="main-chat">

        <header className="chat-header">

          <button
            className="icon-button mobile-menu"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div className="header-title">
            <div className="bot-avatar">
              <Bot size={21} />
            </div>

            <div>
              <h3>ChatFlow Assistant</h3>
              <span className="online-status">
                <span className="status-dot"></span>
                Basic chatbot
              </span>
            </div>
          </div>

          <div className="header-right">
            <Sparkles size={19} />
            <span>Chat Assistant</span>
          </div>

        </header>

        <section className="messages-area">

          {!activeChat ? (
            <div className="welcome-screen">

              <div className="welcome-icon">
                <Bot size={42} />
              </div>

              <h1>Hello, {user?.name?.split(" ")[0]}! 👋</h1>

              <h2>How can I help you today?</h2>

              <p>
                Ask me anything about programming, technology
                or general topics.
              </p>

              <div className="suggestion-grid">

                {[
                  "What is JavaScript?",
                  "Explain React",
                  "What is Node.js?",
                  "What is an API?"
                ].map((item) => (
                  <button
                    key={item}
                    className="suggestion-card"
                    onClick={() => setInput(item)}
                  >
                    <MessageCircle size={17} />
                    {item}
                  </button>
                ))}

              </div>

            </div>
          ) : (
            <div className="messages-list">

              {activeChat.messages.map((msg, index) => (
                <div
                  key={index}
                  className={`message-row ${msg.role}`}
                >

                  <div className="message-avatar">
                    {msg.role === "user"
                      ? <User size={18} />
                      : <Bot size={18} />}
                  </div>

                  <div className="message-content">
                    <strong>
                      {msg.role === "user" ? "You" : "Assistant"}
                    </strong>

                    <p>{msg.content}</p>
                  </div>

                </div>
              ))}

              {loading && (
                <div className="message-row bot">
                  <div className="message-avatar">
                    <Bot size={18} />
                  </div>

                  <div className="message-content">
                    <strong>Assistant</strong>
                    <p className="typing">Thinking...</p>
                  </div>
                </div>
              )}

            </div>
          )}

          {error && (
            <div className="chat-error">{error}</div>
          )}

        </section>

        {/* MESSAGE INPUT */}
        <div className="input-section">

          <form className="message-form" onSubmit={sendMessage}>

            <input
              type="text"
              placeholder="Message ChatFlow..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              title="Send message"
            >
              <Send size={19} />
            </button>

          </form>

          <p className="input-note">
            ChatFlow uses predefined responses. It may not
            understand every question.
          </p>

        </div>

      </main>

    </div>
  );
}

export default App;
