import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setForm({ name: "", email: "", message: "" });
    }, 1200);
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.infoPanel}>
        <div>
          <h2 style={styles.title}>Biz bilan bog'laning</h2>
          <p style={styles.subtitle}>
            Savollaringiz, takliflaringiz yoki shikoyatlaringizni biz bilan
            bo'lishing. Tez orada javob beramiz.
          </p>
        </div>
        <div style={styles.infoList}>
          {[
            { icon: "📍", label: "Manzil", value: "Toshkent shahri, Chilonzor tumani" },
            { icon: "📞", label: "Telefon", value: "+998 90 123 45 67" },
            { icon: "✉️", label: "Email", value: "info@myshop.uz" },
          ].map(({ icon, label, value }) => (
            <div key={label} style={styles.infoItem}>
              <div style={styles.infoIcon}>{icon}</div>
              <div>
                <p style={styles.infoLabel}>{label}</p>
                <p style={styles.infoValue}>{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form style={styles.formPanel} onSubmit={handleSubmit}>
        <div style={styles.formRow}>
          <div style={styles.field}>
            <label style={styles.label}>Ismingiz</label>
            <input
              style={styles.input}
              type="text"
              name="name"
              placeholder="Aliyev Komron"
              value={form.name}
              onChange={handleChange}
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              style={styles.input}
              type="email"
              name="email"
              placeholder="example@mail.com"
              value={form.email}
              onChange={handleChange}
            />
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Xabar</label>
          <textarea
            style={{ ...styles.input, height: "120px", resize: "none" }}
            name="message"
            placeholder="Xabaringizni yozing..."
            value={form.message}
            onChange={handleChange}
          />
        </div>

        {success && (
          <div style={styles.successMsg}>
            ✅ Xabaringiz muvaffaqiyatli yuborildi!
          </div>
        )}

        <button type="submit" style={styles.btn} disabled={loading}>
          {loading ? "⏳ Yuborilmoqda..." : "Xabarni yuborish →"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "grid",
    border: "1px solid #e0e0da",
    borderRadius: "16px",
    overflow: "hidden",
    maxWidth: "860px",
    width: "100%",
    margin: "0 auto",
  },
  infoPanel: {
    background: "#f1efe8",
    padding: "2rem 1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
  },
  title: {
    fontSize: "20px",
    fontWeight: 600,
    marginBottom: "6px",
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: "16px",
    color: "#666",
    lineHeight: 1.6,
    margin: 0,
  },
  infoList: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  infoItem: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
  },
  infoIcon: {
    width: "36px",
    height: "36px",
    borderRadius: "8px",
    background: "#fff",
    border: "1px solid #e0e0da",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    fontSize: "16px",
  },
  infoLabel: {
    fontSize: "11px",
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    margin: 0,
  },
  infoValue: {
    fontSize: "14px",
    color: "#1a1a1a",
    fontWeight: 500,
    margin: 0,
  },
  formPanel: {
    background: "#fff",
    padding: "2rem 1.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  formRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontSize: "13px",
    color: "#555",
  },
  input: {
    fontSize: "14px",
    padding: "9px 12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    background: "#f9f9f7",
    color: "#1a1a1a",
    outline: "none",
    fontFamily: "inherit",
    width: "100%",
  },
  successMsg: {
    padding: "10px 14px",
    borderRadius: "8px",
    background: "#eaf3de",
    border: "1px solid #c0dd97",
    fontSize: "14px",
    color: "#3b6d11",
  },
  btn: {
    padding: "10px 20px",
    background: "blue",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    alignSelf: "flex-start",
    fontFamily: "inherit",
    opacity: 1,
    transition: "opacity 0.15s",
  },
};