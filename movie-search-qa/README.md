##Create .env file and set the following MOVIE-SEARCH-QA/.env
BASE_URL=http://localhost:3001
API_BASE_URL=https://www.omdbapi.com
API_KEY=YOUR_API_GOES_HERE

npm install

##to run tests
npx playwright test

##to view report - Should auto generate after running test
npx playwright show-report