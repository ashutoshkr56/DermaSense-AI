## Run the application

Open three separate terminals and start the services in this order:

1. From the project root, run the backend:

   ```bat
   start_backend.bat
   ```

2. From the project root, run the frontend:

   ```bat
   start_frontend.bat
   ```

3. Start the records API:

   ```bat
   cd server
   node index.js
   ```

The backend runs on port `8000`, the frontend on port `3000`, and the records API on port `3001`.
