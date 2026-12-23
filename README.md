# Food Rescue Management System

Full-stack surplus food redistribution platform built with **React (Vite + Tailwind CSS)**, **Node.js (Express + `oracledb`)**, and **Oracle Database 21c XE / SQL*Plus**.

## Project Structure

- `frontend/` — React 19 + Vite + Tailwind CSS v4 web application (Overview, Live Rescues, Donate Surplus, Fleet Logistics, Operations Dashboard, Auth)
- `backend/` — Express REST API connected to Oracle 21c XE (`XEPDB1`) via `oracledb`
- `database/` — Oracle SQL*Plus scripts (`01_create_user.sql`, `02_schema.sql`, `03_seed.sql`) with tables, PL/SQL trigger `TRG_FOOD_LISTINGS_AUDIT`, and stored procedure `SP_CLAIM_FOOD_BATCH`
- `docs/` — High-resolution [ER Diagram](docs/ER_Diagram.png) and module screenshots

## Quick Start

1. **Oracle Database Setup (SQL*Plus):**
   ```powershell
   sqlplus / as sysdba @database/01_create_user.sql
   sqlplus food_rescue/FoodRescue2026@localhost:1521/XEPDB1 @database/02_schema.sql
   sqlplus food_rescue/FoodRescue2026@localhost:1521/XEPDB1 @database/03_seed.sql
   ```

2. **Backend Setup:**
   ```powershell
   cd backend
   copy .env.example .env
   npm install
   npm start
   ```

3. **Frontend Setup:**
   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

Or on Windows, double-click `START_FULLSTACK.bat`.
