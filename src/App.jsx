import { useState, useRef, useEffect } from "react";

function App() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  const sendMessage = async () => {
    if (!message) return;

    setChat([...chat, { role: "user", text: message }]);
    setLoading(true);

    const res = await fetch("https://botback-production-9e4a.up.railway.app/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();

    setChat((prev) => [
      ...prev,
      { role: "bot", text: data.reply },
    ]);

    setLoading(false);
    setMessage("");
  };

  // ENTER PRESS SEND
  const handleKey = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  // AUTO SCROLL
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, loading]);

  return (
    <div style={styles.page}>

      <div style={styles.container}>

        <div style={styles.header}>
          AI Assistant
        </div>

        <div style={styles.chatBox}>

          {chat.map((c, i) => (
            <div
              key={i}
              style={
                c.role === "user"
                  ? styles.userRow
                  : styles.botRow
              }
            >

              <div
                style={
                  c.role === "user"
                    ? styles.userBubble
                    : styles.botBubble
                }
              >
                {c.text}
              </div>

            </div>
          ))}

          {loading && (
            <div style={styles.botRow}>
              <div style={styles.botBubble}>
                AI is typing...
              </div>
            </div>
          )}

          <div ref={chatEndRef}></div>

        </div>

        <div style={styles.inputArea}>

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Type your message..."
            style={styles.input}
          />

          <button
            onClick={sendMessage}
            style={styles.button}
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

const styles = {

  page: {
    height: "100vh",
    background: "#f1f5f9",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "10px"
  },

  container: {
    width: "100%",
    maxWidth: "750px",
    height: "90vh",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 5px 25px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden"
  },

  header: {
    background: "#2563eb",
    color: "white",
    padding: "16px",
    fontSize: "18px",
    fontWeight: "bold",
    textAlign: "center"
  },

  chatBox: {
    flex: 1,
    padding: "20px",
    overflowY: "auto",
    background: "#f8fafc"
  },

  userRow: {
    display: "flex",
    justifyContent: "flex-end",
    marginBottom: "10px"
  },

  botRow: {
    display: "flex",
    justifyContent: "flex-start",
    marginBottom: "10px"
  },

  userBubble: {
    background: "#2563eb",
    color: "white",
    padding: "10px 15px",
    borderRadius: "18px",
    maxWidth: "70%",
    fontSize: "14px"
  },

  botBubble: {
    background: "#e2e8f0",
    color: "#111",
    padding: "10px 15px",
    borderRadius: "18px",
    maxWidth: "70%",
    fontSize: "14px"
  },

  inputArea: {
    display: "flex",
    padding: "15px",
    borderTop: "1px solid #eee"
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "20px",
    border: "1px solid #ccc", 
    outline: "none"
  },

  button: {
    marginLeft: "10px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "20px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer"
  }

};

export default App;
