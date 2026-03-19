$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$workspace = Split-Path -Parent $root
$port = 8018

Start-Process python -ArgumentList "-m", "http.server", "$port", "--directory", "$workspace" | Out-Null
Start-Sleep -Seconds 2
Start-Process "http://127.0.0.1:$port/oracle-demo/index.html" | Out-Null

Write-Host "Oracle Desk demo server started at http://127.0.0.1:$port/oracle-demo/index.html"
