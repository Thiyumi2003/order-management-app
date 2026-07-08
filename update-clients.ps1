$connectionString = "Server=(localdb)\MSSQLLocalDB;Database=OrderManagementDB;Trusted_Connection=True;MultipleActiveResultSets=true"

$connection = New-Object System.Data.SqlClient.SqlConnection
$connection.ConnectionString = $connectionString

try {
    $connection.Open()
    
    # Delete existing clients
    $deleteCmd = $connection.CreateCommand()
    $deleteCmd.CommandText = "DELETE FROM Clients"
    $deleteCmd.ExecuteNonQuery()
    
    # Insert updated client data with Address2 and Address3
    $insertCmd = $connection.CreateCommand()
    $insertCmd.CommandText = @"
INSERT INTO Clients (ClientName, Address1, Address2, Address3, Suburb, State, PostCode) VALUES
('John Traders Pvt Ltd', 'No. 22, Main Street', 'Colombo 03', 'Western Province', 'Colombo', 'WP', '00300'),
('ABC Trading Company', 'No. 45, High Street', 'Kandy Road', 'Central Province', 'Kandy', 'CP', '20000'),
('XYZ Enterprises', 'No. 15, Galle Street', 'Fort', 'Western Province', 'Colombo', 'WP', '00100')
"@
    $insertCmd.ExecuteNonQuery()
    
    Write-Host "Clients updated successfully!" -ForegroundColor Green
    
    # Verify
    $selectCmd = $connection.CreateCommand()
    $selectCmd.CommandText = "SELECT ClientId, ClientName, Address1, Address2, Address3, Suburb, State, PostCode FROM Clients"
    $reader = $selectCmd.ExecuteReader()
    
    Write-Host "`nCurrent Clients in Database:" -ForegroundColor Yellow
    while ($reader.Read()) {
        Write-Host "ClientId: $($reader['ClientId']), Name: $($reader['ClientName']), Address1: $($reader['Address1']), Address2: $($reader['Address2']), Address3: $($reader['Address3'])"
    }
}
catch {
    Write-Host "Error: $_" -ForegroundColor Red
}
finally {
    $connection.Close()
}
