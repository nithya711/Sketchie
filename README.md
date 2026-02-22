
<div  align="center">
    <h1  align="center">~ Sketchie ~</h1>  
    <p  align="center">
        A real-time collaborative whiteboard application that allows multiple users to draw and interact on the same canvas simultaneously.
        <br  />
    </p>
</div>

## Features  

- Real-time drawing
- Multi-user collaboration
- Instant updates using WebSockets
- Clear board functionality
- Smooth canvas rendering
- Fast and responsive UI

---
  
## Screenshot

<img  src="./assets/sketchie.png"  alt="Screenshot"  width="800"  height="419"/>  

---  

## Built With  

-  **Frontend:** [![React][React.js]][React-url] ![Javascript][JavaScript] ![Css][CSS]

-  **Backend:** [![Node][Node.js]][Node-url] [![Express][Express.js]][Express-url]

-  **Real-time Communication:** [![Socketio][Socket.io]][Socketio-url]   

---  

## Installation  

#### 1️. Clone the Repository  

```bash
git  clone  https://github.com/nithya711/Sketchie.git
```  

#### 2. Install the necessary packages  

```bash
cd  client
npm  install  

cd  server
npm  install
```

#### 3. Create a .env file in the server directory

```bash
PORT  =  "3000"
```

#### 4. Run the Application

Start the backend server

```bash
cd  server
npm  run dev
```  

Start the frontend

```bash
cd  client
npm  run dev
```

[React.js]: https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB
[React-url]: https://reactjs.org/
 
[Express.js]:https://img.shields.io/badge/Express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB
[Express-url]: https://expressjs.com/

[Node.js]:https://img.shields.io/badge/Node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white
[Node-url]: https://nodejs.org/

[JavaScript]:https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=000

[CSS]:https://img.shields.io/badge/CSS-639?style=for-the-badge&logo=css&logoColor=fff

[Socket.io]:https://img.shields.io/badge/socket.io-white?style=for-the-badge&logoColor=%23ffffff&color=%23ffffff
[socketio-url]: https://socket.io/