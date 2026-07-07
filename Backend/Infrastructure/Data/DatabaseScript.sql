-- Create Clients Table
CREATE TABLE Clients (
    ClientId INT PRIMARY KEY IDENTITY(1,1),
    ClientName NVARCHAR(255) NOT NULL,
    Address1 NVARCHAR(255),
    Address2 NVARCHAR(255),
    Address3 NVARCHAR(255),
    Suburb NVARCHAR(100),
    State NVARCHAR(50),
    PostCode NVARCHAR(20),
    CreatedDate DATETIME DEFAULT GETDATE(),
    UpdatedDate DATETIME DEFAULT GETDATE()
);

-- Create Items Table
CREATE TABLE Items (
    ItemId INT PRIMARY KEY IDENTITY(1,1),
    ItemCode NVARCHAR(50) NOT NULL UNIQUE,
    Description NVARCHAR(255) NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    CreatedDate DATETIME DEFAULT GETDATE(),
    UpdatedDate DATETIME DEFAULT GETDATE()
);

-- Create Orders Table
CREATE TABLE Orders (
    OrderId INT PRIMARY KEY IDENTITY(1,1),
    InvoiceNo NVARCHAR(50) NOT NULL UNIQUE,
    ClientId INT NOT NULL,
    InvoiceDate DATETIME NOT NULL,
    ReferenceNo NVARCHAR(100),
    Note NVARCHAR(MAX),
    TotalExcl DECIMAL(10, 2),
    TotalTax DECIMAL(10, 2),
    TotalIncl DECIMAL(10, 2),
    CreatedDate DATETIME DEFAULT GETDATE(),
    UpdatedDate DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (ClientId) REFERENCES Clients(ClientId)
);

-- Create OrderItems Table
CREATE TABLE OrderItems (
    OrderItemId INT PRIMARY KEY IDENTITY(1,1),
    OrderId INT NOT NULL,
    ItemId INT NOT NULL,
    Quantity INT NOT NULL,
    Price DECIMAL(10, 2) NOT NULL,
    TaxRate DECIMAL(5, 2) NOT NULL,
    ExclAmount DECIMAL(10, 2),
    TaxAmount DECIMAL(10, 2),
    InclAmount DECIMAL(10, 2),
    Note NVARCHAR(255),
    CreatedDate DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (OrderId) REFERENCES Orders(OrderId),
    FOREIGN KEY (ItemId) REFERENCES Items(ItemId)
);

-- Insert Sample Data - Clients
INSERT INTO Clients (ClientName, Address1, Address2, Address3, Suburb, State, PostCode) VALUES
('John Traders Pvt Ltd', 'No. 22, Main Street', 'Colombo 03', 'Western Province', 'Colombo', 'WP', '00300'),
('ABC Trading Company', 'No. 45, High Street', 'Kandy Road', 'Central Province', 'Kandy', 'CP', '20000'),
('XYZ Enterprises', 'No. 15, Galle Street', 'Fort', 'Western Province', 'Colombo', 'WP', '00100');

-- Insert Sample Data - Items
INSERT INTO Items (ItemCode, Description, Price) VALUES
('ITM001', 'Blue Pen', 50.00),
('ITM002', 'A4 Paper', 1200.00),
('ITM003', 'Office Chair', 5000.00),
('ITM004', 'Desk Lamp', 2500.00),
('ITM005', 'Notebook', 300.00);
