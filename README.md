# Store Locations Finder

A React web application that allows users to explore store locations, search for stores, view store details, and find nearby locations based on geographical coordinates.

## Live Demo

- **Website:** https://store-locations-website.vercel.app/
- **API:** https://store-locations-api.onrender.com/stores
- **GitHub Repository:** https://github.com/Shailja26code/store-locations---with-API

## Project Features

- Display a list of six store locations.
- Open a locations popup using the Locations button.
- Search and filter stores by name.
- View individual store details.
- Display nearby stores based on geographical distance.
- Calculate distances between stores using latitude and longitude.
- Display store information such as name, address, and images.
- Responsive layout for different screen sizes.

## Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM

**Backend / API**
- JSON Server
- REST API
- JSON (`db.json`)

**Tools and Deployment**
- Visual Studio Code
- Git and GitHub
- Render (API hosting)
- Vercel (frontend hosting)
- npm

## How the REST API Works

I used JSON Server to create a local REST API using the `db.json` file.

The `db.json` file contains store information, including:
- Store ID
- Store name
- Address
- Image
- Store page
- Map link
- Latitude and longitude

JSON Server reads this file and makes the data available through REST API endpoints.

**Main API endpoint:**

`GET /stores`

Example:

`http://localhost:5000/stores`

This endpoint returns the list of all stores in JSON format.

## How API Integration Was Done in React

I integrated the REST API with the React application using JavaScript's `fetch()` method.

The basic process is:

1. The React component loads.
2. The `useEffect()` Hook runs.
3. The application sends a GET request to the API using `fetch()`.
4. The API returns store information in JSON format.
5. The response is converted into JavaScript data using `response.json()`.
6. The `useState()` Hook stores the returned data.
7. React updates the page and displays the store information.

Example of the API request:

```javascript
useEffect(() => {
  const fetchStores = async () => {
    try {
      const response = await fetch(
        'https://store-locations-api.onrender.com/stores',
        { cache: 'no-store' }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch stores');
      }

      const data = await response.json();
      setStores(data);
    } catch (error) {
      console.error('Error fetching stores:', error);
    }
  };

  fetchStores();
}, []);
```

The API URL used in the deployed application is hosted on Render.

## Finding Nearby Stores

The application uses store latitude and longitude values to calculate geographical distances.

I used the Haversine formula to calculate the distance between two geographical coordinates.

The application:
1. Gets the selected store's coordinates.
2. Calculates the distance to other stores.
3. Sorts the stores by distance.
4. Displays the three nearest stores.

Distances are displayed in kilometres.

## Project Architecture

The application has two separately deployed parts:

**1. React Frontend**
- Displays the user interface.
- Handles navigation and user interactions.
- Fetches store information from the API.
- Displays store details and nearby locations.

**2. JSON Server API**
- Uses `db.json` as its data source.
- Provides store information through REST API endpoints.
- Runs locally during development and is hosted on Render for the live application.

## How to Run the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/Shailja26code/store-locations---with-API.git
```

### 2. Open the project folder

```bash
cd store-locations---with-API
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the API server

Open a terminal and run:

```bash
npm run server
```

The API will be available at:

`http://localhost:5000/stores`

### 5. Start the React application

Open a second terminal in the project folder and run:

```bash
npm start
```

The React application will open at:

`http://localhost:3000`

Keep both terminals running while using the application locally.

### 6. Create a production build

```bash
npm run build
```

## Deployment

- **Frontend:** Deployed on Vercel.
- **REST API:** Deployed on Render.
- The React frontend communicates with the hosted API to retrieve store information.

## What I Learned

Through this project, I practised:

- Building reusable React components.
- Managing application data with `useState`.
- Fetching API data with `fetch()` and `useEffect`.
- Working with REST API endpoints and JSON responses.
- Handling asynchronous operations and API errors.
- Using React Router for page navigation.
- Filtering and displaying data.
- Calculating distances using geographical coordinates.
- Managing source code with Git and GitHub.
- Deploying a frontend and API as separate services.

---

**Developer:** Shailja Mishra