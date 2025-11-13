📖 Overview
This is a real-time chatting application built using the MERN Stack (MongoDB, Express.js, React.js, Node.js) and Socket.io for instant communication.
It allows users to:

Register and log in securely

Chat with other users in real time

See when users are online or offline

View unseen message counts

Upload profile pictures and update bio

Share images directly in chat.
The app delivers a modern, modern Chat apps UI experience with smooth auto-scroll, responsive layouts, and real-time updates.


⚡Key Features

✅User Authentication

Users can sign up, log in, and manage their profiles with personalized bios and profile pictures.

✅Real-Time Messaging:

Built with Socket.io, enabling instant delivery and syncing of messages across users.

✅Image Sharing

Users can upload and send images directly in chat.

✅Online/Offline Status:

Real-time user presence indicator for active chats.

✅Message Seen/Unseen Tracking:

Displays unseen message count for each conversation.

✅Profile Management

Editable profile with name, bio, and image.

✅Responsive UI

Built with Tailwind CSS, making it optimized for desktop, tablet, and mobile.

✅Clean, Modern Design:

Glassmorphic style with blur effects for a premium chat experience.

🧠 Tech Stack

| Layer                       | Technology                                          |
| --------------------------- | --------------------------------------------------- |
| **Frontend**                | React.js, Tailwind CSS, Axios                       |
| **Backend**                 | Node.js, Express.js                                 |
| **Database**                | MongoDB with Mongoose                               |
| **Real-Time Communication** | Socket.io                                           |
| **State Management**        | React Context API                                   |
| **Notifications & Alerts**  | React Hot Toast                                     |
| **Deployment**              | Vercel (Frontend), Render / MongoDB Atlas (Backend) |


⚙ Project Structure


client/

│

├── src/


│   ├── components/

│   │   ├── ChatContainer.jsx

│   │   ├── Sidebar.jsx

│   │   ├── RightSidebar.jsx


│   ├── pages/

│   │   ├── HomePage.jsx

│   │   ├── LoginPage.jsx

│   │   ├── ProfilePage.jsx


│   ├── context/

│   │   ├── AuthContext.jsx

│   │   ├── ChatContext.jsx

│   ├── assets/


│   └── App.jsx
│


server/

│   ├── models/

│   ├── routes/

│   ├── controllers/

│   ├── server.js
│

package.json
README.md


⚡ Setup Instructions

1️⃣Clone the Repository

git clone https://github.com/crazyrat3/ChatApp.git

cd Chat-App

2️⃣Install Dependencies

# Install backend dependencies

cd server && npm install

# Install frontend dependencies

cd ../client && npm install

3️⃣Create .env file in the server directory

PORT=5000

MONGO_URI=your_mongodb_uri

JWT_SECRET=your_secret


4️⃣Run the App

# Run backend

npm run server

# Run frontend


npm start

💻 How It Works

1)User Authentication :
   
On signup, users provide name, email, password, and bio.
JWT tokens manage secure sessions.

2)Profile Page

Users can upload profile images and edit their name or bio.

3)Chat System 

Users select a contact from the sidebar to start a conversation.

Messages are exchanged instantly through Socket.io.

Unseen message counts update dynamically.

4)Image Sharing :

Users can send image files (JPEG/PNG).

Files are converted to Base64 for quick transfer.

5)Real-Time Status

Active users are tracked and displayed as “Online”


🧩 Components Breakdown

| Component             | Purpose                                                 |
| --------------------- | ------------------------------------------------------- |
| **App.jsx**           | Routing and authentication guards                       |
| **HomePage.jsx**      | Main chat layout (Sidebar, ChatContainer, RightSidebar) |
| **Sidebar.jsx**       | Displays all users and their status                     |
| **ChatContainer.jsx** | Handles message rendering, image sending, auto-scroll   |
| **RightSidebar.jsx**  | Shows user profile and shared media                     |
| **ProfilePage.jsx**   | Allows profile image and bio updates                    |
| **LoginPage.jsx**     | Login/Signup flow with step-based UI                    |


📸 Screenshots
Login
<img width="1483" height="714" alt="login" src="https://github.com/user-attachments/assets/fb01bf60-ee62-4da6-b635-cfef6262ea28" />

Chat 
<img width="1224" height="692" alt="chatting app" src="https://github.com/user-attachments/assets/1474b91d-3cbc-4f43-86ac-90dfbb05c282" />

Online status
<img width="1230" height="703" alt="with online status" src="https://github.com/user-attachments/assets/16f1a4ba-02ac-4c9e-893b-c1bdcdc46087" />

Offline Status 
<img width="1233" height="684" alt="offline status" src="https://github.com/user-attachments/assets/84ba48d2-825e-4873-b489-4324633be8f7" />
Profile Page
<img width="1203" height="660" alt="Profile" src="https://github.com/user-attachments/assets/3e12fad1-19a9-409d-93bd-52f33785587b" />



🎯 Project Goals

This project was built to:

Strengthen understanding of real-time communication using Socket.io

Learn React Context API for state management

Explore responsive design and smooth user interactions

Practice secure authentication flows using JWT


Demo Link

https://chat-app-woad-nine-28.vercel.app/














