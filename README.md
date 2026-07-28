# Malaysia: A Country with Cultural Diversity

An interactive educational course assignment and portfolio website built with only vanilla HTML5, CSS3, JavaScript ES6+, and jQuery.

## How to Run

Open `index.html` directly in a browser, or serve the folder with any simple static server.

## Main Features

- Responsive semantic HTML sections: Home, Cultural Groups, Festivals, Food and Traditional Clothing, Live Weather, Quiz, About, and Feedback.
- Dynamic cards generated from JavaScript arrays and objects.
- jQuery-powered DOM manipulation, event handling, search, filters, and event delegation.
- Open-Meteo REST API live weather for Kuala Lumpur, Penang, Kuching, and Kota Kinabalu.
- Loading, success, error, and graceful fallback states for weather.
- `localStorage` saves theme preference, favorite cultural groups/festivals, and best quiz score.
- `sessionStorage` saves current quiz progress, score, last viewed section, and scroll position for the current visit.
- Client-side form validation.
- Keyboard-accessible controls, semantic landmarks, alt text, and responsive layout.

## API Used

Open-Meteo Forecast API:

`https://api.open-meteo.com/v1/forecast`

The site uses fixed latitude and longitude values for:

- Kuala Lumpur
- Penang
- Kuching
- Kota Kinabalu

No API key is required.

## Known Limitations

- Cultural summaries are introductory and should be expanded with community-led or academic sources for formal research.
- Weather depends on internet access and Open-Meteo availability. If the API fails, fallback display values are shown.
- Images are loaded from Unsplash and require internet access.
- Favorites and quiz best score are stored only on the user's current browser/device.
