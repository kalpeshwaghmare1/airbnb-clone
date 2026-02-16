# Airbnb Clone

A full-stack Airbnb clone application built with Node.js, Express, MongoDB, and Tailwind CSS.

## Features

- **Host Homes**: Users can sign up as hosts and list their properties.
- **Book Stays**: (In Progress) Users can browse and book homes.
- **Authentication**: Secure login and signup using JWT.
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS.

## Screenshots

<p align="center">
  <img src="assets/screenshots/desktop-view.png" alt="Desktop View" width="45%" style="margin-right: 10px;" />
  <img src="assets/screenshots/mobile-view.png" alt="Mobile View" width="20%" />
</p>

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Frontend**: EJS Templating, Tailwind CSS
- **Authentication**: JSON Web Tokens (JWT)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas URI or local MongoDB instance

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd airbnb-clone
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up environment variables:
    Create a `.env` file in the root directory and add:
    ```env
    PORT=3000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret_key
    ```

4.  Build CSS (Tailwind):
    ```bash
    npm run tailwind
    ```

5.  Start the server:
    ```bash
    npm start
    ```

6.  Visit `http://localhost:3000` in your browser.

## Contributing

1.  Fork the project.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

## License

Distributed under the MIT License. See `LICENSE` for more information.
