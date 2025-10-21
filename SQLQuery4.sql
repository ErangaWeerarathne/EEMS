USE EEMS;
DELETE FROM Users WHERE Username = 'admin';

INSERT INTO Users (Username, PasswordHash, FullName, Role, Location, CreatedAt, IsActive)
VALUES (
    'admin', 
    '$2a$11$JkQa1.SRd.Cx./BHQ5j.4.Ld8s.E6d/.COA.7qD7Pm.N.Y2Q8Q.6K', 
    'System Administrator', 
    'Admin', 
    'NHQ', 
    GETDATE(), 
    1
);