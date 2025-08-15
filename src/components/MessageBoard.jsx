import { useState } from "react";

function MessageBoard() {
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState([]);

  const handleAddMessage = (e) => {
    e.preventDefault();
    setMessages([...messages, messageText]);
    setMessageText("");
  };

  const handleDeleteMessage = (index) => {
    setMessages(messages.filter((_, i) => i !== index));
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <form className="message-input-container" onSubmit={handleAddMessage}>
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
          />
        </label>
        <button className="submit-message-button" type="submit">Submit</button>
      </form>
      <div class="board">
        {
        messages.map((m, i) => (
          <div className="message" key={i}>
            <h1>{m}</h1>
            <button type="button" className="delete-button" onClick={() => handleDeleteMessage(i)}>x</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
