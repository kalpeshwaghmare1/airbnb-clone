# Airbnb Clone

A production-ready, full-stack Airbnb clone application built with Node.js, Express, MongoDB, and Tailwind CSS. This project demonstrates professional backend development practices, focusing on security, scalability, and code quality.

## Features

### Core Functionality
- **Host Homes**: Users can sign up as hosts, list their properties with images, and manage their listings.
- **Book Stays**: Users can search for homes, view details, and book stays with automatic date overlap prevention.
- **Favorites**: Users can save their favorite homes for quick access using atomic database operations.
- **Authentication**: Secure user registration and login system using JSON Web Tokens (JWT) and HTTP-only cookies.

### Security & Reliability (New)
- **Security Headers**: Implemented `Helmet.js` to set secure HTTP headers (XSS Filter, HSTS, etc.).
- **Content Security Policy (CSP)**: Strict CSP configured to prevent Cross-Site Scripting (XSS) while allowing necessary assets (Google Fonts, Maps).
- **Rate Limiting**: Integrated `express-rate-limit` to protect against brute-force and DDoS attacks.
- **Input Sanitization**: All user inputs are validated and sanitized to prevent injection attacks.
- **Secure File Uploads**: Image filenames are generated using cryptographic random bytes to prevent collisions and predictability.
- **Robust Error Handling**: Centralized error handling architecture that catches operational errors and serves user-friendly 500/404 pages without crashing the server.

### UI/UX
- **Responsive Design**: Fully responsive UI built with Tailwind CSS, looking great on mobile, tablet, and desktop.
- **Interactive Elements**: Modern, unobtrusive JavaScript for modal interactions and dynamic content.
- **Visual Polish**: High-quality image rendering with "Cinematic Blur" backgrounds for varying aspect ratios.

## Screenshots

<p align="center">
  <img src="assets/screenshots/desktop-view.png" alt="Desktop View" width="45%" style="margin-right: 10px;" />
  <img src="assets/screenshots/mobile-view.png" alt="Mobile View" width="20%" />
</p>

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **Frontend**: EJS Templating, Tailwind CSS
- **Authentication**: JWT (JSON Web Tokens), BCrypt.js
- **Security**: Helmet, Express Rate Limit, Crypto, Express Validator
- **File Handling**: Multer

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- MongoDB Atlas URI or local MongoDB instance

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd airbnb-clone
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root directory and add the following:
    ```env
    PORT=3000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_super_secret_jwt_key
    ```

4.  **Build CSS (Tailwind):**
    ```bash
    npm run tailwind
    ```

5.  **Start the server:**
    ```bash
    npm start
    ```

6.  **Explore:**
    Visit `http://localhost:3000` in your browser.

## Contributing

1.  Fork the project.
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.

## License

Distributed under the MIT License. See `LICENSE` for more information.
