# Team Member Setup Instructions

## For All Team Members

### 1. Accept GitHub Invitation
Check your email for the repository invitation and accept it.

### 2. Clone the Repository
```bash
git clone https://github.com/YOUR-USERNAME/font-generator.git
cd font-generator
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Set Up Environment Variables
```bash
# Copy the example file
cp .env.example .env

# Edit .env with your actual values
# Ask team lead for API keys if needed
```

### 5. Install PostgreSQL

**macOS:**
```bash
brew install postgresql
brew services start postgresql
```

**Ubuntu:**
```bash
sudo apt-get install postgresql
sudo service postgresql start
```

**Windows:**
Download from https://www.postgresql.org/download/windows/

### 6. Create Database
```bash
# Access PostgreSQL
psql postgres

# Create database
CREATE DATABASE font_generator;
\q

# Run schema
psql -d font_generator -f database/schema.sql
```

### 7. Test Your Setup
```bash
npm run dev
```

Visit `http://localhost:3000` - you should see "Font Generator - Coming Soon!"

### 8. Create Your Feature Branch
```bash
git checkout -b feature/yourname-week1
```

## Role-Specific Areas

### Esteban (Backend)
- `config/`
- `database/`
- `src/routes/`
- `src/controllers/`
- `src/middleware/`

### Kayla (Frontend)
- `public/css/`
- `views/`

### Sarah (Full-Stack)
- `public/js/`
- `src/routes/`
- `src/services/`

### Emma (AI/ML)
- `src/services/aiService.js`
- `src/controllers/aiController.js`

## Common Issues

### Port already in use
```bash
lsof -i :3000
kill -9 [PID]
```

### Database connection failed
- Check PostgreSQL is running
- Verify .env credentials
- Confirm database exists: `psql -l`

### Module not found
```bash
rm -rf node_modules package-lock.json
npm install
```
