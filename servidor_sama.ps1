param(
    [int]$Port = 8765,
    [string]$DataDirectory = (Join-Path $PSScriptRoot "dados")
)

$ErrorActionPreference = "Stop"
$projectRoot = [IO.Path]::GetFullPath($PSScriptRoot)
$dataRoot = [IO.Path]::GetFullPath($DataDirectory)
$dataFile = Join-Path $dataRoot "sama-dados.json"
$dfdTemplate = Join-Path $projectRoot "modelos\DFD.docx"
$utf8 = New-Object System.Text.UTF8Encoding($false)

if (-not (Test-Path -LiteralPath $dataRoot)) {
    New-Item -ItemType Directory -Path $dataRoot | Out-Null
}

function Send-Response {
    param(
        [System.Net.Sockets.NetworkStream]$Stream,
        [int]$StatusCode,
        [string]$StatusText,
        [string]$ContentType,
        [byte[]]$Body = @()
    )

    $headers = "HTTP/1.1 $StatusCode $StatusText`r`nContent-Type: $ContentType`r`nContent-Length: $($Body.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
    $headerBytes = [Text.Encoding]::ASCII.GetBytes($headers)
    $Stream.Write($headerBytes, 0, $headerBytes.Length)
    if ($Body.Length -gt 0) {
        $Stream.Write($Body, 0, $Body.Length)
    }
    $Stream.Flush()
}

function Get-ContentType {
    param([string]$Path)
    switch ([IO.Path]::GetExtension($Path).ToLowerInvariant()) {
        ".html" { "text/html; charset=utf-8" }
        ".css"  { "text/css; charset=utf-8" }
        ".js"   { "application/javascript; charset=utf-8" }
        ".json" { "application/json; charset=utf-8" }
        ".jpg"  { "image/jpeg" }
        ".jpeg" { "image/jpeg" }
        ".png"  { "image/png" }
        ".ico"  { "image/x-icon" }
        default  { "application/octet-stream" }
    }
}

function Set-WordText {
    param(
        [System.Xml.XmlNode]$Node,
        [string]$Text,
        [System.Xml.XmlNamespaceManager]$Namespaces,
        [int]$StartIndex = 0
    )
    $textNodes = @($Node.SelectNodes('.//w:t', $Namespaces))
    if ($textNodes.Count -le $StartIndex) { return }
    $textNodes[$StartIndex].InnerText = $Text
    for ($index = $StartIndex + 1; $index -lt $textNodes.Count; $index++) {
        $textNodes[$index].InnerText = ""
    }
}

function Set-WordLines {
    param(
        [Xml.XmlNode]$Node,
        [string[]]$Lines,
        [Xml.XmlNamespaceManager]$Namespaces
    )
    $wordNamespace = $Namespaces.LookupNamespace("w")
    $paragraphs = @($Node.SelectNodes('./w:p', $Namespaces))
    if ($paragraphs.Count -lt $Lines.Count) { return }

    for ($index = 0; $index -lt $Lines.Count; $index++) {
        $paragraph = $paragraphs[$index]
        $paragraphProperties = $paragraph.SelectSingleNode('./w:pPr', $Namespaces)
        $run = $paragraph.SelectSingleNode('./w:r', $Namespaces)
        if ($null -eq $run) { continue }

        foreach ($child in @($paragraph.ChildNodes)) {
            if ($child -ne $paragraphProperties -and $child -ne $run) {
                [void]$paragraph.RemoveChild($child)
            }
        }
        foreach ($child in @($run.ChildNodes)) {
            if ($child.LocalName -ne 'rPr') {
                [void]$run.RemoveChild($child)
            }
        }

        $alignment = $paragraphProperties.SelectSingleNode('./w:jc', $Namespaces)
        if ($null -eq $alignment) {
            $alignment = $Node.OwnerDocument.CreateElement("w", "jc", $wordNamespace)
            [void]$paragraphProperties.AppendChild($alignment)
        }
        $alignmentValue = $alignment.Attributes.GetNamedItem("val", $wordNamespace)
        if ($null -eq $alignmentValue) {
            $alignmentValue = $Node.OwnerDocument.CreateAttribute("w", "val", $wordNamespace)
            [void]$alignment.Attributes.Append($alignmentValue)
        }
        $alignmentValue.Value = "left"

        $newText = $Node.OwnerDocument.CreateElement("w", "t", $wordNamespace)
        $newText.InnerText = $Lines[$index]
        [void]$run.AppendChild($newText)
    }
}

