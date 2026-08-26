# TokenGuard — AI API Token Optimizer & Cost Analytics Platform

A complete diploma/final-year project starter built with Flask + SQLite + HTML/CSS/JavaScript.

## Included modules
- User registration/login, logout, password hashing, demo forgot-password flow, roles
- Project management
- Secure API configuration storage with masked keys
- Token usage monitoring and manual usage simulator
- Cost calculation and analytics
- Smart prompt optimizer and original-vs-optimized comparison
- Budget monitoring
- Usage logs and filters
- Analytics charts
- Reports and CSV export
- Notifications/recommendations
- Efficiency score

## Run on Windows
1. Install Python 3.10+.
2. Open CMD in this folder.
3. Run: `python -m venv .venv`
4. Run: `.venv\Scripts\activate`
5. Run: `pip install -r requirements.txt`
6. Run: `python app.py`
7. Open: http://127.0.0.1:5000

## Demo account
Email: demo@tokenguard.local
Password: Demo@123

## Important
This version uses a local SQLite database and simulated usage records so it works without paid AI API keys.
For a production deployment, replace the demo API connection with real provider SDKs, use PostgreSQL, HTTPS, CSRF protection, encrypted secret storage, real email password reset, and environment variables for all secrets.
