# Property Search Frontend

A decorative and responsive frontend for the Property Search API, built with Vue 3, Vite, and Element Plus.

## Features

- 🎨 **Modern UI/UX**: Premium design using Element Plus components and Glassmorphism effects.
- 🔍 **Reactive Search**: Real-time property filtering with multiple criteria.
- 📊 **Dynamic Results**: Interactive data table with sorting and custom empty states.
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices.
- ⚡ **Fast Performance**: Optimized builds using Vite.
- 🛡️ **Error Handling**: Graceful error management with user notifications.

## Tech Stack

- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **UI Component Library**: Element Plus
- **HTTP Client**: Axios
- **State Management**: Reactive API Refs
- **Icons**: Element Plus Icons & Lucide Vue Next

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Backend API running at `http://localhost:8000`

### Installation

1. **Navigate to the frontend directory**
   ```bash
   cd property-search-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api/v1
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

### Building for Production

```bash
npm run build
```

## Features Deep Dive

### Search Form
The search form allows filtering by:
- **Property Name**: Partial match, case-insensitive.
- **Bedrooms/Bathrooms/Storeys/Garages**: Exact numeric matches.
- **Price Range**: Min and Max price filters with formatted currency inputs.

### Results Table
- Displays all property details in a clean, legible table.
- Supports client-side sorting on various columns.
- Shows a loading indicator during AJAX requests.
- Displays a custom empty state message when no results are found.

## Project Structure

```
src/
├── assets/         # Global styles and static assets
├── components/     # Reusable Vue components
│   ├── PropertySearchForm.vue
│   └── PropertyResultsTable.vue
├── router/         # Vue Router configuration
├── services/       # API service layer (Axios)
├── views/          # Main page views
│   └── HomeView.vue
└── App.vue         # Main application component
```

## License

This project is open-sourced software licensed under the MIT license.
