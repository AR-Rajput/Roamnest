# Roamnest 🏡

**Find your place. Make your journey.**

🌐 Live Demo

Visit Roamnest - https://roamnest-zl2t.onrender.com

Explore the deployed Roamnest application and experience its features.

Roamnest is a full-stack property rental and travel accommodation platform where users can explore unique stays, view property details, upload property listings, and share their experiences through reviews.

Built using Node.js, Express.js, MongoDB, and EJS, Roamnest provides an interactive platform with user authentication, cloud-based image uploads, and location-based maps.

---

## ✨ Features

- **User Authentication:** Secure user registration, login, and logout using Passport.js.
- **Property Listings:** Browse available properties and view their details.
- **Create & Manage Listings:** Authenticated users can create, edit, and delete their own listings.
- **Image Uploads:** Upload and store property images using Cloudinary.
- **Interactive Maps:** View property locations using Mapbox.
- **Review System:** Authenticated users can add reviews and ratings to properties.
- **Authorization:** Only listing owners can edit or delete their listings, and only review authors can delete their reviews.
- **Session Management:** Persistent user sessions using Express Session and MongoDB.
- **Flash Messages:** Display success and error notifications.
- **Responsive UI:** A clean, responsive interface with the Ocean Breeze color theme.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript, EJS, Bootstrap 5 |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | Passport.js, Passport Local Mongoose |
| Image Storage | Cloudinary, Multer |
| Maps & Geocoding | Mapbox |
| Session Management | Express Session, Connect Mongo |
| Template Engine | EJS, EJS-Mate |

---

## 📁 Project Structure

```text
Roamnest/
│
├── controllers/       # Application logic
├── init/              # Database initialization
├── models/            # Mongoose schemas and models
├── public/
│   ├── css/           # Stylesheets
│   ├── js/            # Client-side JavaScript
│   └── assets/        # Static assets
│
├── routes/            # Express routes
├── utils/             # Utility functions
├── views/
│   ├── includes/      # Navbar, footer, flash messages
│   ├── layouts/       # EJS layouts
│   └── listings/      # Listing pages
│
├── cloudConfig.js
├── middleware.js
├── app.js
├── package.json
└── .gitignore
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/roamnest.git
```

### 2. Navigate to the project directory

```bash
cd roamnest
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add the following:

```env
ATLASDB_URL=your_mongodb_atlas_connection_string

MAP_TOKEN=your_mapbox_access_token

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

SESSION_SECRET=your_session_secret
```

Replace the placeholder values with your actual credentials.

### 5. Start the application

```bash
node app.js
```

The application will run at:

```text
http://localhost:8080
```

---

## 🔑 Required Services

To run Roamnest, configure the following services:

- **MongoDB Atlas:** Database hosting and storage.
- **Cloudinary:** Property image storage.
- **Mapbox:** Interactive maps and location geocoding.

Make sure your MongoDB Atlas network access settings allow your application's connection.

---

## 🔒 Security

- Environment variables are used to store sensitive credentials.
- The `.env` file is excluded from version control.
- User passwords are managed through Passport Local Mongoose.
- Authorization middleware protects listing and review operations.

---

## 🚀 Future Improvements

- Advanced property search and filtering.
- Booking and reservation functionality.
- User profile management.
- Wishlist and saved properties.
- Improved property recommendations.
- Deployment and production optimization.

---

## 👨‍💻 Author

**Aditya Singh Rajput**

---

⭐ If you find this project interesting, consider giving the repository a star!
