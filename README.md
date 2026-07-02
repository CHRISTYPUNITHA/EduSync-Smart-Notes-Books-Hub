<img src="C:\Users\LENOVO\Desktop\Book manage\screenShots\Screenshot 2025-04-08 203910.png" alt="" align="center" width="225" height="150">

# EduSync-Smart-Notes-Books-Hub

EduSync: Smart Notes & Books Hub is a centralized, admin-exclusive web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js), designed to revolutionize how academic materials like notes and books are managed and distributed within educational institutions.

Unlike traditional systems, EduSync provides a streamlined interface where administrators can effortlessly import student data via Excel files, issue learning resources, and track material history with precision. It eliminates the need for manual logbooks, reduces errors, and boosts operational efficiency.

![Build Status](https://img.shields.io/badge/build-passing-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

## Installation

To install and run this project locally, follow these steps:

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/EduSync-Smart-Notes-Books-Hub.git
   ```
2. Navigate to the project directory:
   ```bash
   cd EduSync-Smart-Notes-Books-Hub
   ```
3. Install the required packages:
   ```bash
   npm install
   ```
4. Set up your environment variables in a `.env` file.
5. Start the application:
   ```bash
   npm start
   ```

## Key Features

*   📥 Import student data using Excel sheets
*   📚 Issue academic notes and books to students
*   📒 Maintain detailed issue logs
*   🔍 Search and filter student records
*   🧾 View individual student’s issued history
*   🛠 Admin-exclusive access only (no student login)
*   📈 Responsive dashboard for material management
*   🔐 Secure authentication & session management

## Usage/Examples

After you have installed the application, you can use the following endpoints to interact with the system:

- **Import student data:** Send a POST request to `/api/students/import` with the Excel file attached.
- **Issue resources:** Use the `/api/resources/issue` endpoint to issue notes or books to students.

## Contributing

We welcome contributions to EduSync! Please follow these steps:
1. Fork the repository.
2. Create a new branch (`git checkout -b feature/YourFeature`).
3. Make your changes and commit them (`git commit -m 'Add new feature'`).
4. Push to the branch (`git push origin feature/YourFeature`).
5. Open a pull request.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for more details.

## Tech Stack

🌐 Frontend

⚛️ React.js – Component-based JavaScript library for building UIs

🎨 Tailwind CSS – Utility-first CSS framework for rapid styling

🔁 Axios – Promise-based HTTP client for API communication

🧭 React Router – Declarative routing for React apps

🔔 React Toastify / SweetAlert2 – For notifications and alerts

📝 Formik / React Hook Form (optional) – For form handling and validation

🔧 Backend

🟩 Node.js – JavaScript runtime for backend development

🚂 Express.js – Minimalist web framework for Node.js

🧬 Mongoose – Elegant MongoDB object modeling for Node.js

📦 Multer / XLSX – For file uploads and Excel file parsing

🔐 jsonwebtoken / bcryptjs – For secure authentication and password hashing

🗄️ Database

🍃 MongoDB – NoSQL database for storing student and issue data

🧰 Other Tools & Utilities

🧪 Postman – For testing APIs

🗃️ dotenv – To manage environment variables

🔄 Nodemon – Auto-restarts backend server on changes

🧭 Git & GitHub – Version control and collaboration