function New-DfdDocument {
    param([PSCustomObject]$Fields)

    if (-not (Test-Path -LiteralPath $dfdTemplate)) {
        throw "Modelo DFD não encontrado."
    }
    $temporaryFile = Join-Path $dataRoot ("dfd-" + [Guid]::NewGuid().ToString("N") + ".docx")
    Copy-Item -LiteralPath $dfdTemplate -Destination $temporaryFile
    try {
        Add-Type -AssemblyName System.IO.Compression
        Add-Type -AssemblyName System.IO.Compression.FileSystem
        $archive = [IO.Compression.ZipFile]::Open($temporaryFile, [IO.Compression.ZipArchiveMode]::Update)
        try {
            $documentEntry = $archive.GetEntry("word/document.xml")
            $reader = New-Object IO.StreamReader($documentEntry.Open(), [Text.Encoding]::UTF8)
            try { [xml]$documentXml = $reader.ReadToEnd() } finally { $reader.Dispose() }

            $namespaces = New-Object Xml.XmlNamespaceManager($documentXml.NameTable)
            $namespaces.AddNamespace("w", "http://schemas.openxmlformats.org/wordprocessingml/2006/main")
            $rows = @($documentXml.SelectNodes('//w:tr', $namespaces))
            if ($rows.Count -lt 5) { throw "Estrutura do modelo DFD inválida." }

            $objectiveCell = $rows[0].SelectNodes('./w:tc', $namespaces)[0]
            Set-WordText $objectiveCell ([string]$Fields.objective) $namespaces 2
            $sectorText = ([string]$Fields.sector).ToUpperInvariant()
            $roleText = ([string]$Fields.role).ToUpperInvariant()
            $responsibleText = ([string]$Fields.responsible) + " - " + $roleText
            Set-WordText ($rows[1].SelectNodes('./w:tc', $namespaces)[1]) $sectorText $namespaces
            Set-WordText ($rows[2].SelectNodes('./w:tc', $namespaces)[1]) $responsibleText $namespaces

            $resource = [string]$Fields.resource
            $tesouroMark = if ($resource -eq "Tesouro") { "x" } else { " " }
            $estadualMark = if ($resource -eq "Estadual") { "x" } else { " " }
            $federalMark = if ($resource -eq "Federal") { "x" } else { " " }
            $resourceLines = @(
                "Tesouro ($tesouroMark)"
                "Estadual ($estadualMark)"
                "Federal ($federalMark)"
            )
            Set-WordLines ($rows[3].SelectNodes('./w:tc', $namespaces)[1]) $resourceLines $namespaces
            Set-WordText ($rows[4].SelectNodes('./w:tc', $namespaces)[1]) ([string]$Fields.justification) $namespaces

            $date = [DateTime]::ParseExact([string]$Fields.date, "yyyy-MM-dd", [Globalization.CultureInfo]::InvariantCulture)
            $months = @("janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro")
            $bodyParagraphs = @($documentXml.SelectNodes('//w:body/w:p', $namespaces))
            $dateTexts = @($bodyParagraphs[3].SelectNodes('.//w:t', $namespaces))
            $dateTexts[2].InnerText = $date.Day.ToString("00")
            $dateTexts[4].InnerText = $months[$date.Month - 1]
            $dateTexts[5].InnerText = ""
            $dateTexts[6].InnerText = ""
            $dateTexts[7].InnerText = " de " + $date.Year
            Set-WordText $bodyParagraphs[9] ([string]$Fields.responsible) $namespaces 1
            Set-WordText $bodyParagraphs[10] ([string]$Fields.role) $namespaces

            $documentEntry.Delete()
            $newEntry = $archive.CreateEntry("word/document.xml", [IO.Compression.CompressionLevel]::Optimal)
            $stream = $newEntry.Open()
            try {
                $settings = New-Object Xml.XmlWriterSettings
                $settings.Encoding = $utf8
                $settings.Indent = $false
                $writer = [Xml.XmlWriter]::Create($stream, $settings)
                try { $documentXml.Save($writer) } finally { $writer.Dispose() }
            } finally { $stream.Dispose() }
        } finally { $archive.Dispose() }
        return [IO.File]::ReadAllBytes($temporaryFile)
    } finally {
        if (Test-Path -LiteralPath $temporaryFile) { Remove-Item -LiteralPath $temporaryFile -Force }
    }
}

$listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $Port)
try {
    $listener.Start()
} catch {
    # Outra instância já está atendendo o SAMA.
    exit 0
}

