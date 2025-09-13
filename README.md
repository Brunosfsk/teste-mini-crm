# CRM Dashboard

A modern, responsive Customer Relationship Management (CRM) dashboard built with React, Vite, and Tailwind CSS.

## Features

### 📊 Lead Management
- View and manage leads in a clean, organized interface
- Add new leads with comprehensive form validation
- Edit lead information with real-time updates
- Convert qualified leads to opportunities
- Filter leads by status and source
- Sort leads by various criteria (name, company, email, status, source, creation date)
- Responsive design with mobile-friendly card layout

### 💼 Opportunities Tracking
- Track sales opportunities converted from qualified leads
- View opportunity statistics and metrics
- Monitor deal stages and values
- Currency formatting in USD

### 🎨 Modern UI/UX
- Clean, professional design with Tailwind CSS
- Lucide React icons for consistent iconography
- Smooth transitions and hover effects
- Gradient buttons with scale animations
- Improved input styling with better padding and shadows
- Mobile-responsive layout

### 💾 Data Persistence
- Local storage persistence for leads and opportunities
- Filter and sorting preferences saved automatically
- No data loss on page refresh

### 🌐 Internationalization
- Full English translation
- Consistent terminology throughout the application

## Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: JavaScript (ES6+)

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd teste-gringa
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── AddLeadModal.jsx     # Modal for adding new leads
│   ├── LeadDetails.jsx      # Lead details and editing modal
│   ├── LeadsList.jsx        # Main leads table/cards view
│   └── OpportunitiesList.jsx # Opportunities tracking view
├── data/
│   └── leads.json          # Sample lead data
├── App.jsx                 # Main application component
├── main.jsx               # Application entry point
└── index.css              # Global styles and Tailwind imports
```

## Key Components

### LeadsList
- Displays leads in both table (desktop) and card (mobile) formats
- Includes filtering, sorting, and search functionality
- Add new lead button with modal integration

### AddLeadModal
- Form for creating new leads
- Email validation and required field checking
- Clean, accessible form design

### LeadDetails
- Modal for viewing and editing lead information
- Inline editing with save/cancel functionality
- Lead conversion to opportunity feature

### OpportunitiesList
- Dashboard view for tracking sales opportunities
- Statistics cards showing key metrics
- Opportunity table with stage indicators

## Features in Detail

### Responsive Design
- **Desktop**: Full table layout with all columns visible
- **Tablet**: Optimized spacing and navigation
- **Mobile**: Card-based layout for better touch interaction

### Data Management
- All data is stored in browser's localStorage
- Automatic saving of user preferences
- Sample data included for demonstration

### Form Validation
- Email format validation
- Required field checking
- Real-time error feedback
- Accessible error messages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with modern React patterns and hooks
- Styled with Tailwind CSS utility classes
- Icons provided by Lucide React
- Responsive design principles applied throughout