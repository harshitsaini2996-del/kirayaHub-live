$ErrorActionPreference = 'Stop'
$ProjectRoot = $PSScriptRoot

if (!(Test-Path (Join-Path $ProjectRoot 'backend/server.js')) -or !(Test-Path (Join-Path $ProjectRoot 'src'))) {
    throw 'Extract this script into the KirayaHub project root (the folder containing backend and src), then run it again.'
}

$backendPackage = @'
{
  "name": "backend",
  "version": "1.0.0",
  "description": "KirayaHub API server",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "engines": {
    "node": ">=20.19.0"
  },
  "dependencies": {
    "bcryptjs": "^3.0.3",
    "cors": "^2.8.6",
    "dotenv": "^17.4.2",
    "express": "^5.2.1",
    "jsonwebtoken": "^9.0.3",
    "mongodb": "^7.5.0",
    "mongoose": "^9.9.2"
  },
  "devDependencies": {
    "nodemon": "^3.1.14"
  }
}
'@

function Write-Utf8NoBom($Path, $Content) {
    $encoding = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($Path, $Content, $encoding)
}

$backendServer = @'
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const itemRoutes = require("./routes/itemRoutes");
const rentalRoutes = require("./routes/rentalRoutes");

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
// Item images are currently sent as data URLs, so allow larger JSON request bodies.
app.use(express.json({ limit: "10mb" }));

app.get("/", (_req, res) => {
  res.status(200).json({ status: "ok", service: "KirayaHub API" });
});

app.use("/api/users", userRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/rentals", rentalRoutes);

async function startServer() {
  if (!process.env.MONGO_URI) {
    console.error("KirayaHub startup failed: MONGO_URI environment variable is missing.");
    process.exit(1);
  }

  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 10000
    });

    console.log("MongoDB Connected");
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`KirayaHub API listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("KirayaHub startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
'@

$apiConfig = @'
const configuredApiUrl = import.meta.env.VITE_API_URL;

export const API_BASE_URL = (
  typeof configuredApiUrl === "string" && configuredApiUrl.trim()
    ? configuredApiUrl.trim()
    : "http://localhost:5000"
).replace(/\/+$/, "");
'@

Write-Utf8NoBom (Join-Path $ProjectRoot 'backend/package.json') $backendPackage
Write-Utf8NoBom (Join-Path $ProjectRoot 'backend/server.js') $backendServer

$updatedFiles = @()
$pageFiles = Get-ChildItem -Path (Join-Path $ProjectRoot 'src/pages') -Filter '*.jsx' -File
$evaluator = [System.Text.RegularExpressions.MatchEvaluator]{
    param($match)
    return ('`${API_BASE_URL}' + $match.Groups[1].Value + '`')
}

foreach ($file in $pageFiles) {
    $content = Get-Content -LiteralPath $file.FullName -Raw
    $updated = [regex]::Replace($content, '"http://localhost:5000([^"]*)"', $evaluator)

    if ($updated -ne $content) {
        if ($updated -notmatch 'import\s+\{\s*API_BASE_URL\s*\}\s+from\s+"\.\./api";') {
            $firstImport = [regex]::Match($updated, '(?m)^import[^\r\n]*')
            if (!$firstImport.Success) {
                throw "Could not safely add API import to $($file.Name)."
            }
            $insertAt = $firstImport.Index + $firstImport.Length
            $updated = $updated.Insert($insertAt, [Environment]::NewLine + 'import { API_BASE_URL } from "../api";')
        }
        Write-Utf8NoBom $file.FullName $updated
        $updatedFiles += $file.Name
    }
}

Write-Utf8NoBom (Join-Path $ProjectRoot 'src/api.js') $apiConfig

Write-Host ''
Write-Host 'KirayaHub deployment fixes applied.' -ForegroundColor Green
Write-Host 'Updated backend/package.json and backend/server.js.'
Write-Host 'Created src/api.js.'
if ($updatedFiles.Count -gt 0) {
    Write-Host ('Updated API URLs in: ' + ($updatedFiles -join ', '))
} else {
    Write-Host 'No localhost API URLs needed changing in src/pages.'
}
Write-Host 'Your .env file and package-lock.json were not modified.'