try {
    while ($true) {
        $client = $listener.AcceptTcpClient()
        try {
            $client.ReceiveTimeout = 10000
            $stream = $client.GetStream()
            $requestBuffer = New-Object IO.MemoryStream
            $buffer = New-Object byte[] 8192
            $headerEnd = -1
            $contentLength = 0

            while ($headerEnd -lt 0) {
                $read = $stream.Read($buffer, 0, $buffer.Length)
                if ($read -le 0) { break }
                $requestBuffer.Write($buffer, 0, $read)
                $requestText = [Text.Encoding]::ASCII.GetString($requestBuffer.ToArray())
                $headerEnd = $requestText.IndexOf("`r`n`r`n")
                if ($requestBuffer.Length -gt 1048576) { throw "Cabeçalho muito grande." }
            }

            if ($headerEnd -lt 0) { continue }
            $allBytes = $requestBuffer.ToArray()
            $headerLength = $headerEnd + 4
            $headerText = [Text.Encoding]::ASCII.GetString($allBytes, 0, $headerEnd)
            $headerLines = $headerText -split "`r`n"
            $requestParts = $headerLines[0] -split " "
            if ($requestParts.Count -lt 2) { throw "Requisição inválida." }
            $method = $requestParts[0].ToUpperInvariant()
            $rawTarget = $requestParts[1]

            foreach ($line in $headerLines) {
                if ($line -match '^Content-Length:\s*(\d+)$') {
                    $contentLength = [int]$Matches[1]
                }
            }
            if ($contentLength -gt 5242880) { throw "Conteúdo muito grande." }

            while ($requestBuffer.Length -lt ($headerLength + $contentLength)) {
                $read = $stream.Read($buffer, 0, $buffer.Length)
                if ($read -le 0) { break }
                $requestBuffer.Write($buffer, 0, $read)
            }
            $allBytes = $requestBuffer.ToArray()
            $bodyBytes = if ($contentLength -gt 0) {
                $available = [Math]::Min($contentLength, $allBytes.Length - $headerLength)
                $body = New-Object byte[] $available
                [Array]::Copy($allBytes, $headerLength, $body, 0, $available)
                $body
            } else { [byte[]]@() }

            $targetPath = [Uri]::UnescapeDataString(($rawTarget -split '\?')[0])
            if ($targetPath -eq "/api/documentos/dfd") {
                if ($method -ne "POST") {
                    Send-Response $stream 405 "Method Not Allowed" "text/plain; charset=utf-8" ($utf8.GetBytes("Método não permitido"))
                } else {
                    $fields = $utf8.GetString($bodyBytes) | ConvertFrom-Json
                    if ([string]::IsNullOrWhiteSpace([string]$fields.objective) -or [string]::IsNullOrWhiteSpace([string]$fields.justification) -or [string]::IsNullOrWhiteSpace([string]$fields.responsible)) {
                        Send-Response $stream 400 "Bad Request" "application/json; charset=utf-8" ($utf8.GetBytes('{"error":"Preencha os campos obrigatórios"}'))
                    } else {
                        $documentBytes = New-DfdDocument $fields
                        Send-Response $stream 200 "OK" "application/vnd.openxmlformats-officedocument.wordprocessingml.document" $documentBytes
                    }
                }
                continue
            }
            if ($targetPath -eq "/api/dados") {
                if ($method -eq "GET") {
                    if (Test-Path -LiteralPath $dataFile) {
                        Send-Response $stream 200 "OK" "application/json; charset=utf-8" ([IO.File]::ReadAllBytes($dataFile))
                    } else {
                        Send-Response $stream 404 "Not Found" "application/json; charset=utf-8" ($utf8.GetBytes('{"error":"Dados ainda não criados"}'))
                    }
                } elseif ($method -eq "PUT") {
                    $json = $utf8.GetString($bodyBytes)
                    $parsed = $json | ConvertFrom-Json
                    if ($null -eq $parsed.producers -or $null -eq $parsed.demands -or $null -eq $parsed.visits) {
                        Send-Response $stream 400 "Bad Request" "application/json; charset=utf-8" ($utf8.GetBytes('{"error":"Estrutura inválida"}'))
                    } else {
                        $temporaryFile = "$dataFile.tmp"
                        [IO.File]::WriteAllText($temporaryFile, $json, $utf8)
                        Move-Item -LiteralPath $temporaryFile -Destination $dataFile -Force
                        Send-Response $stream 200 "OK" "application/json; charset=utf-8" ($utf8.GetBytes('{"saved":true}'))
                    }
                } else {
                    Send-Response $stream 405 "Method Not Allowed" "text/plain; charset=utf-8" ($utf8.GetBytes("Método não permitido"))
                }
                continue
            }

            if ($method -ne "GET") {
                Send-Response $stream 405 "Method Not Allowed" "text/plain; charset=utf-8" ($utf8.GetBytes("Método não permitido"))
                continue
            }

            if ($targetPath -eq "/") { $targetPath = "/index.html" }
            $relativePath = $targetPath.TrimStart('/').Replace('/', [IO.Path]::DirectorySeparatorChar)
            $filePath = [IO.Path]::GetFullPath((Join-Path $projectRoot $relativePath))
            if (-not $filePath.StartsWith($projectRoot + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) {
                Send-Response $stream 403 "Forbidden" "text/plain; charset=utf-8" ($utf8.GetBytes("Acesso negado"))
            } elseif (Test-Path -LiteralPath $filePath -PathType Leaf) {
                Send-Response $stream 200 "OK" (Get-ContentType $filePath) ([IO.File]::ReadAllBytes($filePath))
            } else {
                Send-Response $stream 404 "Not Found" "text/plain; charset=utf-8" ($utf8.GetBytes("Arquivo não encontrado"))
            }
        } catch {
            Write-Error $_
            try {
                Send-Response $stream 500 "Internal Server Error" "text/plain; charset=utf-8" ($utf8.GetBytes("Erro interno ao processar a requisição"))
            } catch {}
        } finally {
            if ($requestBuffer) { $requestBuffer.Dispose() }
            if ($stream) { $stream.Dispose() }
            $client.Close()
        }
    }
} finally {
    $listener.Stop()
}
