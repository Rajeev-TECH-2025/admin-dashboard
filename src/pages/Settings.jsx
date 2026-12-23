
import { useEffect, useState } from "react";
import {
  User, Lock, Bell, Palette, Globe, Save, Eye, EyeOff
} from "lucide-react";

const defaultSettings = {
  name: "Admin User",
  email: "admin@example.com",
  phone: "9876543210",
  language: "English",
  currency: "INR",
  timezone: "Asia/Kolkata",
  theme: "light",
  emailNotifications: true,
  orderNotifications: true,
  marketingNotifications: false
};

function Settings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("adminpro_settings");
      return saved
        ? { ...defaultSettings, ...JSON.parse(saved) }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPassword: "",
    confirm: ""
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem("adminpro_settings", JSON.stringify(settings));
    document.documentElement.dataset.theme = settings.theme;
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value
    }));
  };

  const saveSettings = () => {
    localStorage.setItem("adminpro_settings", JSON.stringify(settings));
    setMessage("Settings saved successfully.");
    setTimeout(() => setMessage(""), 3000);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();

    if (passwords.newPassword.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirm) {
      setMessage("New password and confirmation do not match.");
      return;
    }

    setMessage(
      "Demo only: connect a secure authentication backend to change your password."
    );
    setPasswords({ current: "", newPassword: "", confirm: "" });
  };

  return (
    <div className="settings-page">
      <div className="settings-heading">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and application preferences.</p>
        </div>
        <button className="settings-save-btn" onClick={saveSettings}>
          <Save size={17} /> Save Changes
        </button>
      </div>

      {message && <div className="settings-message">{message}</div>}

      <section className="settings-section">
        <div className="settings-section-title">
          <User size={20} />
          <div>
            <h2>Profile Settings</h2>
            <p>Update your personal account information.</p>
          </div>
        </div>

        <div className="settings-grid">
          <label>
            Full Name
            <input
              value={settings.name}
              onChange={(e) => updateSetting("name", e.target.value)}
              placeholder="Enter your name"
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              value={settings.email}
              onChange={(e) => updateSetting("email", e.target.value)}
              placeholder="Enter your email"
            />
          </label>

          <label>
            Phone Number
            <input
              value={settings.phone}
              maxLength={10}
              onChange={(e) =>
                updateSetting("phone", e.target.value.replace(/\D/g, ""))
              }
              placeholder="Enter phone number"
            />
          </label>
        </div>
      </section>

      <section className="settings-section">
        <div className="settings-section-title">
          <Lock size={20} />
          <div>
            <h2>Security</h2>
            <p>Update your account password.</p>
          </div>
        </div>

        <form className="settings-password-form" onSubmit={handlePasswordChange}>
          {["current", "newPassword", "confirm"].map((field) => (
            <label key={field}>
              {field === "current"
                ? "Current Password"
                : field === "newPassword"
                ? "New Password"
                : "Confirm New Password"}

              <div className="password-input-wrap">
                <input
                  type={showPasswords ? "text" : "password"}
                  value={passwords[field]}
                  required
                  onChange={(e) =>
                    setPasswords({
                      ...passwords,
                      [field]: e.target.value
                    })
                  }
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowPasswords(!showPasswords)}
                  aria-label={showPasswords ? "Hide passwords" : "Show passwords"}
                >
                  {showPasswords ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>
          ))}

          <button className="settings-secondary-btn" type="submit">
            Update Password
          </button>
        </form>
      </section>

      <section className="settings-section">
        <div className="settings-section-title">
          <Bell size={20} />
          <div>
            <h2>Notifications</h2>
            <p>Choose which notifications you want to receive.</p>
          </div>
        </div>

        <div className="settings-options">
          {[
            ["emailNotifications", "Email Notifications", "Receive account updates by email."],
            ["orderNotifications", "Order Notifications", "Receive updates about new orders."],
            ["marketingNotifications", "Marketing Notifications", "Receive promotional updates."]
          ].map(([key, title, description]) => (
            <div className="settings-option" key={key}>
              <div>
                <strong>{title}</strong>
                <p>{description}</p>
              </div>
              <input
                type="checkbox"
                checked={settings[key]}
                onChange={(e) => updateSetting(key, e.target.checked)}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="settings-section">
        <div className="settings-section-title">
          <Palette size={20} />
          <div>
            <h2>Appearance</h2>
            <p>Choose your preferred dashboard theme.</p>
          </div>
        </div>

        <div className="settings-theme-options">
          {["light", "dark"].map((theme) => (
            <button
              key={theme}
              type="button"
              className={`theme-choice ${
                settings.theme === theme ? "selected" : ""
              }`}
              onClick={() => updateSetting("theme", theme)}
            >
              <span className={`theme-preview ${theme}`} />
              <strong>{theme === "light" ? "Light Mode" : "Dark Mode"}</strong>
              {settings.theme === theme && <span>Selected</span>}
            </button>
          ))}
        </div>
      </section>

      <section className="settings-section">
        <div className="settings-section-title">
          <Globe size={20} />
          <div>
            <h2>Regional Preferences</h2>
            <p>Set your language, currency and timezone.</p>
          </div>
        </div>

        <div className="settings-grid">
          <label>
            Language
            <select
              value={settings.language}
              onChange={(e) => updateSetting("language", e.target.value)}
            >
              <option>English</option>
              <option>Hindi</option>
            </select>
          </label>

          <label>
            Currency
            <select
              value={settings.currency}
              onChange={(e) => updateSetting("currency", e.target.value)}
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </label>

          <label>
            Timezone
            <select
              value={settings.timezone}
              onChange={(e) => updateSetting("timezone", e.target.value)}
            >
              <option value="Asia/Kolkata">India (IST)</option>
              <option value="Europe/London">London (GMT/BST)</option>
              <option value="America/New_York">New York (ET)</option>
              <option value="Asia/Dubai">Dubai (GST)</option>
            </select>
          </label>
        </div>
      </section>

      <div className="settings-bottom-action">
        <button className="settings-save-btn" onClick={saveSettings}>
          <Save size={17} /> Save All Settings
        </button>
      </div>
    </div>
  );
}

export default Settings;
