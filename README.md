# CodeLeap Test

Live Demo: [https://codeleap-test-sandy.vercel.app](https://codeleap-test-sandy.vercel.app)

## Project Description

This is a challenge project built with Next.js. It allows users to create, edit, delete, and favorite posts, with infinite scroll and a favorites filter. Favorites are stored locally in the browser.

## Features

- User authentication (simple username)
- Create, edit, and delete posts
- Favorite/unfavorite posts (persisted in local storage)
- Infinite scroll for posts
- Filter to show only favorite posts
- Responsive and modern UI

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [Yarn](https://yarnpkg.com/) or [npm](https://www.npmjs.com/)

### Installation

Clone the repository:

```bash
git clone https://github.com/erickmohor/codeleap-test.git
```

Go to the project directory:

```bash
cd codeleap-test
```

Install dependencies:

```bash
npm install
# or
yarn
```

### Running the Development Server

```bash
npm run dev
# or
yarn dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

## Environment Variables

Create a `.env` file in the root of the project and set:

```
NEXT_PUBLIC_API_URL=your_api_url_here
```

> The API URL used for this challenge is not shared publicly.
