# Font Generator

AI-powered font pairing tool for designers and developers.

## Team Members
- **Esteban** - Backend Developer
- **Kayla** - Frontend Developer
- **Sarah** - Full-Stack Developer
- **Emma** - AI/ML Developer

## Project Timeline
5 weeks to complete MVP

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- Git

### Installation

1. Clone the repository
```bash
git clone https://github.com/YOUR-USERNAME/font-generator.git
cd font-generator
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your actual values
```

4. Set up the database
```bash
# Create database in PostgreSQL
psql postgres
CREATE DATABASE font_generator;
\q

# Run schema
psql -d font_generator -f database/schema.sql
```

5. Run the development server
```bash
npm run dev
```

Visit `http://localhost:3000`

## Project Structure
font-generator/
├── config/          # Configuration files
├── public/          # Static assets (CSS, JS, images)
│   ├── css/
│   ├── js/
│   ├── images/
│   └── fonts/
├── src/             # Source code
│   ├── routes/      # Express routes
│   ├── controllers/ # Route controllers
│   ├── services/    # Business logic
│   ├── utils/       # Utility functions
│   └── middleware/  # Custom middleware
├── views/           # EJS templates
│   ├── partials/
│   ├── layouts/
│   ├── pages/
│   └── components/
├── database/        # Database schemas and migrations
│   ├── migrations/
│   └── seeds/
├── tests/           # Test files
└── docs/            # Documentation## Available Scripts

- `npm run dev` - Start development server with auto-reload
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run lint` - Check code quality
- `npm run format` - Format code with Prettier

## Features (MVP)
- Connected to Google fonts
- Lorem ipsum font preview
- Auto-generated heading hierarchy (H1, H2, etc.)
- Export as styles and code variables
- Browse popular font pairings
- Save favourite fonts and pairings (browser local storage)
- AI-powered font recommendations

## Tech Stack
- **Frontend**: HTML, CSS, JavaScript, EJS
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **APIs**: Google Fonts API, Claude/OpenAI API

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Commit: `git commit -m "Add your feature"`
4. Push: `git push origin feature/your-feature`
5. Create a Pull Request

## License

TBD
