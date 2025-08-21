# Chat Application

This is a simple real-time chat application built with Node.js, Express, and Socket.io. It allows users to send and receive messages instantly without the need for authentication.

## Project Structure

```
chat-app
├── package.json
├── server.js
├── public
│   ├── index.html
│   ├── styles.css
│   └── client.js
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd chat-app
   ```

2. Install the dependencies:
   ```
   npm install
   ```

## Running the Application

To start the server, run the following command:
```
node server.js
```

The application will be available at `http://localhost:3000`.

## Usage

- Open the application in multiple browser tabs or windows.
- Type your message in the input field and press Enter to send it.
- All connected users will see the messages in real-time.

## Dependencies

- Express: A web framework for Node.js.
- Socket.io: A library for real-time web applications.

## License

This project is licensed under the MIT License.