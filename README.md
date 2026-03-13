React Photo Gallery

A responsive photo gallery built using **React + Vite**.
Users can browse photos, search by author, and mark images as favourites.

Features

* Fetch photos from API
* Search photos by author
* Mark photos as favourites
* Favourites persist using **localStorage**
* Optimized rendering using **useMemo** and **useCallback**
* State management using **useReducer**

Technologies Used

* React
* Vite
* Tailwind CSS
* JavaScript (ES6)

Project Structure
```
src
 ├── components
 │   ├── Gallery.jsx
 │   ├── PhotoCard.jsx
 ├── hooks
 │   ├── useFetchPhotos.js
 ├── reducers
 │   ├── favouritesReducer.js
 ├── App.jsx
 └── main.jsx
```
 How to Run

```
npm install
npm run dev
```

GitHub Repository

https://github.com/akumallavidhya/photo-gallery-project
