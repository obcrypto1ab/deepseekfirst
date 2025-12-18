# 1. Clone or create project
npx create-next-app@latest gen-z-generation-stronger --typescript --tailwind --app
cd gen-z-generation-stronger

# 2. Install dependencies
npm install lucide-react sonner next-themes bcryptjs jsonwebtoken lowdb @types/bcryptjs @types/jsonwebtoken

# 3. Create required directories
mkdir -p lib components/ui components/main components/admin data

# 4. Copy all the code files provided above into their respective locations

# 5. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# 6. Initialize the database
npm run build

# 7. Run the development server
npm run dev