# Dockerized Todo App

## 1. Application description
A simple Todo application. You can **create**, **view**, **update** (edit the title or mark complete) and **delete** tasks. Tasks are stored in a JSON file (`todos.json`) so they can be kept outside the container using a Docker volume.

## 2. Technologies used
- Node.js 20 and Express (backend REST API)
- HTML, CSS and JavaScript (frontend)
- JSON file storage
- Docker

## 3. Project structure
```
docker-todo/
├── server.js          # Express server and REST API
├── public/index.html  # Frontend
├── package.json
├── Dockerfile
├── .dockerignore
├── README.md
└── docker-data/       # Persistent data (mounted into the container)
    └── todos.json
```

## 4. Local setup (without Docker)
```bash
npm install
npm start
```
Open http://localhost:3000. Without Docker, data is stored in `./data/todos.json`.

## 5. Build the Docker image
```bash
docker build -t todo-app:v1 .
docker images
```

## 6. Run the container with persistent storage
**macOS / Linux**
```bash
docker run -d \
  --name todo-app \
  -p 8080:3000 \
  -v "$(pwd)/docker-data:/app/data" \
  todo-app:v1
```

**Windows PowerShell**
```powershell
docker run -d `
  --name todo-app `
  -p 8080:3000 `
  -v "${PWD}/docker-data:/app/data" `
  todo-app:v1
```

## 7. Application URL
http://localhost:8080

## 8. Volume mapping explained
`-v "$(pwd)/docker-data:/app/data"` links the folder `docker-data` on your computer to `/app/data` inside the container. The app writes `todos.json` to `/app/data` (set by `DATA_DIR`), so the file really lives in your local `docker-data/` folder. Removing the container does not delete it.

Port mapping `-p 8080:3000` forwards port 8080 on your computer to port 3000 inside the container.

## 9. Data persistence test
1. Open http://localhost:8080 and add a few tasks.
2. Check the file: `cat docker-data/todos.json`
3. Stop and remove the container:
   ```bash
   docker stop todo-app
   docker rm todo-app
   ```
4. Create it again with the same `docker run` command from step 6.
5. Refresh the browser. The tasks you created are still there.

## 10. Useful Docker commands
| Command | Purpose |
|---|---|
| `docker build -t todo-app:v1 .` | Build the image |
| `docker images` | List images |
| `docker run -d --name todo-app -p 8080:3000 -v "$(pwd)/docker-data:/app/data" todo-app:v1` | Run the container |
| `docker ps` | Show running containers |
| `docker ps -a` | Show all containers |
| `docker logs todo-app` | View application logs |
| `docker logs -f todo-app` | Follow logs live |
| `docker exec -it todo-app sh` | Open a shell inside the container |
| `docker exec todo-app cat /app/data/todos.json` | Read the data file from inside |
| `docker stop todo-app` | Stop the container |
| `docker rm todo-app` | Remove the container |
| `docker rmi todo-app:v1` | Remove the image |

## 11. Troubleshooting
- **Port already in use:** change `8080` to another port, e.g. `-p 9090:3000`.
- **Container name already in use:** run `docker rm todo-app` first.
- **Data not saving:** make sure the path after the colon is exactly `/app/data`.

## 12. Screenshots for submission
Add your screenshots in a `screenshots/` folder:
1. Successful `docker build`
2. `docker ps` showing the running container
3. App in the browser
4. `docker-data/todos.json` contents
5. `docker stop` and `docker rm`
6. New container created
7. Data still present after recreating

## 13. Live demo (GitHub Pages)
GitHub Pages cannot run Docker or Node.js, so the Pages version of `public/index.html` runs in **demo mode** (tasks saved in the browser). The full backend only runs through Docker.
