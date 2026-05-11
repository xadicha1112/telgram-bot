import axios from "axios";
import React from "react";
import "./App.css";

const App = () => {

  const sendMessage = (event) => {
    event.preventDefault();

    const token = "8649589582:AAHf9jPmmhFOsDaBMvhxXrgsEspsKw-mRFk";
    const chat_id = "8082000060";

    const url = `https://api.telegram.org/bot${token}/sendMessage`;

    const name = document.getElementById("text").value;
    const phone = document.getElementById("username").value;

    const messageContent = ` Ism: ${name}\n Telefon: ${phone}`;

    axios({
      url: url,
      method: "POST",
      data: {
        chat_id: chat_id,
        text: messageContent,
      },
    })
      .then(() => {
        alert(" Ma'lumot yuborildi");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="container">

      <form onSubmit={sendMessage} className="form">

        <h1>Contact Form</h1>

        <p>Ma'lumotlaringizni kiriting</p>

        <input
          type="text"
          id="text"
          placeholder="Ismingiz"
        />

        <input
          type="text"
          id="username"
          placeholder="Telefon raqamingiz"
        />

        <button type="submit">
          Jo'natish
        </button>

      </form>

    </div>
  );
};

export default App;