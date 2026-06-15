$process = Start-Process -FilePath "C:\Users\Aslan\sphere\backend\.venv\Scripts\python.exe" -ArgumentList "manage.py runserver 0.0.0.0:8000 --noreload" -WorkingDirectory "C:\Users\Aslan\sphere\backend" -WindowStyle Hidden -PassThru
Write-Host "Backend started on http://localhost:8000 (PID: $($process.Id))"
Write-Host "To stop: Stop-Process -Id $($process.Id)"
