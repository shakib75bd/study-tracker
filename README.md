# Study Tracker

A modern Next.js application for tracking study routines and monitoring progress. Built with TypeScript and Tailwind CSS for a clean, minimal interface.

## Features

- **Create Study Routines**: Set up custom study schedules with multiple subjects and time allocations
- **Progress Tracking**: Check off daily tasks with an intuitive table interface
- **Report Generation**: View detailed analytics and export progress reports
- **Local Storage**: All data is stored locally in your browser
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Getting Started

### Prerequisites

- Node.js 18.0 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository or extract the project files
2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Creating a Study Routine

1. Click "Create New Routine" on the home page
2. Enter a routine name and duration (in days)
3. Add subjects with their respective time allocations
4. Click "Create Routine" to save

### Tracking Progress

1. Select a routine from the home page
2. Use the table interface to check off completed subjects for each day
3. View real-time progress updates and completion percentages
4. Today's row is highlighted for easy identification

### Viewing Reports

1. Click "View Report" for any routine
2. See overall statistics, subject performance, and daily progress charts
3. Export reports as JSON files for external analysis

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main application page
├── components/
│   ├── CreateRoutineForm.tsx # Form for creating new routines
│   ├── ProgressTracker.tsx   # Progress tracking interface
│   ├── ReportViewer.tsx      # Report and analytics view
│   └── RoutineList.tsx       # List of all routines
└── types/
    └── index.ts             # TypeScript type definitions
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Local Storage**: Browser-based data persistence

## Features in Detail

### Study Routine Structure

- Customizable subjects with time allocations
- Flexible duration (1-365 days)
- Automatic date calculation from start date

### Progress Tracking

- Daily checkbox interface matching the provided table design
- Real-time progress calculation
- Visual progress bars and completion percentages

### Reporting & Analytics

- Overall progress statistics
- Subject-wise performance analysis
- Daily completion rate visualization
- Export functionality for data backup

## Development

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Data Storage

All data is stored in the browser's localStorage:

- `study-routines`: Array of all created routines
- `progress-{routineId}`: Progress data for each routine

## Browser Compatibility

- Modern browsers with ES6+ support
- localStorage support required
- Responsive design for mobile and desktop

## License

This project is open source and available under the MIT License.
