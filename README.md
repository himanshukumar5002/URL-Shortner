# URL Shortener

A simple URL Shortener built using **Node.js, Express.js, and MongoDB**. It converts long URLs into short, unique links and redirects users to the original URL when they access the shortened link.

## Features

- Generate unique short IDs using Nano ID.
- Store original URLs and short IDs in MongoDB.
- Redirect users to the original URL using the short URL.
- Track the number of clicks on each shortened URL.
- REST API architecture.

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Unique ID Generation:** Nano ID

## Project Structure

```text
URL-Shortener/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controller/
│   │   └── urlController.js
│   ├── model/
│   │   └── url.js
│   └── routes/
│       └── urlRoutes.js
├── .env
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/himanshukumar5002/URL-Shortner.git
cd URL-Shortner
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
```

**4. Start the server**

```bash
npm start
```

The server will run at:

```text
http://localhost:8000
```

## API Endpoints

### 1. Create Short URL

- **Method:** `POST`
- **Endpoint:** `/api/`

Request body:

```json
{
  "url": "https://www.example.com"
}
```

Example response:

```json
{
  "shortId": "abc1234",
  "shortUrl": "http://localhost:8000/api/abc1234"
}
```

### 2. Redirect to Original URL

- **Method:** `GET`
- **Endpoint:** `/api/:shortId`

Example:

```text
GET http://localhost:8000/api/abc1234
```

The server finds the corresponding original URL in MongoDB and redirects the user to it.

## How It Works

```text
       Client
         |
         | POST /api/
         | Original URL
         v
   Express Server
         |
         v
   URL Controller
         |
         | Generate Short ID
         v
      MongoDB
         |
         | Save URL mapping
         v
    Short URL Returned
         |
         | GET /api/:shortId
         v
   Find Original URL
         |
         v
      Redirect
```

## Future Improvements

- URL expiration functionality.
- Custom short URL aliases.
- User authentication.
- Analytics dashboard.
- Rate limiting to prevent API abuse.

## Author

**Himanshu Kumar**

GitHub: [himanshukumar5002](https://github.com/himanshukumar5002)
