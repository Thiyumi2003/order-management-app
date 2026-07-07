-- Add Status column to Orders table
ALTER TABLE Orders 
ADD Status NVARCHAR(50) DEFAULT 'Pending';

-- Update sample data with status (if any future inserts)
-- INSERT sample orders with status for testing purposes
INSERT INTO Orders (InvoiceNo, ClientId, InvoiceDate, ReferenceNo, Note, TotalExcl, TotalTax, TotalIncl, Status, CreatedDate, UpdatedDate)
VALUES
('INV-2026-0012', 1, '2026-07-07', 'REF-0001', 'Urgent delivery', 2650.00, 400.00, 3050.00, 'Completed', GETDATE(), GETDATE()),
('INV-2026-0009', 1, '2026-07-05', 'REF-0002', 'Regular order', 10000.00, 2900.00, 12900.00, 'Completed', GETDATE(), GETDATE()),
('INV-2026-0008', 2, '2026-07-04', 'REF-0003', 'Pending approval', 2000.00, 750.00, 2750.00, 'Pending', GETDATE(), GETDATE()),
('INV-2026-0007', 1, '2026-07-03', 'REF-0004', 'Normal order', 6500.00, 1700.00, 8200.00, 'Completed', GETDATE(), GETDATE()),
('INV-2026-0006', 3, '2026-07-02', 'REF-0005', 'Express delivery', 3200.00, 900.00, 4100.00, 'Completed', GETDATE(), GETDATE());
