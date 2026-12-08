<#
.SYNOPSIS
  Tiny static file server for Customer Zero: Innovation Universe.

.DESCRIPTION
  This prototype uses native ES module imports (import/export), which most
  browsers refuse to load over file:// - so it needs to be served over
  http://. This machine has no Node.js or Python installed, so this script
  uses .NET's built-in System.Net.HttpListener instead (ships with every
  Windows PowerShell / PowerShell 7 install, nothing to download).

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File serve.ps1
  powershell -ExecutionPolicy Bypass -File serve.ps1 -Port 9090
#>
param(
  [int]$Port = 8787
)

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)

try {
  $listener.Start()
} catch {
  Write-Host "Could not bind $prefix - it may already be in use. Try a different -Port." -ForegroundColor Red
  throw
}

Write-Host ""
Write-Host "  CUSTOMER ZERO: INNOVATION UNIVERSE" -ForegroundColor Cyan
Write-Host "  Serving $root"
Write-Host "  Open: $prefix" -ForegroundColor Green
Write-Host "  Press Ctrl+C to stop." -ForegroundColor DarkGray
Write-Host ""

$mime = @{
  '.html'  = 'text/html; charset=utf-8'
  '.js'    = 'application/javascript; charset=utf-8'
  '.mjs'   = 'application/javascript; charset=utf-8'
  '.css'   = 'text/css; charset=utf-8'
  '.json'  = 'application/json; charset=utf-8'
  '.svg'   = 'image/svg+xml'
  '.png'   = 'image/png'
  '.jpg'   = 'image/jpeg'
  '.jpeg'  = 'image/jpeg'
  '.ico'   = 'image/x-icon'
  '.woff'  = 'font/woff'
  '.woff2' = 'font/woff2'
  '.map'   = 'application/json; charset=utf-8'
}

while ($listener.IsListening) {
  $context = $null
  try { $context = $listener.GetContext() } catch { break }

  $request = $context.Request
  $response = $context.Response
  try {
    $relPath = [Uri]::UnescapeDataString($request.Url.AbsolutePath.TrimStart('/'))
    if ([string]::IsNullOrWhiteSpace($relPath)) { $relPath = 'index.html' }
    $filePath = Join-Path $root $relPath

    if (Test-Path -LiteralPath $filePath -PathType Container) {
      $filePath = Join-Path $filePath 'index.html'
    }

    if (Test-Path -LiteralPath $filePath -PathType Leaf) {
      $ext = [IO.Path]::GetExtension($filePath).ToLowerInvariant()
      $contentType = $mime[$ext]
      if (-not $contentType) { $contentType = 'application/octet-stream' }
      $bytes = [IO.File]::ReadAllBytes($filePath)
      $response.ContentType = $contentType
      $response.ContentLength64 = $bytes.Length
      $response.Headers.Add('Cache-Control', 'no-cache')
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $response.StatusCode = 404
      $msg = [Text.Encoding]::UTF8.GetBytes("404 Not Found: $relPath")
      $response.OutputStream.Write($msg, 0, $msg.Length)
    }
  } catch {
    try {
      $response.StatusCode = 500
      $errText = "500 Server Error: " + $_.Exception.Message
      $msg = [Text.Encoding]::UTF8.GetBytes($errText)
      $response.OutputStream.Write($msg, 0, $msg.Length)
    } catch { }
  } finally {
    $response.OutputStream.Close()
  }
}
