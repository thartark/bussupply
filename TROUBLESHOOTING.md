# Troubleshooting Guide

## Database Connection Errors

### Error: "No database connection string was provided to `neon()`"

**Solution 1: Use mock database (Quick fix)**
- The fix script already updated `lib/db.ts` to use mock data
- Your app will work with sample data
- Access catalog at: http://localhost:3000/catalog

**Solution 2: Set up real database**
1. Create a `.env.local` file with:
