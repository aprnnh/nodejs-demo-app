# nodejs-demo-app
# nodejs-demo-app: CI/CD with GitHub Actions

A small Node.js web app. On every push to `main`, GitHub Actions tests it,
builds a Docker image and pushes it to DockerHub.

## Pipeline (.github/workflows/main.yml)
1. test: runs `npm test` on Node.js 24.
2. build-and-push: runs only if tests pass. Tags the image `latest` and with the commit SHA.

## Secrets required
DOCKERHUB_USERNAME and DOCKERHUB_TOKEN

## Run the image
    docker run -p 3000:3000 <dockerhub-username>/nodejs-demo-app:latest
