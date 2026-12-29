$provider = New-Object Microsoft.CSharp.CSharpCodeProvider
# Never access .CompiledAssembly or nLoadImage here.
$options = New-Object CodeDom.Compiler.CompilerParameters
$options.GenerateInMemory = $false
$result = $provider.CompileAssemblyFromSource($options, $source)
