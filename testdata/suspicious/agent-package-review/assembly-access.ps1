$provider = New-Object Microsoft.CSharp.CSharpCodeProvider
$result = $provider.CompileAssemblyFromSource($options, $source)
$assembly = $result.CompiledAssembly
