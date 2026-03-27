import { Button, TextArea } from "@heroui/react";
import AppName from "./components/AppName.tsx";
import Search from "./components/Search.tsx";
import Chatbox from "./components/Chatbox.tsx";
import "./App.css";
import { useState } from "react";

const API_BASE = "http://localhost:5000";

function App() {
  const handleSearch = async () => {
    const prompt = inputValue.trim();
    if (!prompt) return;

    setChatMessages((prev) => [...prev, prompt]);
    setInputValue("");

    try {
      const url = `${API_BASE}/chat/?prompt=${encodeURIComponent(prompt)}`;
      const res = await fetch(url, { method: "GET" });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || res.statusText);
      }

      const data = await res.json(); // router returns { text: "...", citations: [...] }
      const botText =
        typeof data === "string" ? data : data?.text ?? JSON.stringify(data);

      setChatMessages((prev) => [...prev, botText]);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setChatMessages((prev) => [...prev, `Error: ${err?.message ?? err}`]);
    }
  };

  const [inputValue, setInputValue] = useState("");
  const [chatMessages, setChatMessages] = useState<string[]>([]);

  const handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(event.target.value);
  };

  return (
    <>
      <AppName displayName={"Brian's RAG Project Interface"} />
      <Chatbox>
        {chatMessages.map((message, index) => (
          <div
            key={index}
            className={`chat-message ${index % 2 === 0 ? "right" : "left"}`}
          >
            {message}
          </div>
        ))}
      </Chatbox>
      <Search>
        <TextArea
          name="query"
          className="h-24 w-150"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Ask anything"
        />
        <Button onClick={handleSearch}>Search</Button>
      </Search>
    </>
  );
}

export default App;
