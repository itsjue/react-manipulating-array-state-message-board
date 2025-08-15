import { useState } from "react";

function MessageBoard() {

  const [messages, setMessages] = useState([])
  const [messageText, setMessageText] = useState("")

  function handleSubmit(e) {
    e.preventDefault();
    setMessages(prev => [...prev, messageText])
    setMessageText("")
  }

  function handleDelete(index) {
    setMessages(prevM => prevM.filter((__, i) => i !== index))
  }

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <form action="" onSubmit={handleSubmit}>
          <label>
            <input
              id="message-text"
              name="message-text"
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Enter message here"
            />
          </label>
          <button className="submit-message-button">Submit</button>
        </form>
      </div>
      <div class="board">
        {messages.map((message, index) =>
          <div className="message">
            <h1>{message}</h1>
            <button onClick={() => handleDelete(index)} className="delete-button">x</button>
          </div>
        )}

      </div>
    </div>
  );
}

export default MessageBoard;