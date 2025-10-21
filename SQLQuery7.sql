USE EEMS;

-- First, let's see what's currently there
SELECT Username, PasswordHash FROM Users;

-- Now update with the correct hash for "admin123"
UPDATE Users 
SET PasswordHash = '$2a$11$z4aEDOlvEqNz1LX1EY3SOuTRYIFgC12Bb9zhlY/WLZWoz/Brwl32S'
WHERE Username = 'admin';

-- Verify the update
SELECT Username, PasswordHash FROM Users;